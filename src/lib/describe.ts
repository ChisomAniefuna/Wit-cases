import type { CaseFile, ItemId } from '../cases/types';
import { formatDateTime, formatMoney } from './format';

const DIR = { in: 'incoming', out: 'outgoing', missed: 'missed' } as const;

/** A short human description of any piece of evidence, for attached proof and missed clues. */
export function describeItem(c: CaseFile, id: ItemId): string {
  const name = (pid: string) => (pid === 'me' ? c.victim.name : c.people.find((p) => p.id === pid)?.name ?? 'Unknown');
  const p = c.phone;
  const person = c.people.find((x) => x.id === id);
  if (person) return `Contact: ${person.name} (${person.relation})`;
  for (const t of p.threads) {
    if (t.id === id) return `Messages with ${name(t.personId)}`;
    const m = t.messages.find((x) => x.id === id);
    if (m) return `Message from ${name(m.from)}, ${formatDateTime(m.at, c)}: "${m.text}"`;
  }
  const photo = p.photos.find((x) => x.id === id);
  if (photo) return `Photo: ${photo.caption}, ${formatDateTime(photo.at, c)}, ${photo.place}`;
  const call = p.calls.find((x) => x.id === id);
  if (call) return `Call: ${name(call.personId)}, ${DIR[call.direction]}, ${formatDateTime(call.at, c)}`;
  const txn = p.bank.txns.find((x) => x.id === id);
  if (txn) return `Payment: ${txn.counterparty}, ${formatMoney(txn.amount, c)}, ${formatDateTime(txn.at, c)}`;
  const mail = p.mail.find((x) => x.id === id);
  if (mail) return `Email: "${mail.subject}", ${formatDateTime(mail.at, c)}`;
  const ev = p.calendar.find((x) => x.id === id);
  if (ev) return `Calendar: ${ev.title}, ${formatDateTime(ev.start, c)}`;
  return id;
}
