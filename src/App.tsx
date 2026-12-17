import { useMemo } from 'react';
import { Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom';
import type { CaseFile } from './cases/types';
import { CASES } from './cases';
import { loadProgress, lockReason, setOpenAll } from './game/progress';
import { todayLocal } from './lib/format';
import { PhoneFrame } from './ui/PhoneFrame';
import { CaseSelect, lockLabel } from './screens/CaseSelect';
import { LockedCase } from './screens/LockedCase';
import { CaseScreen } from './screens/CaseScreen';
import { Result } from './screens/Result';
import { Landing } from './screens/Landing';
import { useLang } from './i18n/LangProvider';
import { localizeCase } from './i18n/caseText';

interface Props { cases?: CaseFile[]; today?: string }

function Home({ cases, today }: Required<Props>) {
  const { key } = useLocation();
  const progress = useMemo(() => loadProgress(), [key]); // re-read when navigating back home
  return <CaseSelect cases={cases} progress={progress} today={today} />;
}

function Guarded({ cases, today, page }: Required<Props> & { page: 'case' | 'result' }) {
  const { id = '' } = useParams();
  const c = cases.find((x) => x.id === id);
  if (!c) return <LockedCase />;
  const reason = lockReason(c, cases, loadProgress(), today);
  if (reason) return <LockedCase title={c.title} reason={lockLabel(c, cases, reason)} />;
  return page === 'case' ? <CaseScreen key={c.id} c={c} /> : <Result key={c.id} c={c} cases={cases} today={today} />;
}

/** Dev builds accept ?today=YYYY-MM-DD so unreleased cases can be reviewed. Production ignores it. */
function devToday(): string | undefined {
  if (!import.meta.env.DEV || typeof location === 'undefined') return undefined;
  const q = new URLSearchParams(location.search).get('today');
  if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) sessionStorage.setItem('witness.devToday', q);
  return sessionStorage.getItem('witness.devToday') ?? undefined;
}

/** Dev builds accept ?open=all to open every case for testing (both locks), and ?open=off to stop. It lasts for the browser tab. Production ignores it. */
function devOpenAll(): boolean {
  if (!import.meta.env.DEV || typeof location === 'undefined') return false;
  const q = new URLSearchParams(location.search).get('open');
  if (q === 'all') sessionStorage.setItem('witness.devOpenAll', '1');
  if (q === 'off') sessionStorage.removeItem('witness.devOpenAll');
  return sessionStorage.getItem('witness.devOpenAll') === '1';
}

export function AppRoutes({ cases: source = CASES, today = devToday() ?? todayLocal() }: Props) {
  setOpenAll(devOpenAll());
  const { lang, texts } = useLang();
  const cases = useMemo(() => source.map((c) => localizeCase(c, texts[c.id], lang)), [source, texts, lang]);
  return (
    <Routes>
      <Route path="/" element={<Landing cases={cases} today={today} />} />
      <Route element={<PhoneFrame><Outlet /></PhoneFrame>}>
        <Route path="/cases" element={<Home cases={cases} today={today} />} />
        <Route path="/case/:id" element={<Guarded cases={cases} today={today} page="case" />} />
        <Route path="/case/:id/result" element={<Guarded cases={cases} today={today} page="result" />} />
        <Route path="*" element={<LockedCase />} />
      </Route>
    </Routes>
  );
}
