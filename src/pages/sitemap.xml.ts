import type { APIRoute } from 'astro';
import { execFileSync } from 'node:child_process';
// Each URL with the source files that make it; lastmod = the newest git commit touching them (needs full history,
// so the deploy workflow checks out with fetch-depth 0). Left out if git can't answer, rather than guessed.
const shared = ['src/components', 'src/layouts', 'src/data/translations.json'];
const pages: [string, string[]][] = [
  ['/', ['src/pages/index.astro', ...shared]],
  ['/shakchunnir-badhon/', ['src/components/ShakchunnirBadhonPage.astro', 'src/lib/videos.ts', ...shared]],
  ['/bn/shakchunnir-badhon/', ['src/components/ShakchunnirBadhonPage.astro', 'src/lib/videos.ts', 'src/middleware.ts', ...shared]],
  ['/shakchunni/', ['src/components/ShakchunniArticle.astro', ...shared]],
  ['/bn/shakchunni/', ['src/components/ShakchunniArticle.astro', 'src/middleware.ts', ...shared]],
  ['/shakchunnir-badhon/privacy.html', ['src/data/privacy-main.html']],
  ['/pagla-taan/', ['src/components/PaglaTaanPage.astro', 'public/img/pagla-taan', ...shared]],
  ['/bn/pagla-taan/', ['src/components/PaglaTaanPage.astro', 'public/img/pagla-taan', 'src/middleware.ts', ...shared]],
  ['/pagla-taan/privacy.html', ['src/data/privacy-pagla-taan.html']],
  ['/pagla-mair/', ['src/components/PaglaMairPage.astro', 'public/img/pagla-mair', ...shared]],
  ['/bn/pagla-mair/', ['src/components/PaglaMairPage.astro', 'public/img/pagla-mair', 'src/middleware.ts', ...shared]],
  ['/pagla-mair/privacy.html', ['src/data/privacy-pagla-mair.html']],
];
const lastmod = (files: string[]) => {
  try { return execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { encoding: 'utf8' }).trim(); } catch { return ''; }
};
export const GET: APIRoute = ({ site }) => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(([path, files]) => {
    const date = lastmod(files);
    return `<url><loc>${new URL(path, site)}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`;
  }).join('')}</urlset>\n`,
  { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
);
