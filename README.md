# 🏥 Medicare AI — Next-Gen Healthcare Platform

> **AI-Powered Disease Prediction · Smart Hospital Finder · Health Passport PDF · India-First Healthcare**

A production-grade, futuristic healthcare AI web platform featuring intelligent disease prediction, location-aware hospital search, home remedies with YouTube guides, an Apple-Style Emergency SOS system, exportable Health Passport PDFs, and a premium glassmorphic UI.

![Version](https://img.shields.io/badge/version-2.3.0-green)
![Next.js](https://img.shields.io/badge/Next.js-16.2.1-black)
![React](https://img.shields.io/badge/React-19.2.4-blue)
![Security](https://img.shields.io/badge/Security-HttpOnly%20Cookies-red)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [API Documentation](#-api-documentation)
- [Security Architecture](#-security-architecture)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)

---

## ✨ Features

### 🤖 AI-Powered Prediction Engine
- **Tri-Engine AI**: Groq LLaMA-3 70B → Gemini 1.5 Flash → Rule-Based fallback with automatic failover
- **India-First AI Prompt**: Ayurvedic home remedies, Indian hospital specialties, India-specific risk context
- **Rule-Based Fallback**: 15 enriched diseases — works offline with zero AI keys needed
- **Confidence Scoring**: Transparent confidence levels (capped at 95%)
- **Differential Diagnosis**: Multiple disease possibilities ranked by likelihood
- **Emergency Alert Detection**: Automatic critical alert for high-severity symptoms
- **Custom Symptom Support**: Natural language input for unlisted symptoms
- **Zod Schema Validation**: AI responses are validated against a strict schema before display; invalid responses auto-fallback to rule-based without crashing

### 🎨 Cinematic Prediction UI *(New in v2.3)*
- **ECG Loading State**: Full-screen ECG animated waveform with cycling status messages (*"Analyzing biomarker patterns → Matching patterns → Cross-referencing database"*)
- **Tabbed Result Layout**: Diagnosis, Remedies, and Evidence tabs with smooth Framer Motion cross-fade transitions — eliminates cognitive overload from the single-column dump
- **SVG Confidence Arc**: Animated 180° arc gauge fills to the AI confidence % — color-coded Green (>75%), Amber (50–75%), Red (<50%)
- **AI Feedback Bar**: Thumbs up / down + optional text correction box at the bottom of every result — submitted anonymously to MongoDB `prediction_feedback`

### 📄 Health Passport (Doctor-Ready PDF) *(New in v2.3)*
- **Exportable PDF**: One-click download or WhatsApp share of a structured medical passport
- **Aggregated History**: Fetches authenticated user's profile + 10 most recent predictions from `/api/user/passport`
- **QR Code**: Dynamic QR code embedded in the PDF header — doctors scan to access the full digital history
- **Blood Group & Medications**: Profile fields for blood group and current medications displayed prominently
- **Smart Fallback**: Guest users still get a PDF of the current in-session prediction

### 🏥 Clinical Evidence & Medical APIs *(New in v2.2)*
- **PubMed Integration**: Real peer-reviewed citation cards under each diagnosis (NCBI E-Utils, no key)
- **MedlinePlus Specialty Tooltips**: Plain-language description of a specialty when filtering hospitals
- **Real YouTube Embeds**: Live remedy video iframes — not just a search link
- **disease.sh Outbreak Widget**: Live India COVID active/recovered stats on admin dashboard

### 🌿 Home Remedies & Video Guides *(v2.1)*
- **Per-Diagnosis Remedies**: 4 actionable home remedies per condition (AI and rule-based)
- **⚠️ Precautions Panel**: 3 safety precautions per diagnosis — rendered inline below remedies
- **YouTube Integration**: One-click search for remedy video guides on YouTube
- **Full Fallback Coverage**: Home remedies, precautions, and YouTube work even with no AI keys

### 🏥 Smart Hospital Finder *(Enhanced in v2.1)*
- **Location-First Display**: When location is granted, hospitals are sorted nearest-first
- **Distance Badges**: 🟢 < 10 km · 🔵 < 50 km · ⚪ Farther shown on each card
- **Dynamic Specialty Filter**: Specialty list fetched live from the database — no hardcoded list
- **Specialty Search**: Type-to-search box inside the filter popover for quick specialty lookup
- **Multi-Select Specialties**: Select any combination of specialties as pills with ✕ remove
- **URL-Based Pre-Filter**: Prediction page redirects to `/hospitals?specialty=Cardiology` automatically
- **Directions & Map**: One-click Google Maps directions + in-page Leaflet map focus per hospital
- **Government/Trust Priority**: When location is off, government hospitals are listed first

### 🚨 One-Click Emergency SOS System *(Enhanced in v2.2)*
- **Apple-Style Global Button**: Floating red pulsing SOS button accessible on all pages
- **Cinematic Redesign**: Screen dims radially from button center, concentric heartbeat pulses, 3-second visual countdown
- **Live Geolocation & Map**: Plots user location and finds 3 nearest hospitals using MongoDB `$nearSphere`
- **OpenCage Geocoding**: Converts raw GPS coordinates into a human-readable city/state address server-side
- **Fast2SMS Dispatch**: Sends instant SMS to the patient confirming nearest hospitals
- **Secure Persistence**: Archives every SOS signal into MongoDB with TTL auto-expiry

### 🛡️ Enterprise-Grade Security
- **HttpOnly Cookies**: Zero-trust authentication (no localStorage tokens)
- **Middleware Protection**: Edge-side route guards for `/predict`, `/developer`, `/profile`
- **Content Security Policy**: Strict CSP headers to prevent XSS
- **JWT Boot Validator**: App refuses to start if `JWT_SECRET` is < 64 characters
- **Rate Limiting**: IP-based request throttling (10 req/min for predictions)
- **Zod Validation**: Every API input validated with strict schemas

### 📊 Admin Features
- **Activity Dashboard**: Color-coded real-time user action feed
- **Hospital CRUD**: Full create/edit/delete interface for hospital data
- **Disease Catalog**: Manage conditions with severity, type, and specialist info
- **User Analytics**: Registrations, predictions, feedback tracking

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| **Next.js 16.2.1** (App Router) | Framework + SSR (Turbopack) |
| **React 19.2.4** | UI Library |
| **Tailwind CSS 3.4** | Styling + Glassmorphism |
| **Framer Motion** | Animations — stagger, spring, AnimatePresence |
| **jsPDF** | Client-side Health Passport PDF generation |
| **Leaflet / React-Leaflet** | Interactive Hospital & SOS Maps |
| **Radix UI / Shadcn** | Accessible Components |
| **Lucide React** | Icons |

### Backend
| Technology | Purpose |
|---|---|
| **Next.js API Routes** | Serverless API |
| **MongoDB** (Native Driver) | Fast Indexed Geo-Database |
| **Groq / Gemini** (via OpenAI SDK) | LLM Prediction (Tier 1 & 2) |
| **Fast2SMS** | Emergency SOS SMS dispatch |
| **OpenCage** | Server-side reverse geocoding |
| **Jose** | Edge-Compatible JWT |
| **Zod** | Strict Input + AI Response Validation |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB running locally

### One-Command Setup (Windows)

```bash
start.bat
```

1. Select **[1] First Time Setup** — installs dependencies and seeds the database
2. Select **[2] Start Application** — launches the dev server

Open **http://localhost:3000** 🎉

---

## 📦 Installation

### Step 1: Clone & Install

```bash
git clone <your-repo-url>
cd MEDICARE-AI
npm install --legacy-peer-deps
```

### Step 2: Configure Environment

🔐 **Security Setup Required**

**Option A: Quick Setup (Recommended)**
```bash
# Generate secure secrets automatically
node setup-secrets.js
```

**Option B: Manual Setup**

Create / edit `.env.local` (copy from `.env.example`):

```env
# Database (Required)
MONGODB_URI=mongodb://localhost:27017/medicare_ai

# Security (REQUIRED - App will NOT start without this!)
# Generate secure secret: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
JWT_SECRET=your_secure_jwt_secret_minimum_64_characters_long

# Environment
NODE_ENV=development

# AI Prediction Engines (Optional - enhances accuracy)
GROQ_API_KEY=your_groq_api_key          # Get from https://console.groq.com/
GEMINI_API_KEY=your_gemini_api_key        # Get from https://makersuite.google.com/app/apikey

# External APIs (Optional - for enhanced features)
YOUTUBE_API_KEY=your_youtube_data_v3_key  # Get from https://console.developers.google.com/
OPENCAGE_API_KEY=your_opencage_key        # Get from https://opencagedata.com/api
FAST2SMS_API_KEY=your_fast2sms_api_key    # Get from https://www.fast2sms.com/
NEWS_API_KEY=your_newsapi_key              # Get from https://newsapi.org/
```

> **🚨 SECURITY NOTES:**
> - `JWT_SECRET` must be **at least 64 characters** long
> - Never commit `.env.local` to version control
> - Use different keys for development and production
> - See [SECURITY_CHECKLIST.md](./SECURITY_CHECKLIST.md) for complete security guide

> **💡 App Functionality:**
> - **Core features work** without AI keys (rule-based fallback)
> - **AI predictions** require `GROQ_API_KEY` or `GEMINI_API_KEY`
> - **Enhanced features** require respective API keys

### Step 3: Seed Database

```bash
node seed-database.js
```

This populates:
- **909+ hospitals** across Gujarat with approximate geospatial coordinates
- **15 diseases** with full metadata
- **Symptoms** knowledge base

### Step 4: Start

```bash
npm run dev
```

---

## ⚙️ Configuration

### MongoDB Collections

| Collection | Description |
|---|---|
| `users` | Secure accounts with medical history, blood group, current medications |
| `predictions` | User history linked via ObjectId |
| `hospitals` | Geospatial data — 909+ hospitals with `$geoNear` 2D sphere indices |
| `symptoms` | Symptom knowledge base |
| `diseases` | Normalised disease catalog |
| `emergencies` | Archived SOS emergency signals (90-day TTL auto-expiry) |
| `activity_logs` | User action tracking |
| `prediction_feedback` | Anonymous thumbs up/down accuracy votes |
| `rate_limits` | IP-based request throttling |

### Security Config

| Setting | Value |
|---|---|
| Cookie flags | `HttpOnly`, `SameSite=Lax`, `Secure` (prod) |
| Token expiry | 7 days |
| Rate limit | 10 req/min per IP |
| JWT_SECRET minimum | 64 characters — app crashes on boot if shorter |

---

## 💻 Usage

### For Users

1. **Sign Up** at `/auth` — passwords hashed with bcrypt
2. **Predict** at `/predict`:
   - Select symptoms + set severity
   - Add custom symptoms in plain language
   - AI response populates a **tabbed interface** — switch between Diagnosis, Remedies, and Evidence tabs
   - **Confidence Arc** SVG gauge animates to confidence %
   - Rate the AI accuracy with thumbs up/down
   - **Download Health Passport PDF** or **Share via WhatsApp** — both use the unified passport showing your full diagnostic history + QR code
3. **Hospitals** at `/hospitals`:
   - Grant location for nearest-first sorting
   - Search by name/city or filter by specialty (dynamic from DB)
   - Click Directions for Google Maps navigation
4. **Profile** — view prediction history, manage account, health stats

### For Developers

```bash
# Lint check
npm run lint

# Type check (must show 0 errors)
npx tsc --noEmit

# Production build
npm run build
```

---

## 📂 Project Structure

```
MEDICARE-AI/
├── app/
│   ├── api/
│   │   ├── auth/                    # Login, Signup, Me, Logout
│   │   ├── emergency/               # SOS handler (Fast2SMS + OpenCage + $nearSphere)
│   │   ├── hospitals/               # Hospital search + specialties
│   │   ├── predictions/
│   │   │   └── feedback/            # Anonymous thumbs up/down accuracy feedback
│   │   ├── user/
│   │   │   └── passport/            # Health Passport data aggregation
│   │   ├── youtube/                 # YouTube Data API v3 proxy
│   │   ├── medical-evidence/        # PubMed NCBI proxy
│   │   ├── medlineplus/             # MedlinePlus specialty proxy
│   │   ├── admin/                   # Admin CRUD + outbreak-stats
│   │   └── profile/
│   ├── hospitals/page.tsx
│   ├── predict/page.tsx
│   ├── prevention/page.tsx
│   └── developer/                   # Admin dashboard
├── components/
│   ├── predict/
│   │   ├── PredictionResults.tsx    # Tabbed UI + Health Passport PDF generator
│   │   ├── EcgLoading.tsx           # Cinematic ECG loading + cycling status text
│   │   ├── ConfidenceArc.tsx        # SVG Confidence Arc Gauge
│   │   └── FeedbackBar.tsx          # Thumbs up/down accuracy feedback
│   ├── emergency/                   # EmergencyModal SOS UI (cinematic redesign)
│   └── ui/
├── lib/
│   ├── ai/
│   │   ├── providers.ts             # Groq + Gemini with timeout failover
│   │   └── prompts.ts               # PREDICTION_PROMPT_V2 system prompt
│   ├── alerts/
│   │   └── sms-india.ts             # Fast2SMS dispatch (Indian number validation)
│   ├── prediction/
│   │   ├── orchestrator.ts          # Zod-validated AI → Rule-Based failover
│   │   └── rule-based.ts
│   ├── auth/
│   ├── db/
│   │   ├── schemas.ts               # TypeScript interfaces (bloodGroup, currentMedications added)
│   │   ├── indexes.ts               # 2dsphere + TTL + compound indexes
│   │   └── mongodb.ts               # Connection pool (maxPoolSize: 10)
│   ├── geocoder.ts                  # OpenCage reverse geocoder
│   ├── medical-search.ts            # PubMed utility
│   ├── medlineplus.ts               # MedlinePlus utility
│   └── rate-limit.ts
├── docs/
│   └── ARCHITECTURE.md              # Full engineering diagrams
├── AI_CONTEXT.md                    # AI agent onboarding context
├── seed-database.js
├── middleware.ts
└── start.bat
```

---

## 🔌 API Documentation

### `GET /api/user/passport` *(New in v2.3)*

Returns a structured health passport for the authenticated user.

**Response:**
```json
{
  "passport": {
    "patientName": "John Doe",
    "bloodGroup": "O+",
    "currentMedications": ["Metformin 500mg"],
    "recentDiagnoses": [
      {
        "date": "2026-03-24T08:00:00.000Z",
        "diagnosis": "Hypertension",
        "confidence": 78,
        "specialist": "Cardiologist",
        "symptoms": ["Chest Pain", "Dizziness"]
      }
    ],
    "generatedAt": "2026-03-24T08:30:00.000Z"
  }
}
```

---

### `POST /api/predictions/feedback` *(New in v2.3)*

Submit anonymous accuracy feedback for a prediction.

**Body:**
```json
{
  "diseaseName": "Hypertension",
  "vote": "up",
  "comment": "",
  "predictionId": "pred-abc123"
}
```

---

### `GET /api/hospitals`

Fetch and filter hospitals.

| Parameter | Type | Description |
|---|---|---|
| `search` | string | Name / city keyword search |
| `specialty` | string | Comma-separated specialties (case-insensitive regex) |
| `lat` + `lng` | number | User coordinates — enables `$nearSphere` geospatial sort |
| `page` | number | Page number (0-indexed) |
| `limit` | number | Results per page (default 25) |

---

### `POST /api/predictions`

Run a prediction.

**Body:**
```json
{
  "userDetails": { "name": "...", "age": 30, "gender": "Male" },
  "symptoms": [{ "id": "fever", "name": "Fever", "severity": 7, "source": "static" }],
  "answers": { "smoker": "No", "diabetic": "Yes" }
}
```

**Response:**
```json
{
  "source": "Groq",
  "result": {
    "primary_diagnosis": "Influenza (Flu)",
    "confidence": 78,
    "explanation": "...",
    "recommendations": ["..."],
    "home_remedies": ["..."],
    "precautions": ["..."],
    "specialist": "General Practitioner",
    "alternatives": ["Common Cold", "COVID-19"],
    "emergency_alert": false,
    "useful_links": [{ "title": "NHS Flu Guide", "url": "https://..." }]
  }
}
```

---

## 🛡️ Security Architecture

### Core Security Features
1. **HttpOnly Cookies** — prevents XSS token theft; tokens never exposed to JavaScript
2. **Edge Middleware** — verifies JWT before pages render; protects `/predict`, `/developer`, `/profile`
3. **CSP Headers** — strict Content Security Policy injected on every response
4. **Zod Validation** — every single API parameter AND AI response is schema-validated
5. **Fail-Secure Boot** — app crashes intentionally if `JWT_SECRET` is < 64 characters
6. **Rate Limiting** — 10 req/min per IP for prediction API
7. **Indian Phone Validation** — regex `^[6-9]\d{9}$` before any SMS dispatch

### 🔐 Environment Variables Security

| Variable | Purpose | Required | Security Level |
|----------|---------|----------|----------------|
| `JWT_SECRET` | Authentication tokens | ✅ Yes | 🔴 Critical (64+ chars) |
| `MONGODB_URI` | Database connection | ✅ Yes | 🟡 High |
| `GROQ_API_KEY` | AI predictions | ⚪ Optional | 🟡 Medium |
| `GEMINI_API_KEY` | AI predictions | ⚪ Optional | 🟡 Medium |
| `YOUTUBE_API_KEY` | Remedy videos | ⚪ Optional | 🟡 Medium |
| `OPENCAGE_API_KEY` | Geocoding | ⚪ Optional | 🟡 Medium |
| `FAST2SMS_API_KEY` | Emergency SMS | ⚪ Optional | 🟡 Medium |
| `NEWS_API_KEY` | Health news | ⚪ Optional | 🟡 Medium |

### 🚨 Security Best Practices

#### **Immediate Actions Required:**
```bash
# 1. Generate secure JWT secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# 2. Run the security setup script
node setup-secrets.js

# 3. Check for hardcoded keys
grep -r "sk-\|gsk_\|AIza" --exclude-dir=node_modules .
```

#### **Production Security Checklist:**
- [ ] JWT_SECRET is 64+ characters long
- [ ] All API keys are in environment variables
- [ ] `NODE_ENV=production` is set
- [ ] Database uses SSL/TLS
- [ ] Monitoring and logging enabled
- [ ] Rate limiting configured
- [ ] HTTPS certificates installed
- [ ] Security headers configured

#### **Key Rotation Schedule:**
- **JWT Secret**: Every 90 days
- **API Keys**: Every 90 days
- **Database Passwords**: Every 180 days

### 📋 Security Documentation
- 📖 [Complete Security Checklist](./SECURITY_CHECKLIST.md)
- 🔧 [Environment Setup Guide](./.env.example)
- 🛠️ [Secrets Generator Script](./setup-secrets.js)

### 🔍 Security Monitoring
```bash
# Monitor API key usage
curl -s "https://api.groq.com/v1/models" -H "Authorization: Bearer $GROQ_API_KEY"

# Check JWT secret length
node -e "console.log('JWT Secret Length:', process.env.JWT_SECRET?.length || 0)"
```

---

## 🐛 Troubleshooting

### Hospitals not showing
- Run `node seed-database.js` to seed the database if empty
- Check MongoDB is running

### Login loop
- Clear browser cookies then revisit `/auth`

### No AI diagnosis (only rule-based)
- Check `GROQ_API_KEY` or `GEMINI_API_KEY` in `.env.local`
- The app works fully with rule-based fallback — home remedies and precautions still appear

### App crashes on start
- `JWT_SECRET` must be at least **64 characters**. Generate one:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Health Passport PDF shows "Guest Patient"
- The user must be **logged in** to generate a passport with their name and history. Log in first at `/auth`.

---

## 📄 License

MIT License — see the [LICENSE](LICENSE) file for details.

---

## ⚠️ Medical Disclaimer

**IMPORTANT**: This system is for **informational purposes only**.
- ❌ Not a substitute for professional medical advice
- ✅ Always consult a qualified healthcare professional
- 🚨 **Call 112 / 108 for medical emergencies in India**

---

<div align="center">

**Built with ❤️ using Next.js 16, React 19, MongoDB, Groq, and Framer Motion**

</div>
