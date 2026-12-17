import { useState, type FormEvent } from 'react';
import { track } from '../lib/analytics';
import { isValidEmail, joinWaitlist } from '../lib/waitlist';
import { t } from '../i18n';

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
      <div className="sheet" role="dialog" aria-label={t('pro.aria')}>
        <div className="grab" />
        <span className="pro-badge">Pro</span>
        <h3 style={{ marginTop: 8 }}>{t('pro.title')}</h3>
        <p className="prompt">{t('pro.body')}</p>
        {state === 'ok' ? (
          <>
            <div className="feedback good">{t('pro.ok')}</div>
            <div className="actions"><button className="btn block" onClick={onClose}>{t('pro.backToCase')}</button></div>
          </>
        ) : (
          <form onSubmit={submit} noValidate>
            <label htmlFor="wl-email" className="step" style={{ display: 'block' }}>{t('pro.email')}</label>
            <input id="wl-email" className="field" type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            {state === 'invalid' && <div className="feedback wrong">{t('pro.invalid')}</div>}
            {state === 'error' && <div className="feedback wrong">{t('pro.error')}</div>}
            <div className="actions">
              <button className="btn red block" type="submit" disabled={state === 'sending'}>{t('pro.join')}</button>
              <button className="btn ghost block" type="button" onClick={onClose}>{t('pro.notNow')}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
