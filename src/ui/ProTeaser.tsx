import { useState, type FormEvent } from 'react';
import { track } from '../lib/analytics';
import { isValidEmail, joinWaitlist } from '../lib/waitlist';

export type ProFeature = 'live_witness' | 'room_scan';

export function ProTeaser({ feature, onClose }: { feature: ProFeature; caseId?: string; onClose(): void }) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'invalid' | 'error'>('idle');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email.trim().toLowerCase())) { setState('invalid'); return; }
    setState('sending');
    const r = await joinWaitlist(email, feature);
    setState(r);
    if (r === 'ok') track('waitlist_joined', { feature });
  };

  return (
    <div className="sheet-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" role="dialog" aria-label="Witness Pro">
        <div className="grab" />
        <span className="pro-badge">Pro</span>
        <h3 style={{ marginTop: 8 }}>Coming to Witness Pro</h3>
        <p className="prompt">Talk to the witness live, or turn your own room into the crime scene. Join the waitlist and be first in.</p>
        {state === 'ok' ? (
          <>
            <div className="feedback good">You're on the list.</div>
            <div className="actions"><button className="btn block" onClick={onClose}>Back to the case</button></div>
          </>
        ) : (
          <form onSubmit={submit} noValidate>
            <label htmlFor="wl-email" className="step" style={{ display: 'block' }}>Email</label>
            <input id="wl-email" className="field" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            {state === 'invalid' && <div className="feedback wrong">Enter a valid email</div>}
            {state === 'error' && <div className="feedback wrong">That didn't go through. Try again in a moment.</div>}
            <div className="actions">
              <button className="btn red block" type="submit" disabled={state === 'sending'}>Join the waitlist</button>
              <button className="btn ghost block" type="button" onClick={onClose}>Not now</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
