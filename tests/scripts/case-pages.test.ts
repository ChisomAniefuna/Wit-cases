import { describe, it, expect } from 'vitest';
import { mkdtempSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { writeCasePages, siteUrlFromEnv } from '../../scripts/case-pages';
import { fixtureCase } from '../fixtures/fixtureCase';

const BASE = `<!doctype html><html><head>
<title>Witness</title>
<meta property="og:title" content="Witness" />
<meta property="og:description" content="A phone. A witness. A death that wasn't an accident. Can you solve it?" />
<meta property="og:image" content="/og/witness.png" />
<meta name="twitter:title" content="Witness" />
<meta name="twitter:description" content="A phone. A witness. A death that wasn't an accident. Can you solve it?" />
<meta name="twitter:image" content="/og/witness.png" />
</head><body></body></html>`;

describe('case pages', () => {
  it('creates one page per case with that case in its link preview', () => {
    const dist = mkdtempSync(join(tmpdir(), 'dist-'));
    writeFileSync(join(dist, 'index.html'), BASE);
    const c2 = { ...fixtureCase, id: 'case-2', number: 2 as const, title: 'Second & "Best"', hook: 'Hook <two>' };
    writeCasePages(dist, [fixtureCase, c2]);
    const page = readFileSync(join(dist, 'case', 'fixture', 'index.html'), 'utf8');
    expect(page).toContain('<meta property="og:title" content="Case 1: The Fixture">');
    expect(page).toContain(`<meta property="og:description" content="${fixtureCase.hook}">`);
    expect(page).toContain('<meta property="og:image" content="/og/fixture.png">');
    expect(page).toContain('<title>Case 1: The Fixture · Witness</title>');
    expect(page).toContain('<meta name="twitter:title" content="Case 1: The Fixture">');
    const page2 = readFileSync(join(dist, 'case', 'case-2', 'index.html'), 'utf8');
    expect(page2).toContain('content="Case 2: Second &amp; &quot;Best&quot;"');
    expect(page2).toContain('content="Hook &lt;two&gt;"');
    expect(existsSync(join(dist, 'index.html'))).toBe(true);
  });

  it('uses an absolute image url when a site url is given', () => {
    const dist = mkdtempSync(join(tmpdir(), 'dist-'));
    writeFileSync(join(dist, 'index.html'), BASE);
    writeCasePages(dist, [fixtureCase], 'https://witness.example/');
    expect(readFileSync(join(dist, 'case', 'fixture', 'index.html'), 'utf8')).toContain('content="https://witness.example/og/fixture.png"');
  });
});

describe('siteUrlFromEnv', () => {
  it('prefers SITE_URL', () =>
    expect(siteUrlFromEnv({ SITE_URL: 'https://witness.example', VERCEL_PROJECT_PRODUCTION_URL: 'wit.vercel.app' })).toBe('https://witness.example'));
  it("falls back to Vercel's production address", () =>
    expect(siteUrlFromEnv({ VERCEL_PROJECT_PRODUCTION_URL: 'wit-cases.vercel.app' })).toBe('https://wit-cases.vercel.app'));
  it('is empty with neither', () => expect(siteUrlFromEnv({})).toBe(''));
});
