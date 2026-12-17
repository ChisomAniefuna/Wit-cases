import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import type { CaseFile, ItemId } from '../cases/types';
import { statementsInLog } from '../game/chat';
import { useCaseRun } from '../game/useCaseRun';
import { useActiveClock } from '../game/activeClock';
import { applyAttempt } from '../game/scoring';
import { track } from '../lib/analytics';
import { timing } from '../ui/timing';
import { loadSeen, saveSeen } from '../game/seen';
import { AnswerSheet, type Draft } from '../ui/AnswerSheet';
import { ProTeaser, type ProFeature } from '../ui/ProTeaser';
import type { AppId, AppProps } from '../apps/types';
import { WitnessChat } from '../apps/WitnessChat';
import { Home } from '../apps/Home';
import { Messages } from '../apps/Messages';
import { Photos } from '../apps/Photos';
import { PhoneApp } from '../apps/PhoneApp';
import { Bank } from '../apps/Bank';
import { Mail } from '../apps/Mail';
import { Calendar } from '../apps/Calendar';
import { InnerCircle } from '../apps/InnerCircle';
import { CaseNotes } from '../apps/CaseNotes';
import { Fitness } from '../apps/Fitness';
import { Videos } from '../apps/Videos';
import { Social } from '../apps/Social';
import { Feed } from '../apps/Feed';
import { Search } from '../apps/Search';
import { t } from '../i18n';

const EVIDENCE_APPS: Partial<Record<AppId, (p: AppProps) => React.ReactElement>> = {
  messages: Messages, photos: Photos, phone: PhoneApp, bank: Bank, mail: Mail, calendar: Calendar, circle: InnerCircle,
  fitness: Fitness, videos: Videos, social: Social, feed: Feed, search: Search,
};

export function CaseScreen({ c }: { c: CaseFile }) {
  const api = useCaseRun(c);
  const navigate = useNavigate();
  const [seen, setSeen] = useState(() => loadSeen(c.id));
  const [view, setView] = useState<AppId | 'home'>(() => (api.chatEnded ? 'home' : 'witness'));
  const [draft, setDraft] = useState<Draft | null>(null);
  const [picking, setPicking] = useState<'answer' | 'proof' | null>(null);
  const [pro, setPro] = useState<ProFeature | null>(null);

  useEffect(() => { track('case_opened', { case_id: c.id }); }, [c.id]);
  useActiveClock(!api.run.finished, api.addTime);

  if (api.run.finished) return <Navigate to={`/case/${c.id}/result`} replace />;

  const markSeen = (n: number) => { setSeen(n); saveSeen(c.id, n); };
  const witnessNodes = api.run.chatLog.slice(seen).filter((id) => c.chat.nodes.find((n) => n.id === id)?.from === 'witness');
  const unread = view === 'witness' ? 0 : witnessNodes.length;

  const openPuzzle = (id: string) => setDraft({ puzzleId: id });
  const startPick = (kind: 'answer' | 'proof') => { setPicking(kind); setView('home'); };
  const cancelPick = () => { setPicking(null); setView('notes'); };
  const onPick = (id: ItemId) => {
    if (!picking || !draft) return;
    setDraft({ ...draft, [picking]: id, result: undefined });
    setPicking(null);
    setView('notes');
  };

  const submit = () => {
    if (!draft?.answer || !draft.proof) return;
    const before = api.run.puzzles[draft.puzzleId];
    const result = api.answer(draft.puzzleId, draft.answer, draft.proof);
    const pz = c.puzzles.find((p) => p.id === draft.puzzleId)!;
    track('puzzle_answered', { case_id: c.id, puzzle_id: pz.id, result, attempt: before.attempts + 1 });
    if (pz.kind === 'lie' && result !== 'wrong') track('lie_caught', { case_id: c.id, puzzle_id: pz.id });
    const points = applyAttempt(before, result).points;
    setDraft({ ...draft, result, points });
  };

  const closeCase = () => {
    track('case_finished', { case_id: c.id, score: api.score });
    api.finish();
    navigate(`/case/${c.id}/result`);
  };

  const openApp = (app: AppId) => {
    setView(app);
    if (app === 'witness') markSeen(api.run.chatLog.length);
  };

  const goHome = () => setView('home');
  let body: React.ReactNode;
  if (view === 'witness') {
    body = (
      <WitnessChat
        c={c}
        api={api}
        typingMs={timing.typingMs}
        seenCount={seen}
        onSeen={markSeen}
        onOpenPhone={api.chatEnded && !picking ? () => { track('chat_finished', { case_id: c.id }); goHome(); } : undefined}
        onBack={api.chatEnded ? goHome : picking ? undefined : () => navigate('/cases')}
        backLabel={api.chatEnded ? t('nav.home') : t('nav.cases')}
      />
    );
  } else if (view === 'notes' && !picking) {
    body = <CaseNotes c={c} run={api.run} score={api.score} onOpenPuzzle={openPuzzle} onClose={closeCase} onBack={goHome} />;
  } else if (view !== 'home' && view !== 'notes' && EVIDENCE_APPS[view]) {
    const App = EVIDENCE_APPS[view]!;
    body = <App c={c} visible={api.visible} picking={!!picking} onPick={onPick} onBack={goHome} />;
  } else {
    body = (
      <Home
        c={c}
        score={api.score}
        unread={unread}
        onOpen={(a) => (picking && (a === 'notes' || a === 'witness') ? undefined : openApp(a))}
        onPro={(f) => { track('pro_feature_tapped', { case_id: c.id, feature: f }); setPro(f); }}
        onExit={picking ? undefined : () => navigate('/cases')}
      />
    );
  }

  const puzzle = draft && c.puzzles.find((p) => p.id === draft.puzzleId);
  return (
    <div data-testid="case-screen" className={`screen${picking ? ' picking' : ''}`}>
      {picking && (
        <div className="pick-banner" role="status">
          <span>{picking === 'proof' ? t('pick.proof') : t('pick.answer')}</span>
          <button onClick={cancelPick}>{t('pick.cancel')}</button>
        </div>
      )}
      {body}
      {view === 'notes' && !picking && draft && puzzle && (
        <AnswerSheet
          c={c}
          puzzle={puzzle}
          index={c.puzzles.indexOf(puzzle)}
          state={api.run.puzzles[puzzle.id]}
          draft={draft}
          statements={statementsInLog(c.chat, api.run.chatLog)}
          onAnswer={(a) => setDraft({ ...draft, answer: a, result: undefined })}
          onPick={startPick}
          onSubmit={submit}
          onSkip={() => { api.skipPuzzle(puzzle.id); setDraft(null); }}
          onClose={() => setDraft(null)}
        />
      )}
      {pro && <ProTeaser feature={pro} caseId={c.id} onClose={() => setPro(null)} />}
    </div>
  );
}
