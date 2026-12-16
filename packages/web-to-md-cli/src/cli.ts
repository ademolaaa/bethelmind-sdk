#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { htmlToMarkdown } from './index.js';

const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith('-'));

if (!target || args.includes('--help') || args.includes('-h')) {
  console.log(`
web-to-md — Local-first HTML-to-Markdown & Readability CLI

Usage:
  npx web-to-md <file.html>
  npx web-to-md --url <https://...>   (Cloud headless JS rendering; requires BETHELMIND_API_KEY)

Visual Chrome/Edge Extension:
  AI Page-to-Markdown & Readability Clipper -> https://www.bethelmindanalytics.com
`);
  process.exit(0);
}

if (args.includes('--url') && !process.env.BETHELMIND_API_KEY) {
  console.error('[Cloud Scale Required] --url requires BETHELMIND_API_KEY. Get one at https://selar.com/m/oyelakintosin');
  process.exit(1);
}

const html = readFileSync(target, 'utf8');
console.log(JSON.stringify(htmlToMarkdown(html), null, 2));
