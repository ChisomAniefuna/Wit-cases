import { useMemo } from 'react';
import { Route, Routes, useLocation, useParams } from 'react-router-dom';
import type { CaseFile } from './cases/types';
import { CASES } from './cases';
import { loadProgress, lockReason } from './game/progress';
import { todayLocal } from './lib/format';
import { PhoneFrame } from './ui/PhoneFrame';
import { CaseSelect, lockLabel } from './screens/CaseSelect';
import { LockedCase } from './screens/LockedCase';
import { CaseScreen } from './screens/CaseScreen';
import { Result } from './screens/Result';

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

export function AppRoutes({ cases = CASES, today = devToday() ?? todayLocal() }: Props) {
  return (
    <PhoneFrame>
      <Routes>
        <Route path="/" element={<Home cases={cases} today={today} />} />
        <Route path="/case/:id" element={<Guarded cases={cases} today={today} page="case" />} />
        <Route path="/case/:id/result" element={<Guarded cases={cases} today={today} page="result" />} />
        <Route path="*" element={<LockedCase />} />
      </Routes>
    </PhoneFrame>
  );
}
