const PARKING_HOST = /(^|\.)(parity\.domains|parkingcrew\.net|sedoparking\.com|bodis\.com|parklogic\.com|above\.com|cashparking\.com|hugedomains\.com|afternic\.com|dan\.com|domainmarket\.com|undeveloped\.com|namebright\.com)$/i;
const SALE = /\b(this |the )?domain( name)?( [\w.-]+\.\w+)? (is|may be) (for sale|parked|available for purchase)\b|\bbuy this domain\b|\bthis domain (has|name has) expired\b|\bis registered at \w+/i;
const SHORT_PAGE = 1500;

export function isParked(html) {
  const loaded = [...html.matchAll(/<(?:script|iframe|frame|link)\b[^>]*?\b(?:src|href)\s*=\s*["']?((?:https?:)?\/\/[^"'\s>]+)/gi)];
  const parkedHost = loaded.some(([, url]) => {
    try {
      return PARKING_HOST.test(new URL(url, 'https://x.invalid').hostname);
    } catch {
      return false;
    }
  });
  if (parkedHost) return true;
  const text = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text.length < SHORT_PAGE && SALE.test(text);
}
