import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { CaseFile } from '../cases/types';
import { loadProgress, lockReason } from '../game/progress';
import { track } from '../lib/analytics';
import { releaseLabel } from '../lib/format';
import { ProTeaser } from '../ui/ProTeaser';

const STEPS = [
  { title: 'The witness texts you', body: 'Someone close to the dead messages you first. Talk to them. Choose your replies, or type your own.' },
  { title: 'You search the phone', body: 'Messages, photos, calls, the bank, the mail, the calendar. Everything the victim left behind.' },
  { title: 'You prove it', body: 'Ten puzzles per case. Every answer needs proof from the phone. Guessing costs you points.' },
];

export function Landing({ cases, today }: { cases: CaseFile[]; today: string }) {
  const [pro, setPro] = useState(false);
  const progress = loadProgress();
  const first = cases[0];
  const launched = first && today >= first.releaseDate;

  const openPro = () => {
    track('pro_feature_tapped', { feature: 'live_witness', from: 'landing' });
    setPro(true);
  };

  return (
    <div className="lp">
      <nav className="lp-nav">
        <Link to="/cases" className="lp-navlink">Case files</Link>
      </nav>

      <header className="lp-hero">
        <div className="lp-hero-text">
          <h1 className="lp-title">Witness</h1>
          <p className="lp-tagline">Every phone keeps a secret. This one belongs to the dead.</p>
          <p className="lp-lede">
            A witness messages you first. Then they hand you the victim's phone. Read the messages, check the calls,
            follow the money, and catch the lie before you name the killer.
          </p>
          <div className="lp-cta-row">
            <Link to="/cases" className="btn red lp-cta">Open the case files</Link>
            {!launched && first && <span className="lp-note">First cases open {releaseLabel(first.releaseDate).replace('Coming ', '')}</span>}
          </div>
          <p className="lp-small">Free. No sign-up. Plays in your phone's browser.</p>
        </div>

        <div className="lp-device" aria-hidden="true">
          <div className="lp-device-screen">
            <div className="lp-lock-time">06:52</div>
            <div className="lp-lock-date">Friday 25 December</div>
            <div className="lp-notif red"><b>Missed calls (2)</b><span>Priya</span><i>00:12</i></div>
            <div className="lp-notif"><b>Priya</b><span>Edmund? You said you'd text. Answer me.</span><i>00:16</i></div>
            <div className="lp-notif"><b>Unknown number</b><span>Hello? Daniel Whitcombe gave me this number.</span><i>now</i></div>
          </div>
        </div>
      </header>

      <section className="lp-section">
        <h2>How it works</h2>
        <ol className="lp-steps">
          {STEPS.map((s, i) => (
            <li key={s.title} data-testid="how-step">
              <span className="lp-step-n">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="lp-section">
        <h2>The cases</h2>
        <div className="lp-cases">
          {cases.map((c) => {
            const reason = lockReason(c, cases, progress, today);
            const status = reason === 'not-released' ? releaseLabel(c.releaseDate) : reason ? `Unlocks after Case ${c.number - 1}` : 'Play now';
            return (
              <Link key={c.id} to="/cases" className={`lp-case${reason ? ' locked' : ''}`}>
                <span className="lp-case-num">Case {c.number} · {c.setting.country}</span>
                <h3>{c.title}</h3>
                <p>{c.hook}</p>
                <span className="lp-case-status">{status}</span>
              </Link>
            );
          })}
          <div className="lp-case locked lp-case-more">
            <span className="lp-case-num">Coming next</span>
            <h3>New Year. Work. Money.</h3>
            <p>A New Year case on 30 December, then two more in January.</p>
          </div>
        </div>
      </section>

      <section className="lp-section lp-pro">
        <span className="pro-badge">Pro</span>
        <h2>Talk to the witness live</h2>
        <p>Question the witness out loud, or turn your own room into the crime scene. Coming to Witness Pro.</p>
        <button className="btn ghost" onClick={openPro}>Join the Pro waitlist</button>
      </section>

      <section className="lp-section lp-final">
        <h2>Someone is lying.</h2>
        <Link to="/cases" className="btn red lp-cta">Open the case files</Link>
      </section>

      <footer className="lp-footer">Witness · All people, places, brands and banks are fictional.</footer>

      {pro && <div className="lp-sheet-host"><ProTeaser feature="live_witness" onClose={() => setPro(false)} /></div>}
    </div>
  );
}
