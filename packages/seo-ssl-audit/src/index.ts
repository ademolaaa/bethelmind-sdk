export function extractSeoMeta(html: string): { title: string; description: string; hasJsonLd: boolean } {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
  const hasJsonLd = /application\/ld\+json/i.test(html);
  return {
    title: titleMatch ? titleMatch[1].trim() : '',
    description: descMatch ? descMatch[1].trim() : '',
    hasJsonLd
  };
}
