import type { ReactNode } from 'react';

/**
 * Home-screen icons drawn as whole tiles, the way a real phone shows them: a coloured
 * square with a solid white symbol. The bank is fictional; the social, video and fitness apps
 * are real apps (Google, Instagram, YouTube, X, Strava), drawn simply in their familiar colours.
 */
export type IconName =
  | 'messages' | 'phone' | 'mail' | 'photos' | 'calendar' | 'bank' | 'circle'
  | 'fitness' | 'videos' | 'social' | 'feed' | 'search' | 'witness' | 'notes' | 'live' | 'scan';

interface Props {
  name: IconName;
  /** Calendar only: the weekday label and day number shown on the tile. */
  weekday?: string;
  day?: number;
  /** Bank only: the bank's initials. */
  monogram?: string;
}

const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif';
const HANDSET = 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z';

function Tile({ id, from, to, children }: { id: string; from: string; to: string; children: ReactNode }) {
  return (
    <>
      <defs>
        <linearGradient id={`ai-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="60" height="60" fill={`url(#ai-${id})`} />
      {children}
    </>
  );
}

function draw({ name, weekday = '', day = 1, monogram = '' }: Props): ReactNode {
  switch (name) {
    case 'messages':
      return (
        <Tile id="msg" from="#67dd7f" to="#22a548">
          <ellipse cx="30" cy="28" rx="18" ry="14.5" fill="#fff" />
          <path d="M17.5 36.5c-.6 3.6-2.4 6.3-4.7 8 4.4.2 8.2-1.3 10.6-3.8z" fill="#fff" />
        </Tile>
      );
    case 'phone':
      return (
        <Tile id="tel" from="#67dd7f" to="#22a548">
          <path d={HANDSET} fill="#fff" transform="translate(12.5 12.5) scale(1.45)" />
        </Tile>
      );
    case 'mail':
      return (
        <Tile id="mail" from="#5ab8ff" to="#1c6fe3">
          <rect x="11" y="17" width="38" height="27" rx="4.5" fill="#fff" />
          <path d="M12.5 19.5 30 33l17.5-13.5" fill="none" stroke="#3a8ff0" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M12.5 42 25 30.5M47.5 42 35 30.5" stroke="#cfe3fb" strokeWidth="1.6" />
        </Tile>
      );
    case 'photos':
      return (
        <>
          <rect width="60" height="60" fill="#fff" />
          <clipPath id="ai-ph-clip"><rect x="10" y="13" width="40" height="34" rx="6" /></clipPath>
          <g clipPath="url(#ai-ph-clip)">
            <rect x="10" y="13" width="40" height="34" fill="#cfe8ff" />
            <circle cx="40" cy="22" r="4.6" fill="#ffb21e" />
            <path d="M6 48 22 28l9 11 6-6 15 15z" fill="#35b45f" />
            <path d="M20 48 31 37l4 4 6-5 13 12z" fill="#1f8f49" />
          </g>
        </>
      );
    case 'calendar':
      return (
        <>
          <rect width="60" height="60" fill="#fff" />
          <text x="30" y="17.5" textAnchor="middle" fontFamily={FONT} fontSize="9.5" fontWeight="700" fill="#e6453a" letterSpacing=".4">{weekday}</text>
          <text x="30" y="46" textAnchor="middle" fontFamily={FONT} fontSize="28" fontWeight="300" fill="#1c1c1e">{day}</text>
        </>
      );
    case 'bank':
      return (
        <Tile id="bank" from="#22457e" to="#0e1f44">
          <text x="30" y="36.5" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontSize="20" fontWeight="700" fill="#e9c46a" letterSpacing="1">{monogram}</text>
          <path d="M18 42.5h24" stroke="#e9c46a" strokeWidth="1.4" />
          <path d="M22 19.5h16" stroke="#e9c46a" strokeWidth="1.4" opacity=".6" />
        </Tile>
      );
    case 'circle':
      return (
        <Tile id="circle" from="#b0b8c4" to="#7c8796">
          <circle cx="30" cy="23.5" r="8.5" fill="#fff" />
          <path d="M14 47c0-9.2 7.2-14.5 16-14.5S46 37.8 46 47z" fill="#fff" />
        </Tile>
      );
    case 'fitness':
      return (
        <Tile id="fit" from="#fc5200" to="#fc5200">
          <path d="M25.5 12 14 35h7l4.5-9 4.5 9h7z" fill="#fff" />
          <path d="M37 35l-3.5 7-3.5-7h-4.5l8 16 8-16z" fill="#ffc4a6" />
        </Tile>
      );
    case 'videos':
      return (
        <Tile id="vid" from="#ffffff" to="#ffffff">
          <rect x="9" y="17" width="42" height="27" rx="8" fill="#ff0033" />
          <path d="M26 24v13l11.5-6.5z" fill="#fff" />
        </Tile>
      );
    case 'social':
      return (
        <>
          <defs>
            <radialGradient id="ai-ig" cx="0.28" cy="1.05" r="1.3">
              <stop offset="0" stopColor="#ffd776" />
              <stop offset="0.12" stopColor="#ffd776" />
              <stop offset="0.38" stopColor="#f3613b" />
              <stop offset="0.6" stopColor="#d92e7f" />
              <stop offset="0.85" stopColor="#7638fa" />
            </radialGradient>
          </defs>
          <rect width="60" height="60" fill="url(#ai-ig)" />
          <rect x="14" y="14" width="32" height="32" rx="9.5" fill="none" stroke="#fff" strokeWidth="3.4" />
          <circle cx="30" cy="30" r="7.6" fill="none" stroke="#fff" strokeWidth="3.4" />
          <circle cx="39" cy="21" r="2.1" fill="#fff" />
        </>
      );
    case 'search':
      return (
        <Tile id="srch" from="#ffffff" to="#ffffff">
          <path d="M42.3 30.5c0-.9-.1-1.8-.2-2.6H30v4.9h6.9a6 6 0 0 1-2.6 3.9v3.2h4.2c2.4-2.3 3.8-5.6 3.8-9.4z" fill="#4285f4" />
          <path d="M30 43c3.5 0 6.4-1.2 8.5-3.1l-4.2-3.2c-1.2.8-2.6 1.3-4.3 1.3-3.3 0-6.1-2.2-7.1-5.2h-4.3v3.3A12.9 12.9 0 0 0 30 43z" fill="#34a853" />
          <path d="M22.9 32.8a7.7 7.7 0 0 1 0-5V24.5h-4.3a12.9 12.9 0 0 0 0 11.6z" fill="#fbbc05" />
          <path d="M30 22.1c1.9 0 3.6.6 4.9 1.9l3.7-3.7A12.4 12.4 0 0 0 30 17a12.9 12.9 0 0 0-11.4 7.5l4.3 3.3c1-3 3.8-5.7 7.1-5.7z" fill="#ea4335" />
        </Tile>
      );
    case 'feed':
      return (
        <Tile id="feed" from="#000000" to="#000000">
          <path d="M17 16h8l18 28h-8z" fill="#fff" />
          <path d="M41.5 16h3.3L32.2 30.4l-1.8-2.5zM15.2 44l12.9-14.7 1.8 2.5L18.6 44z" fill="#fff" />
        </Tile>
      );
    case 'witness':
      return (
        <Tile id="wit" from="#f7bb58" to="#d9861b">
          <path d="M14 18.5c0-2.5 2-4.5 4.5-4.5h23c2.5 0 4.5 2 4.5 4.5v15c0 2.5-2 4.5-4.5 4.5H25l-8.5 7v-7c-1.5-.4-2.5-1.9-2.5-3.5z" fill="#241503" />
          <circle cx="22.5" cy="26" r="2.4" fill="#f7bb58" />
          <circle cx="30" cy="26" r="2.4" fill="#f7bb58" />
          <circle cx="37.5" cy="26" r="2.4" fill="#f7bb58" />
        </Tile>
      );
    case 'notes':
      return (
        <>
          <rect width="60" height="60" fill="#fffdf5" />
          <rect width="60" height="17" fill="#f6c443" />
          <path d="M12 27h36M12 34h36M12 41h26" stroke="#d8d0bb" strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'live':
      return (
        <Tile id="live" from="#2c3b56" to="#1d283c">
          <rect x="24" y="12" width="12" height="22" rx="6" fill="#9fb0c8" />
          <path d="M18 29a12 12 0 0 0 24 0M30 41v6M24 47h12" fill="none" stroke="#9fb0c8" strokeWidth="2.6" strokeLinecap="round" />
        </Tile>
      );
    case 'scan':
      return (
        <Tile id="scan" from="#2c3b56" to="#1d283c">
          <path d="M14 22v-8h8M38 14h8v8M46 38v8h-8M22 46h-8v-8" fill="none" stroke="#9fb0c8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19 30h22" stroke="#f0a33a" strokeWidth="2.6" strokeLinecap="round" />
        </Tile>
      );
  }
}

export function AppIcon(props: Props) {
  return (
    <svg className="app-tile" viewBox="0 0 60 60" aria-hidden="true">
      {draw(props)}
    </svg>
  );
}
