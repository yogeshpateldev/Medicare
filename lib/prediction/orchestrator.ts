import { SymptomInput, PredictionResult } from '../db/schemas';
import { ruleBasedPrediction } from './rule-based';
import { SYSTEM_PROMPT } from '@/lib/ai/prompts';
// Note: AI calls go through providers.ts via dynamic import below

interface PredictionInput {
    symptoms: SymptomInput[];
    age?: number;
    gender?: string;
    questionnaire?: Record<string, any>;
}

interface ClassifiedSymptoms {
    knownSymptoms: SymptomInput[];
    unknownSymptoms: SymptomInput[];
}

/**
 * Classify symptoms into known (static) and unknown (custom)
 */
function classifySymptoms(symptoms: SymptomInput[]): ClassifiedSymptoms {
    const knownSymptoms: SymptomInput[] = [];
    const unknownSymptoms: SymptomInput[] = [];

    for (const symptom of symptoms) {
        if (symptom.source === 'custom') {
            unknownSymptoms.push(symptom);
        } else {
            knownSymptoms.push(symptom);
        }
    }

    return { knownSymptoms, unknownSymptoms };
}

function buildUserPrompt(input: PredictionInput): string {
    const symptomList = input.symptoms.map(s => `- ${s.name} (Severity: ${s.severity}/10)`).join('\n');
    const answerList = input.questionnaire ? JSON.stringify(input.questionnaire) : "None";

    return `
    Patient Profile:
    - Age: ${input.age || 30}
    - Gender: ${input.gender || 'Other'}

    Reported Symptoms:
    ${symptomList}

    Questionnaire Answers:
    ${answerList}

    Please provide your diagnosis. Ensure the output is valid JSON matching the requested format.
    `;
}

import { z } from 'zod';

const PredictionSchema = z.object({
    primary_diagnosis: z.string().optional(),
    confidence: z.number().optional(),
    explanation: z.string().optional(),
    recommendations: z.array(z.string()).optional(),
    home_remedies: z.array(z.string()).optional(),
    video_search_query: z.string().optional(),
    precautions: z.array(z.string()).optional(),
    specialist: z.string().optional(),
    alternatives: z.array(z.string()).optional(),
    emergency_alert: z.boolean().optional(),
    visual_aid_keyword: z.string().optional(),
    useful_links: z.array(z.object({
        title: z.string(),
        url: z.string()
    })).optional()
}).passthrough();

function parseAIResponse(content: string): PredictionResult {
    const cleaned = content
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/```\s*$/i, '')
        .trim();

    let parsed;
    try {
        parsed = JSON.parse(cleaned);
    } catch {
        const match = cleaned.match(/\{[\s\S]*\}/);
        if (match) {
            parsed = JSON.parse(match[0]);
        } else {
            throw new Error('AI response was not valid JSON');
        }
    }
    
    const validated = PredictionSchema.safeParse(parsed);
    if (!validated.success) {
        throw new Error('AI response did not match schema');
    }
    
    const data = validated.data;
    return {
        primary_diagnosis: data.primary_diagnosis || "Unknown Condition",
        confidence: data.confidence || 50,
        explanation: data.explanation || "Analysis could not provide specific details.",
        recommendations: data.recommendations || ["Consult a doctor"],
        home_remedies: data.home_remedies || [],
        video_search_query: data.video_search_query || `${data.primary_diagnosis || 'Condition'} home remedies`,
        precautions: data.precautions || [],
        specialist: data.specialist || "General Practitioner",
        alternatives: data.alternatives || [],
        emergency_alert: data.emergency_alert || false,
        visual_aid_keyword: data.visual_aid_keyword,
        useful_links: data.useful_links || []
    } as any;
}

/**
 * Main prediction orchestrator
 * Routes to appropriate prediction engine based on symptom types and AI availability
 */
export async function runPredictionEngine(
    input: PredictionInput
): Promise<{ result: PredictionResult; source: 'Groq' | 'Gemini' | 'Rule-Based' | 'AI' }> {
    const { symptoms, age, gender, questionnaire } = input;

    const hasGroq = Boolean(process.env.GROQ_API_KEY);
    const hasGemini = Boolean(process.env.GEMINI_API_KEY);
    const aiAvailable = hasGroq || hasGemini;

    // Classify known symptoms for fallback
    const { knownSymptoms } = classifySymptoms(symptoms);

    // PRIORITY 1: USE AI (If keys exist)
    if (aiAvailable) {
        try {
            const { callAI } = await import('@/lib/ai/providers');

            // Normalize input for AI
            const { text, source } = await callAI(
                buildUserPrompt(input),
                SYSTEM_PROMPT
            );

            // Validate AI Result (Ensure it's not empty)
            if (!text || text.trim() === '') {
                throw new Error("AI returned empty prediction");
            }

            const aiResult = parseAIResponse(text);

            return {
                result: aiResult,
                source: source as 'Groq' | 'Gemini' | 'Rule-Based'
            };

        } catch (error) {
            console.warn('[Predict] AI providers failed or parsing failed, using rule-based fallback:', error);
            // Fall through to Rule-Based
        }
    }


    // PRIORITY 2: RULE-BASED (Fallback — uses ALL symptoms, including custom)
    if (symptoms.length > 0) {
        const result = ruleBasedPrediction(symptoms, age, gender);
        return {
            result: {
                primary_diagnosis: result.primary_diagnosis || 'Undetermined Condition',
                confidence: result.confidence || 40,
                explanation: (result.explanation || 'Rule-based analysis result.') +
                    (aiAvailable ? ' (AI services temporarily unavailable — using rule-based analysis.)' : ''),
                recommendations: result.recommendations?.length
                    ? result.recommendations
                    : ['Consult a General Practitioner for a full evaluation.'],
                home_remedies: result.home_remedies || [],
                precautions: result.precautions || ['Monitor your symptoms closely.'],
                video_search_query: result.video_search_query || `${result.primary_diagnosis || 'health issue'} home remedies`,
                specialist: result.specialist || 'General Practitioner',
                alternatives: result.alternatives || [],
                emergency_alert: result.emergency_alert || false,
                useful_links: result.useful_links || [],
            },
            source: 'Rule-Based',
        };
    }

    // PRIORITY 3: FAILURE — no symptoms provided at all
    return {
        result: {
            primary_diagnosis: 'Insufficient Data',
            confidence: 0,
            explanation: 'No symptoms were provided. Please describe your symptoms to receive a diagnosis.',
            recommendations: ['Visit a General Practitioner', 'List your symptoms clearly before assessment'],
            home_remedies: [],
            precautions: ['Do not self-diagnose without medical guidance'],
            video_search_query: 'when to see a doctor health tips',
            specialist: 'General Practitioner',
            alternatives: [],
            emergency_alert: false,
            useful_links: [],
        },
        source: 'Rule-Based',
    };
}
