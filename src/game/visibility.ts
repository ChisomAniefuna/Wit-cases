import type { CaseFile, ItemId, Unlock } from '../cases/types';
import type { CaseRun } from './progress';

export function isUnlocked(u: Unlock | undefined, run: CaseRun): boolean {
  if (!u) return true;
  if (u.afterPuzzle) {
    const s = run.puzzles[u.afterPuzzle];
    if (!s || s.status === 'open') return false;
  }
  if (u.afterChatNode && !run.chatLog.includes(u.afterChatNode)) return false;
  return true;
}

export function visibleItemIds(c: CaseFile, run: CaseRun): Set<ItemId> {
  const out = new Set<ItemId>();
  const add = (x: { id: ItemId; unlock?: Unlock }) => { if (isUnlocked(x.unlock, run)) out.add(x.id); };
  const p = c.phone;
  c.people.forEach(add);
  for (const t of p.threads) {
    const visibleMsgs = t.messages.filter((m) => isUnlocked(m.unlock, run));
    visibleMsgs.forEach((m) => out.add(m.id));
    if (visibleMsgs.length) out.add(t.id);
  }
  p.photos.forEach(add);
  p.calls.forEach(add);
  p.bank.txns.forEach(add);
  p.mail.forEach(add);
  p.calendar.forEach(add);
  p.fitness?.forEach(add);
  p.videos?.forEach(add);
  p.searches?.forEach(add);
  p.social?.posts.forEach(add);
  return out;
}
