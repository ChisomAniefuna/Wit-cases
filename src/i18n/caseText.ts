import type { CaseFile } from '../cases/types';
import { localeOf, type Lang } from './index';

/** A case's translatable text, keyed by where it lives. Names, ids, brands and numbers stay as written. */
export type CaseText = Record<string, string>;

/** Every translatable string in a case, in English, keyed the same way a translation file is. */
export function caseStrings(c: CaseFile): CaseText {
  const out: CaseText = {};
  const put = (k: string, v: string | undefined) => { if (v) out[k] = v; };
  put('title', c.title);
  put('hook', c.hook);
  put('country', c.setting.country);
  put('phoneOwnerLabel', c.victim.phoneOwnerLabel);
  put('bank.account', c.phone.bank.accountName);
  for (const p of c.people) { put(`person.${p.id}.relation`, p.relation); put(`person.${p.id}.bio`, p.bio); }
  for (const n of c.chat.nodes) {
    put(`chat.${n.id}`, n.text);
    n.choices?.forEach((ch, i) => put(`choice.${n.id}.${i}`, ch.label));
  }
  for (const th of c.phone.threads) for (const m of th.messages) put(`msg.${m.id}`, m.text);
  for (const ph of c.phone.photos) { put(`photo.${ph.id}.caption`, ph.caption); put(`photo.${ph.id}.place`, ph.place); }
  for (const tx of c.phone.bank.txns) put(`txn.${tx.id}.note`, tx.note);
  for (const m of c.phone.mail) { put(`mail.${m.id}.subject`, m.subject); put(`mail.${m.id}.body`, m.body); }
  for (const e of c.phone.calendar) { put(`cal.${e.id}.title`, e.title); put(`cal.${e.id}.place`, e.place); }
  for (const w of c.phone.fitness ?? []) { put(`fit.${w.id}.kind`, w.kind); put(`fit.${w.id}.place`, w.place); put(`fit.${w.id}.note`, w.note); }
  for (const v of c.phone.videos ?? []) put(`vid.${v.id}.title`, v.title);
  for (const s of c.phone.searches ?? []) put(`search.${s.id}.query`, s.query);
  for (const x of c.phone.social?.posts ?? []) {
    put(`post.${x.id}.caption`, x.caption);
    put(`post.${x.id}.place`, x.place);
    x.comments.forEach((cm, i) => put(`post.${x.id}.comment.${i}`, cm.text));
  }
  for (const pz of c.puzzles) {
    put(`puzzle.${pz.id}.prompt`, pz.prompt);
    pz.options?.forEach((o) => put(`puzzle.${pz.id}.option.${o.id}`, o.text));
  }
  put('reveal.summary', c.reveal.summary);
  c.reveal.timeline.forEach((line, i) => put(`reveal.timeline.${i}`, line));
  return out;
}

/** The case with its text swapped for a translation. Missing keys keep the English. */
export function localizeCase(c: CaseFile, text: CaseText | undefined, lang: Lang): CaseFile {
  if (!text || lang === 'en') return c;
  const tr = (k: string, v: string): string => text[k] ?? v;
  const opt = (k: string, v: string | undefined) => (v === undefined ? v : tr(k, v));
  return {
    ...c,
    title: tr('title', c.title),
    hook: tr('hook', c.hook),
    setting: { ...c.setting, country: tr('country', c.setting.country), locale: localeOf(lang) },
    victim: { ...c.victim, phoneOwnerLabel: tr('phoneOwnerLabel', c.victim.phoneOwnerLabel) },
    people: c.people.map((p) => ({ ...p, relation: tr(`person.${p.id}.relation`, p.relation), bio: tr(`person.${p.id}.bio`, p.bio) })),
    chat: {
      ...c.chat,
      nodes: c.chat.nodes.map((n) => ({
        ...n,
        text: tr(`chat.${n.id}`, n.text),
        ...(n.choices ? { choices: n.choices.map((ch, i) => ({ ...ch, label: tr(`choice.${n.id}.${i}`, ch.label) })) } : {}),
      })),
    },
    phone: {
      ...c.phone,
      threads: c.phone.threads.map((th) => ({ ...th, messages: th.messages.map((m) => ({ ...m, text: tr(`msg.${m.id}`, m.text) })) })),
      photos: c.phone.photos.map((ph) => ({ ...ph, caption: tr(`photo.${ph.id}.caption`, ph.caption), place: tr(`photo.${ph.id}.place`, ph.place) })),
      bank: { ...c.phone.bank, accountName: tr('bank.account', c.phone.bank.accountName), txns: c.phone.bank.txns.map((tx) => ({ ...tx, note: opt(`txn.${tx.id}.note`, tx.note) })) },
      mail: c.phone.mail.map((m) => ({ ...m, subject: tr(`mail.${m.id}.subject`, m.subject), body: tr(`mail.${m.id}.body`, m.body) })),
      calendar: c.phone.calendar.map((e) => ({ ...e, title: tr(`cal.${e.id}.title`, e.title), place: opt(`cal.${e.id}.place`, e.place) })),
      ...(c.phone.fitness ? { fitness: c.phone.fitness.map((w) => ({ ...w, kind: tr(`fit.${w.id}.kind`, w.kind), place: tr(`fit.${w.id}.place`, w.place), note: opt(`fit.${w.id}.note`, w.note) })) } : {}),
      ...(c.phone.searches ? { searches: c.phone.searches.map((s) => ({ ...s, query: tr(`search.${s.id}.query`, s.query) })) } : {}),
      ...(c.phone.videos ? { videos: c.phone.videos.map((v) => ({ ...v, title: tr(`vid.${v.id}.title`, v.title) })) } : {}),
      ...(c.phone.social ? { social: { ...c.phone.social, posts: c.phone.social.posts.map((x) => ({
        ...x,
        caption: tr(`post.${x.id}.caption`, x.caption),
        place: opt(`post.${x.id}.place`, x.place),
        comments: x.comments.map((cm, i) => ({ ...cm, text: tr(`post.${x.id}.comment.${i}`, cm.text) })),
      })) } } : {}),
    },
    puzzles: c.puzzles.map((pz) => ({
      ...pz,
      prompt: tr(`puzzle.${pz.id}.prompt`, pz.prompt),
      ...(pz.options ? { options: pz.options.map((o) => ({ ...o, text: tr(`puzzle.${pz.id}.option.${o.id}`, o.text) })) } : {}),
    })),
    reveal: {
      summary: tr('reveal.summary', c.reveal.summary),
      timeline: c.reveal.timeline.map((line, i) => tr(`reveal.timeline.${i}`, line)),
    },
  };
}

const files = import.meta.glob<{ default: CaseText }>('../cases/i18n/*.json');

/** Loads every case's translation for one language, keyed by case id. */
export async function loadCaseTexts(lang: Lang): Promise<Record<string, CaseText>> {
  if (lang === 'en') return {};
  const out: Record<string, CaseText> = {};
  await Promise.all(Object.entries(files).map(async ([path, load]) => {
    const m = /\/([^/]+)\.(\w+)\.json$/.exec(path);
    if (m && m[2] === lang) out[m[1]] = (await load()).default;
  }));
  return out;
}
