# b2b-email-verify

> Zero-dependency local B2B email syntax, disposable domain & DNS MX verifier CLI + TypeScript SDK.

> **🔑 Unlock Cloud Scale (`--smtp`, `--batch`, `--url`, `--redirects`):** [**Get Your All-Access `BETHELMIND_API_KEY` (\$29/mo) →**](https://selar.com/98i8q790p0) | [Gumroad Enterprise (\$499) →](https://bethelmind.gumroad.com/l/szhrhy)

[![Chrome & Edge Extension](https://img.shields.io/badge/Browser_Extension-B2B_Lead_&_Domain_Verifier-blue)](https://chromewebstore.google.com/detail/bdjkfekcjfdalobaiadlkooeciecpden)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

## 5-Line Quickstart

```bash
npx b2b-email-verify ceo@stripe.com
```

```ts
import { verifyEmailLocal } from 'b2b-email-verify';
const res = await verifyEmailLocal('ceo@stripe.com');
console.log(res.hasMx, res.mxRecords);
```

## Local-First vs. Cloud API

| Feature | Local CLI / SDK (Free) | Hosted API (`BETHELMIND_API_KEY`) |
| :--- | :---: | :---: |
| RFC 5322 Syntax & Disposable Filter | ✅ | ✅ |
| DNS MX Record Lookup | ✅ | ✅ |
| Live SMTP `RCPT TO` & Catch-All Probe | — | ✅ (`--smtp`) |
| Bulk CSV Verification (10,000+ rows) | — | ✅ (`--batch`) |
| Deep SPF / DMARC / SSL Audit | — | ✅ (`--dmarc`) |

---

### 🚀 Bethelmind Analytics Ecosystem & Pro Suite

| Platform | Product / Tool | Link |
| :--- | :--- | :--- |
| **Selar Pro Store** | CleanTech 50k+ Dataset & ESG Pro Suites | [selar.com/m/oyelakintosin](https://selar.com/m/oyelakintosin) |
| **Gumroad Enterprise** | AeroPilot Enterprise Suite (\$499) | [bethelmind.gumroad.com/l/szhrhy](https://bethelmind.gumroad.com/l/szhrhy) |
| **Zyla API Hub** | Hosted B2B Verifier & Micro-APIs | `https://zylalabs.com` *(Search: Bethelmind)* |
| **Apify Store** | Cloud Lead & Domain Verifier Actors | `https://apify.com` *(Search: Bethelmind)* |
| **Glama.ai MCP** | B2B Verifier & AeroPilot MCP Servers | `https://glama.ai/mcp/servers` *(Search: Bethelmind)* |
| **Chrome & Edge** | 1-Click Browser Extensions (8 Tools) | [bethelmindanalytics.com](https://www.bethelmindanalytics.com) |
| **Contra 0%-Fee** | Custom Financial & Data Engineering | [contra.com/oyelakin_tosin_etgh3zta](https://contra.com/oyelakin_tosin_etgh3zta) |
