import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import type { CaseFile } from '../cases/types';
import { caseLocksOn, loadProgress, lockReason } from '../game/progress';
import { track } from '../lib/analytics';
import { releaseDay, releaseLabel } from '../lib/format';
import { t } from '../i18n';
import { LangPicker } from '../i18n/LangPicker';
import { upcomingNote } from '../lib/upcoming';
import { ProTeaser } from '../ui/ProTeaser';
import type { HeroLines } from './HeroDemo';

// The demo and its kit load after the page, so the first paint doesn't wait for them
const HeroDemo = lazy(() => import('./HeroDemo'));

// The hero demo plays the opening of Case 1, in the player's language
function heroLines(cases: CaseFile[]): HeroLines | null {
  const c = cases.find((x) => x.id === 'case-1');
  if (!c) return null;
  const node = (id: string) => c.chat.nodes.find((n) => n.id === id)?.text;
  const c1 = node('c1'), c2 = node('c2'), pickA = node('pa'), pickB = node('pb'), reply = node('c3b');
  const name = c.people.find((p) => p.id === c.witness.personId)?.name;
  if (!c1 || !c2 || !pickA || !pickB || !reply || !name) return null;
  return {
    date: t('lp.lock.date'), priya: t('lp.lock.priya'), priyaTime: '00:16', now: t('lp.lock.now'),
    name, back: t('nav.back'), today: t('chat.today'), c1, c2, pickA, pickB, reply, typeOwn: t('chat.typePlaceholder'),
  };
}

const STEPS = [
  { title: 'lp.step1.title', body: 'lp.step1.body' },
  { title: 'lp.step2.title', body: 'lp.step2.body' },
  { title: 'lp.step3.title', body: 'lp.step3.body' },
] as const;

export function Landing({ cases, today }: { cases: CaseFile[]; today: string }) {
  const [pro, setPro] = useState(false);
  const progress = loadProgress();
  const first = cases[0];
  const launched = first && (!caseLocksOn() || today >= first.releaseDate);
  const hero = heroLines(cases);

  const openPro = () => {
    track('pro_feature_tapped', { feature: 'live_witness', from: 'landing' });
    setPro(true);
  };

  return (
    <div className="lp">
      <nav className="lp-nav lp-wrap">
        <LangPicker />
        <Link to="/cases" className="lp-navlink">{t('lp.nav.cases')}</Link>
      </nav>

      <header className="lp-hero lp-wrap">
        <div className="lp-hero-text">
          <h1 className="lp-title">Witness</h1>
          <p className="lp-tagline">{t('lp.tagline')}</p>
          <p className="lp-lede">{t('lp.lede')}</p>
          <div className="lp-cta-row">
            <Link to="/cases" className="btn red lp-cta">{t('lp.cta')}</Link>
            {!launched && first && <span className="lp-note">{t('lp.firstOpens', { date: releaseDay(first.releaseDate) })}</span>}
          </div>
          <p className="lp-small">{t('lp.free')}</p>
        </div>

        {hero && (
          <div className="lp-demo" aria-hidden="true">
            <Suspense fallback={<div className="lp-demo-wait" />}>
              <HeroDemo lines={hero} />
            </Suspense>
          </div>
        )}
      </header>

      <section className="lp-section lp-wrap">
        <h2>{t('lp.how')}</h2>
        <ol className="lp-steps">
          {STEPS.map((s, i) => (
            <li key={s.title} data-testid="how-step">
              <span className="lp-step-n" aria-hidden="true">{i + 1}</span>
              <h3>{t(s.title)}</h3>
              <p>{t(s.body)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="lp-section lp-wrap">
        <h2>{t('lp.cases')}</h2>
        <div className="lp-cases">
          {cases.map((c) => {
            const reason = lockReason(c, cases, progress, today);
            const status = reason === 'not-released' ? releaseLabel(c.releaseDate) : reason ? t('lp.unlocksAfter', { n: c.number - 1 }) : t('lp.playNow');
            return (
              <Link key={c.id} to="/cases" className={`lp-case${reason ? ' locked' : ''}`} aria-label={t('lp.caseAria', { n: c.number, title: c.title, status })}>
                <span className="lp-case-n" aria-hidden="true">{c.number}</span>
                <span className="lp-case-place">{c.setting.country}</span>
                <h3>{c.title}</h3>
                <p>{c.hook}</p>
                <span className="lp-case-status">{status}</span>
              </Link>
            );
          })}
          <div className="lp-case locked">
            <span className="lp-case-n" aria-hidden="true">{cases.length + 1}</span>
            <span className="lp-case-place">{t('lp.onTheWay')}</span>
            <h3>{t('lp.moreComing')}</h3>
            <p>{upcomingNote(cases.length)}</p>
          </div>
        </div>
      </section>

      <section className="lp-section lp-pro lp-wrap">
        <span className="pro-badge">Pro</span>
        <h2>{t('lp.pro.title')}</h2>
        <p>{t('lp.pro.body')}</p>
        <button className="btn ghost" onClick={openPro}>{t('lp.pro.cta')}</button>
      </section>

      <section className="lp-section lp-final lp-wrap">
        <h2>{t('lp.final')}</h2>
        <Link to="/cases" className="btn red lp-cta">{t('lp.cta')}</Link>
      </section>

      <footer className="lp-footer lp-wrap">{t('lp.footer')}</footer>

      {pro && <div className="lp-sheet-host"><ProTeaser feature="live_witness" onClose={() => setPro(false)} /></div>}
    </div>
  );
}
