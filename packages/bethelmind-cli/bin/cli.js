#!/usr/bin/env node
const cmd = process.argv[2];
console.log(`
Bethelmind Analytics Unified CLI (v1.0.0)
Subcommands:
  npx b2b-email-verify <email>      B2B Email & MX Verifier (https://selar.com/9h6177v2c7)
  npx web-to-md <file.html>         HTML-to-Markdown Clipper (https://selar.com/y911996m3v)
  npx seo-ssl-audit <file.html>     SEO & SSL Inspector (https://selar.com/9t78cau7s6)
  uvx eudr-geojson-validator <file> EUDR Polygon Validator (https://selar.com/6171x73613)

MCP Server: https://mcp.bethelmindanalytics.com/mcp
Glama:      https://glama.ai/mcp/connectors/com.bethelmindanalytics.mcp/bethelmind-ai-b2b-and-esg-suite
`);
if (cmd === 'login') {
  console.log('Set BETHELMIND_API_KEY in your environment or ~/.bethelmind/config.json');
}
