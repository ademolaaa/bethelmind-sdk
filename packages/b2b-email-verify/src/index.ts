import dns from 'node:dns/promises';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com', 'guerrillamail.com', '10minutemail.com', 'temp-mail.org',
  'yopmail.com', 'throwawaymail.com', 'getnada.com', 'trashmail.com',
  'fakeinbox.com', 'sharklasers.com', 'dispostable.com', 'tempmail.com'
]);

const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

export interface VerifyResult {
  email: string;
  validSyntax: boolean;
  isDisposable: boolean;
  hasMx: boolean;
  mxRecords: string[];
  mode: 'local' | 'cloud';
  smtpVerified?: boolean;
}

export function getApiKey(explicitKey?: string): string | undefined {
  if (explicitKey) return explicitKey;
  if (process.env.BETHELMIND_API_KEY) return process.env.BETHELMIND_API_KEY;
  if (process.env.AEROPILOT_API_KEY) return process.env.AEROPILOT_API_KEY;
  const cfgPath = path.join(os.homedir(), '.bethelmind', 'config.json');
  if (fs.existsSync(cfgPath)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
      return cfg.apiKey;
    } catch {
      return undefined;
    }
  }
  return undefined;
}

export async function verifyEmailLocal(email: string): Promise<VerifyResult> {
  const clean = email.trim().toLowerCase();
  const validSyntax = EMAIL_RE.test(clean);
  if (!validSyntax) {
    return { email: clean, validSyntax: false, isDisposable: false, hasMx: false, mxRecords: [], mode: 'local' };
  }
  const domain = clean.split('@')[1];
  const isDisposable = DISPOSABLE_DOMAINS.has(domain);
  let mxRecords: string[] = [];
  try {
    const records = await dns.resolveMx(domain);
    mxRecords = records.sort((a, b) => a.priority - b.priority).map((r) => r.exchange);
  } catch {
    mxRecords = [];
  }
  return {
    email: clean,
    validSyntax,
    isDisposable,
    hasMx: mxRecords.length > 0,
    mxRecords,
    mode: 'local'
  };
}
