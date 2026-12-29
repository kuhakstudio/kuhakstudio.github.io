import { defineMiddleware } from 'astro:middleware';
import translations from './data/translations.json';

// Bangla URLs (/bn/...) are built from the same components as the English pages. Here, at build time, every
// element's data-i18n text is swapped for its Bangla (what site.js does in the browser on English pages), so the
// Bangla is in the HTML that search engines read. Links to pages that have a Bangla twin go to the twin.
const dictionary = translations as Record<string, string>;
const TWINS = ['/shakchunnir-badhon/', '/shakchunni/', '/pagla-taan/', '/pagla-mair/'];
const decode = (s: string) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

export function toBangla(html: string, page: string): string {
  const out = html.replace(/<([a-z][\w-]*)\b([^>]*\sdata-i18n="([^"]*)"[^>]*)>([\s\S]*?)<\/\1>/g, (whole, tag, attrs, key, inner) => {
    if (new RegExp(`<${tag}\\b`).test(inner)) throw new Error(`${page}: <${tag} data-i18n="${key}"> holds another <${tag}>; can't translate it at build time`);
    const bn = dictionary[decode(key)] ?? dictionary[key];
    return bn === undefined ? whole : `<${tag}${attrs}>${bn}</${tag}>`;
  });
  return out.replace(/href="(\/[^"#]*)(#[^"]*)?"/g, (whole, path, hash = '') => TWINS.includes(path) ? `href="/bn${path}${hash}"` : whole);
}

export const onRequest = defineMiddleware(async (context, next) => {
  // The production build emits the legacy .html alias; support it in Astro dev too.
  if (context.url.pathname === '/shakchunnir-badhon/privacy.html') return context.rewrite('/shakchunnir-badhon/privacy/');
  if (context.url.pathname === '/pagla-taan/privacy.html') return context.rewrite('/pagla-taan/privacy/');
  if (context.url.pathname === '/pagla-mair/privacy.html') return context.rewrite('/pagla-mair/privacy/');
  const response = await next();
  if (!context.url.pathname.startsWith('/bn/') || !response.headers.get('content-type')?.includes('text/html')) return response;
  return new Response(toBangla(await response.text(), context.url.pathname), response);
});
