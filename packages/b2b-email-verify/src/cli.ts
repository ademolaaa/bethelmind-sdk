#!/usr/bin/env node
import { verifyEmailLocal, getApiKey } from './index.js';

const args = process.argv.slice(2);
const email = args.find((a) => !a.startsWith('-'));
const wantsCloud = args.includes('--smtp') || args.includes('--batch') || args.includes('--dmarc');

if (!email || args.includes('--help') || args.includes('-h')) {
  console.log(`
b2b-email-verify — Local-first B2B email & MX verifier

Usage:
  npx b2b-email-verify <email> [options]

Options:
  --smtp     Live SMTP RCPT TO handshake (requires BETHELMIND_API_KEY)
  --batch    Bulk CSV verification (requires BETHELMIND_API_KEY)
  --dmarc    Deep SPF/DMARC/SSL domain audit (requires BETHELMIND_API_KEY)
  -h, --help Show help

Visual Chrome/Edge Extension:
  Install "B2B Lead & Domain Verifier" -> https://www.bethelmindanalytics.com
`);
  process.exit(0);
}

if (wantsCloud && !getApiKey()) {
  console.error(`
[Cloud Scale Required] --smtp, --batch, and --dmarc use hosted infrastructure.
  1. Get your API key on Zyla / RapidAPI / Selar: https://selar.com/m/oyelakintosin
  2. Set it once: export BETHELMIND_API_KEY="your-key"
  3. Or verify visually in Chrome/Edge: B2B Lead & Domain Verifier
`);
  process.exit(1);
}

const result = await verifyEmailLocal(email);
console.log(JSON.stringify(result, null, 2));
