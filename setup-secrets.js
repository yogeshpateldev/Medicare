#!/usr/bin/env node

/**
 * Medicare AI - Secure Secrets Generator
 * 
 * This script helps generate secure secrets for the Medicare AI application.
 * Run this script to generate all required environment variables securely.
 */

const crypto = require('crypto');

console.log('🔐 Medicare AI - Secure Secrets Generator\n');
console.log('=====================================\n');

// Generate JWT Secret (64+ characters required)
const jwtSecret = crypto.randomBytes(64).toString('hex');
console.log('JWT_SECRET (Required - 64 characters):');
console.log(jwtSecret);
console.log('\n⚠️  IMPORTANT: Copy this JWT_SECRET to your .env.local file');
console.log('   The app will NOT start without a valid JWT_SECRET\n');

// Generate NextAuth Secret (if using NextAuth)
const nextauthSecret = crypto.randomBytes(32).toString('hex');
console.log('NEXTAUTH_SECRET (Optional - for NextAuth):');
console.log(nextauthSecret);
console.log('\n');

// Generate random session secret
const sessionSecret = crypto.randomBytes(32).toString('hex');
console.log('SESSION_SECRET (Optional - for sessions):');
console.log(sessionSecret);
console.log('\n');

// Generate encryption key for sensitive data
const encryptionKey = crypto.randomBytes(32).toString('hex');
console.log('ENCRYPTION_KEY (Optional - for data encryption):');
console.log(encryptionKey);
console.log('\n');

console.log('📝 Setup Instructions:');
console.log('====================\n');
console.log('1. Copy the generated JWT_SECRET to your .env.local file');
console.log('2. Add your API keys from respective services:');
console.log('   - GROQ_API_KEY (from https://console.groq.com/)');
console.log('   - GEMINI_API_KEY (from https://makersuite.google.com/app/apikey)');
console.log('   - YOUTUBE_API_KEY (from https://console.developers.google.com/)');
console.log('   - OPENCAGE_API_KEY (from https://opencagedata.com/api)');
console.log('   - FAST2SMS_API_KEY (from https://www.fast2sms.com/)');
console.log('   - NEWS_API_KEY (from https://newsapi.org/)');
console.log('3. Set up your MongoDB URI');
console.log('4. Run: npm run dev\n');

console.log('🛡️  Security Reminders:');
console.log('======================\n');
console.log('• NEVER commit .env.local to version control');
console.log('• Use different keys for development and production');
console.log('• Rotate your keys regularly (every 90 days)');
console.log('• Keep your API keys secure and private');
console.log('• Monitor API usage for unusual activity\n');

console.log('✅ Secrets generated successfully!');
console.log('   Save this file for reference, then delete it.');
