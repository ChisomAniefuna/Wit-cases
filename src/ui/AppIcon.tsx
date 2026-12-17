import type { ReactNode } from 'react';

/**
 * Home-screen icons drawn as whole tiles, the way a real phone shows them: a coloured
 * square with a solid white symbol. Brands inside the game (bank, video, social, fitness)
 * are fictional, so their icons are our own designs.
 */
export type IconName =
  | 'messages' | 'phone' | 'mail' | 'photos' | 'calendar' | 'bank' | 'circle'
  | 'fitness' | 'videos' | 'social' | 'feed' | 'witness' | 'notes' | 'live' | 'scan';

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
        <Tile id="fit" from="#ff7a59" to="#e2335f">
          <path d="M30 46.5S12.5 36 12.5 24.6c0-5.3 4-9.1 8.8-9.1 3.6 0 6.8 2.1 8.7 5.2 1.9-3.1 5.1-5.2 8.7-5.2 4.8 0 8.8 3.8 8.8 9.1C47.5 36 30 46.5 30 46.5z" fill="#fff" />
          <path d="M14 29h8.5l3-6 4.5 12 3.5-8 2 2H46" fill="none" stroke="#ec4a5e" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
        </Tile>
      );
    case 'videos':
      return (
        <Tile id="vid" from="#30c9b4" to="#3557d6">
          <rect x="11" y="16" width="38" height="25" rx="7" fill="#fff" />
          <path d="M26.5 22.5v12l10-6z" fill="#3a6fd8" />
          <path d="M22 46h16" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
        </Tile>
      );
    case 'social':
      return (
        <Tile id="soc" from="#3fd6a0" to="#2a7bea">
          <path d="M9.5 30C14 21.5 21.5 17 30 17s16 4.5 20.5 13C46 38.5 38.5 43 30 43S14 38.5 9.5 30z" fill="#fff" />
          <circle cx="30" cy="30" r="8" fill="#2f86e6" />
          <circle cx="32.6" cy="27.4" r="2.4" fill="#fff" />
        </Tile>
      );
    case 'feed':
      return (
        <Tile id="feed" from="#ff8a3d" to="#e0336b">
          <path d="M13 17.5c0-2.5 2-4.5 4.5-4.5h25c2.5 0 4.5 2 4.5 4.5v17c0 2.5-2 4.5-4.5 4.5H28l-9 7.5V39h-1.5c-2.5 0-4.5-2-4.5-4.5z" fill="#fff" />
          <path d="M26.5 19.5l-2 15M34.5 19.5l-2 15M21.5 24.5h15M20.5 29.5h15" stroke="#e8496a" strokeWidth="2.6" strokeLinecap="round" />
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
