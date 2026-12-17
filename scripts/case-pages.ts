/**
 * After `vite build`, writes dist/case/<id>/index.html copies of dist/index.html
 * whose link-preview tags describe that case, so shared case links preview properly.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { CaseFile } from '../src/cases/types';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function setMeta(html: string, attr: 'property' | 'name', key: string, value: string): string {
  const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`);
  const tag = `<meta ${attr}="${key}" content="${esc(value)}">`;
  return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `${tag}\n</head>`);
}

/** The site's public address: SITE_URL if set, else the production address Vercel gives the build. */
export function siteUrlFromEnv(env: Record<string, string | undefined>): string {
  if (env.SITE_URL) return env.SITE_URL;
  if (env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return '';
}

export function writeCasePages(distDir: string, cases: CaseFile[], siteUrl = ''): void {
  const base = readFileSync(join(distDir, 'index.html'), 'utf8');
  const root = siteUrl.replace(/\/$/, '');
  for (const c of cases) {
    const title = `Case ${c.number}: ${c.title}`;
    const image = `${root}/og/${c.id}.png`;
    let html = base.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)} · Witness</title>`);
    html = setMeta(html, 'property', 'og:title', title);
    html = setMeta(html, 'property', 'og:description', c.hook);
    html = setMeta(html, 'property', 'og:image', image);
    html = setMeta(html, 'name', 'twitter:title', title);
    html = setMeta(html, 'name', 'twitter:description', c.hook);
    html = setMeta(html, 'name', 'twitter:image', image);
    if (root) html = setMeta(html, 'property', 'og:url', `${root}/case/${c.id}`);
    const dir = join(distDir, 'case', c.id);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), html);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const { CASES } = await import('../src/cases/index');
  writeCasePages('dist', CASES, siteUrlFromEnv(process.env));
  console.log(`Wrote ${CASES.length} case pages`);
}
