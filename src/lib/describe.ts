import type { CaseFile, ItemId } from '../cases/types';
import { formatDateTime, formatMoney } from './format';
import { t } from '../i18n';

const DIR = { in: 'desc.callIn', out: 'desc.callOut', missed: 'desc.callMissed' } as const;

/** A short human description of any piece of evidence, for attached proof and missed clues. */
export function describeItem(c: CaseFile, id: ItemId): string {
  const name = (pid: string) => (pid === 'me' ? c.victim.name : c.people.find((p) => p.id === pid)?.name ?? t('unknown'));
  const p = c.phone;
  const person = c.people.find((x) => x.id === id);
  if (person) return t('desc.contact', { name: person.name, relation: person.relation });
  for (const th of p.threads) {
    if (th.id === id) return t('desc.thread', { name: name(th.personId) });
    const m = th.messages.find((x) => x.id === id);
    if (m) return t('desc.message', { name: name(m.from), when: formatDateTime(m.at, c), text: m.text });
  }
  const photo = p.photos.find((x) => x.id === id);
  if (photo) return t('desc.photo', { caption: photo.caption, when: formatDateTime(photo.at, c), place: photo.place });
  const call = p.calls.find((x) => x.id === id);
  if (call) return t('desc.call', { name: name(call.personId), dir: t(DIR[call.direction]), when: formatDateTime(call.at, c) });
  const txn = p.bank.txns.find((x) => x.id === id);
  if (txn) return t('desc.payment', { who: txn.counterparty, amount: formatMoney(txn.amount, c), when: formatDateTime(txn.at, c) });
  const mail = p.mail.find((x) => x.id === id);
  if (mail) return t('desc.email', { subject: mail.subject, when: formatDateTime(mail.at, c) });
  const ev = p.calendar.find((x) => x.id === id);
  if (ev) return t('desc.calendar', { title: ev.title, when: formatDateTime(ev.start, c) });
  const w = p.fitness?.find((x) => x.id === id);
  if (w) return t('desc.workout', { name: name(w.personId), kind: w.kind, when: formatDateTime(w.start, c), place: w.place });
  const srch = p.searches?.find((x) => x.id === id);
  if (srch) return t('desc.search', { text: srch.query, when: formatDateTime(srch.at, c) });
  const v = p.videos?.find((x) => x.id === id);
  if (v) return t('desc.video', { title: v.title, when: formatDateTime(v.at, c) });
  const post = p.social?.posts.find((x) => x.id === id);
  if (post) return t('desc.post', { name: name(post.personId), when: formatDateTime(post.at, c), text: post.caption });
  return id;
}
