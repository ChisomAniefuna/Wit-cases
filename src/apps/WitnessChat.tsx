import { useEffect, useRef, useState } from 'react';
import type { CaseFile, ChatNode } from '../cases/types';
import type { CaseRunApi } from '../game/useCaseRun';
import { AppBar } from '../ui/AppBar';
import { Avatar } from '../ui/Avatar';

interface Props {
  c: CaseFile;
  api: Pick<CaseRunApi, 'run' | 'chatEnded' | 'choose'>;
  typingMs?: number;
  seenCount: number;
  onSeen(count: number): void;
  onOpenPhone?: () => void;
  onBack?: () => void;
}

export function WitnessChat({ c, api, typingMs = 600, seenCount, onSeen, onOpenPhone, onBack }: Props) {
  const witness = c.people.find((p) => p.id === c.witness.personId)!;
  const nodes = api.run.chatLog.map((id) => c.chat.nodes.find((n) => n.id === id)).filter(Boolean) as ChatNode[];
  const [revealed, setRevealed] = useState(() => Math.min(seenCount, nodes.length));
  const [typing, setTyping] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  // Reveal new nodes one by one; witness lines get a typing indicator first.
  useEffect(() => {
    if (revealed >= nodes.length) { setTyping(false); return; }
    const next = nodes[revealed];
    if (next.from === 'player') { setRevealed((r) => r + 1); return; }
    setTyping(true);
    const t = setTimeout(() => { setTyping(false); setRevealed((r) => r + 1); }, typingMs);
    return () => clearTimeout(t);
  }, [revealed, nodes.length]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (revealed > seenCount) onSeen(revealed); }, [revealed]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const el = logRef.current;
    if (el && typeof el.scrollTo === 'function') el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [revealed, typing]);

  const allShown = revealed >= nodes.length;
  const current = c.chat.nodes.find((n) => n.id === api.run.chatNodeId);
  const choices = allShown && current?.choices?.length ? current.choices : null;

  return (
    <div className="chat">
      <AppBar
        onBack={onBack}
        title={<span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Avatar name={witness.name} src={witness.avatar} /><span>{witness.name}</span></span>}
      />
      <div className="chat-log" ref={logRef}>
        <div className="day-sep">Today</div>
        {nodes.slice(0, revealed).map((n, i) => (
          <div key={`${n.id}-${i}`} className={`bubble ${n.from === 'player' ? 'me' : 'them'}`}>{n.text}</div>
        ))}
        {typing && <div className="typing" aria-label={`${witness.name} is typing`}><i /><i /><i /></div>}
      </div>
      {choices && (
        <div className="chat-replies">
          {choices.map((ch, i) => (
            <button key={ch.next + i} className="reply" onClick={() => api.choose(i)}>{ch.label}</button>
          ))}
        </div>
      )}
      {allShown && api.chatEnded && onOpenPhone && (
        <div className="chat-replies">
          <button className="btn red block" onClick={onOpenPhone}>Open the phone</button>
        </div>
      )}
    </div>
  );
}
