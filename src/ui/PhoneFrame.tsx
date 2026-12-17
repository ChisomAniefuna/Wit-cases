import { useEffect, useState, type ReactNode } from 'react';

function clock(): string {
  const d = new Date();
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/** The status-bar battery. White when the charge is fine, red only when it is low (20% or less). */
export function Battery({ level }: { level: number }) {
  const pct = Math.max(0, Math.min(100, Math.round(level)));
  return (
    <span className={`battery${pct <= 20 ? ' low' : ''}`}>
      <i style={{ width: `${pct}%` }} />
    </span>
  );
}

export function PhoneFrame({ children }: { children: ReactNode }) {
  const [time, setTime] = useState(clock);
  useEffect(() => {
    const t = setInterval(() => setTime(clock()), 20_000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="stage">
      <div className="phone">
        <div className="statusbar" aria-hidden="true">
          <span>{time}</span>
          <span className="icons">
            <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1" /><rect x="4.3" y="5" width="3" height="6" rx="1" /><rect x="8.6" y="2.5" width="3" height="8.5" rx="1" /><rect x="13" y="0" width="3" height="11" rx="1" opacity="0.35" /></svg>
            <Battery level={82} />
          </span>
        </div>
        <div className="screen">{children}</div>
      </div>
    </div>
  );
}
