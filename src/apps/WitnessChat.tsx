import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { CaseFile, ChatNode } from '../cases/types';
import type { CaseRunApi } from '../game/useCaseRun';
import { AppBar } from '../ui/AppBar';
import { Avatar } from '../ui/Avatar';
import { t } from '../i18n';

interface Props {
  c: CaseFile;
  api: Pick<CaseRunApi, 'run' | 'chatEnded' | 'choose'> & Partial<Pick<CaseRunApi, 'say'>>;
  typingMs?: number;
  seenCount: number;
  onSeen(count: number): void;
  onOpenPhone?: () => void;
  onBack?: () => void;
  /** Label for the back button. Defaults to Back. */
  backLabel?: string;
}

export function WitnessChat({ c, api, typingMs = 600, seenCount, onSeen, onOpenPhone, onBack, backLabel }: Props) {
  const witness = c.people.find((p) => p.id === c.witness.personId)!;
  const nodes = api.run.chatLog.map((id) => c.chat.nodes.find((n) => n.id === id)).filter(Boolean) as ChatNode[];
  const [revealed, setRevealed] = useState(() => Math.min(seenCount, nodes.length));
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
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
  const textFor = (n: ChatNode) => (n.from === 'player' ? api.run.typed?.[n.id] ?? n.text : n.text);
  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !api.say) return;
    api.say(draft);
    setDraft('');
  };

  return (
    <div className="chat">
      <AppBar
        onBack={onBack}
        backLabel={backLabel}
        title={<span style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Avatar name={witness.name} src={witness.avatar} /><span>{witness.name}</span></span>}
      />
      <div className="chat-log" ref={logRef}>
        <div className="day-sep">{t('chat.today')}</div>
        {nodes.slice(0, revealed).map((n, i) => (
          <div key={`${n.id}-${i}`} className={`bubble ${n.from === 'player' ? 'me' : 'them'}`}>{textFor(n)}</div>
        ))}
        {typing && <div className="typing" aria-label={t('chat.typing', { name: witness.name })}><i /><i /><i /></div>}
      </div>
      {choices && (
        <div className="chat-replies">
          {choices.map((ch, i) => (
            <button key={ch.next + i} className="reply" onClick={() => api.choose(i)}>{ch.label}</button>
          ))}
          {api.say && (
            <form className="compose" onSubmit={send}>
              <input
                aria-label={t('chat.typeAria')}
                placeholder={t('chat.typePlaceholder')}
                value={draft}
                maxLength={280}
                onChange={(e) => setDraft(e.target.value)}
                enterKeyHint="send"
              />
              <button type="submit" aria-label={t('chat.send')} disabled={!draft.trim()}>↑</button>
            </form>
          )}
        </div>
      )}
      {allShown && api.chatEnded && onOpenPhone && (
        <div className="chat-replies">
          <button className="btn red block" onClick={onOpenPhone}>{t('chat.openPhone')}</button>
        </div>
      )}
    </div>
  );
}
