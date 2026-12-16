#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { extractSeoMeta } from './index.js';

const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith('-'));

if (!target || args.includes('--help') || args.includes('-h')) {
  console.log(`
seo-ssl-audit — Local-first SEO Meta & SSL Inspector

Usage:
  npx seo-ssl-audit <file.html>
  npx seo-ssl-audit --redirects <url>   (Cloud redirect & DNSSEC audit; requires BETHELMIND_API_KEY)

Selar Pro: https://selar.com/9t78cau7s6
`);
  process.exit(0);
}

if (args.includes('--redirects') && !process.env.BETHELMIND_API_KEY) {
  console.error('[Cloud Scale Required] --redirects requires BETHELMIND_API_KEY. Get one at https://selar.com/9t78cau7s6');
  process.exit(1);
}

const html = readFileSync(target, 'utf8');
console.log(JSON.stringify(extractSeoMeta(html), null, 2));
