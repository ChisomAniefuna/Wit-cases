import { z } from 'zod';
import type { CaseFile, ItemId } from './types';

const unlock = z.object({ afterPuzzle: z.string().optional(), afterChatNode: z.string().optional() }).strict().optional();
const iso = z.string().min(10);

const schema = z.object({
  id: z.string().min(1),
  number: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
  title: z.string().min(1),
  hook: z.string().min(1),
  releaseDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  setting: z.object({ country: z.string(), locale: z.string(), currency: z.string().length(3) }),
  answerMode: z.enum(['options', 'tap']),
  witness: z.object({ personId: z.string(), role: z.enum(['guilty', 'protecting', 'hiding', 'honest']) }),
  victim: z.object({ name: z.string(), phoneOwnerLabel: z.string() }),
  people: z.array(z.object({ id: z.string(), name: z.string(), relation: z.string(), bio: z.string(), avatar: z.string(), favourite: z.boolean().optional(), unlock })),
  chat: z.object({
    start: z.string(),
    nodes: z.array(z.object({
      id: z.string(),
      from: z.enum(['witness', 'player']),
      text: z.string(),
      statementId: z.string().optional(),
      choices: z.array(z.object({ label: z.string(), next: z.string() })).optional(),
      freeChoice: z.number().int().optional(),
      next: z.string().optional(),
      end: z.boolean().optional(),
    })),
    afterCaught: z.array(z.object({ puzzleId: z.string(), nodeId: z.string() })),
  }),
  phone: z.object({
    threads: z.array(z.object({ id: z.string(), personId: z.string(), messages: z.array(z.object({ id: z.string(), from: z.string(), text: z.string(), at: iso, unlock })) })),
    photos: z.array(z.object({ id: z.string(), src: z.string(), caption: z.string(), at: iso, place: z.string(), unlock })),
    calls: z.array(z.object({ id: z.string(), personId: z.string(), direction: z.enum(['in', 'out', 'missed']), at: iso, durationSec: z.number().min(0), unlock })),
    bank: z.object({ bankName: z.string(), accountName: z.string(), balance: z.number(), txns: z.array(z.object({ id: z.string(), counterparty: z.string(), amount: z.number(), at: iso, note: z.string().optional(), unlock })) }),
    mail: z.array(z.object({ id: z.string(), from: z.string(), to: z.string(), subject: z.string(), body: z.string(), at: iso, folder: z.enum(['inbox', 'sent', 'archive']), unlock })),
    calendar: z.array(z.object({ id: z.string(), title: z.string(), start: iso, end: iso, place: z.string().optional(), unlock })),
    fitness: z.array(z.object({ id: z.string(), personId: z.string(), kind: z.string(), start: iso, durationMin: z.number().min(0), distanceKm: z.number().min(0).optional(), place: z.string(), note: z.string().optional(), unlock })).optional(),
    videos: z.array(z.object({ id: z.string(), title: z.string(), channel: z.string(), at: iso, watchedPct: z.number().min(0).max(100), unlock })).optional(),
    searches: z.array(z.object({ id: z.string(), query: z.string(), at: iso, unlock })).optional(),
    social: z.object({ handle: z.string(), posts: z.array(z.object({ id: z.string(), personId: z.string(), src: z.string().optional(), caption: z.string(), at: iso, place: z.string().optional(), likes: z.number().min(0), comments: z.array(z.object({ from: z.string(), text: z.string() })), unlock })) }).optional(),
    feed: z.object({ tag: z.string(), place: z.string(), total: z.number().min(0), posts: z.array(z.object({ name: z.string(), handle: z.string().startsWith('@'), at: iso, text: z.string(), likes: z.number().min(0), reposts: z.number().min(0), quote: z.object({ name: z.string(), handle: z.string().startsWith('@'), text: z.string() }).optional() })) }).optional(),
  }),
  puzzles: z.array(z.object({
    id: z.string(),
    prompt: z.string(),
    kind: z.enum(['question', 'lie']),
    options: z.array(z.object({ id: z.string(), text: z.string() })).optional(),
    answer: z.string(),
    acceptedProof: z.array(z.string()).min(1),
    unlock,
  })),
  reveal: z.object({ summary: z.string(), timeline: z.array(z.string()) }),
});

/** Every pickable evidence id in the case, in a list that keeps duplicates. */
function itemIdList(c: CaseFile): ItemId[] {
  const p = c.phone;
  return [
    ...c.people.map((x) => x.id),
    ...p.threads.flatMap((t) => [t.id, ...t.messages.map((m) => m.id)]),
    ...p.photos.map((x) => x.id),
    ...p.calls.map((x) => x.id),
    ...p.bank.txns.map((x) => x.id),
    ...p.mail.map((x) => x.id),
    ...p.calendar.map((x) => x.id),
    ...(p.fitness ?? []).map((x) => x.id),
    ...(p.videos ?? []).map((x) => x.id),
    ...(p.searches ?? []).map((x) => x.id),
    ...(p.social?.posts ?? []).map((x) => x.id),
  ];
}

export function allItemIds(c: CaseFile): Set<ItemId> {
  return new Set(itemIdList(c));
}

function findEmDashes(value: unknown, path: string, out: string[]): void {
  if (typeof value === 'string') {
    if (value.includes('—')) out.push(`Em dash found in ${path}`);
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => findEmDashes(v, `${path}[${i}]`, out));
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) findEmDashes(v, path ? `${path}.${k}` : k, out);
  }
}

export function validateCase(c: CaseFile): string[] {
  const parsed = schema.safeParse(c);
  if (!parsed.success) {
    return parsed.error.issues.map((i) => `Shape error at ${i.path.join('.') || '(root)'}: ${i.message}`);
  }

  const errors: string[] = [];
  const list = itemIdList(c);
  const ids = new Set<ItemId>();
  for (const id of list) {
    if (ids.has(id)) errors.push(`Duplicate item id "${id}"`);
    ids.add(id);
  }
  const personIds = new Set(c.people.map((p) => p.id));
  const nodeIds = new Set(c.chat.nodes.map((n) => n.id));
  const statementIds = new Set(c.chat.nodes.flatMap((n) => (n.statementId ? [n.statementId] : [])));
  const puzzleIds = new Set(c.puzzles.map((p) => p.id));

  if (c.puzzles.length !== 10) errors.push(`Case must have exactly 10 puzzles (found ${c.puzzles.length})`);
  if (puzzleIds.size !== c.puzzles.length) errors.push('Puzzle ids must be unique');
  if (!personIds.has(c.witness.personId)) errors.push(`Witness "${c.witness.personId}" is not in people`);

  // Chat graph
  if (!nodeIds.has(c.chat.start)) errors.push(`Chat start "${c.chat.start}" does not exist`);
  if (nodeIds.size !== c.chat.nodes.length) errors.push('Chat node ids must be unique');
  for (const n of c.chat.nodes) {
    const nexts = [...(n.choices ?? []).map((ch) => ch.next), ...(n.next ? [n.next] : [])];
    for (const nx of nexts) if (!nodeIds.has(nx)) errors.push(`Chat node "${n.id}": next "${nx}" does not exist`);
    if (n.freeChoice !== undefined && !n.choices?.[n.freeChoice]) errors.push(`Chat node "${n.id}": freeChoice ${n.freeChoice} is not one of its choices`);
    for (const ch of n.choices ?? []) {
      const target = c.chat.nodes.find((x) => x.id === ch.next);
      if (target && target.from !== 'player') errors.push(`Chat node "${n.id}": choice "${ch.label}" must lead to a player node`);
    }
  }
  for (const a of c.chat.afterCaught) {
    if (!puzzleIds.has(a.puzzleId)) errors.push(`afterCaught: puzzle "${a.puzzleId}" does not exist`);
    if (!nodeIds.has(a.nodeId)) errors.push(`afterCaught: node "${a.nodeId}" does not exist`);
  }

  // References from phone content
  for (const t of c.phone.threads) if (!personIds.has(t.personId)) errors.push(`Thread ${t.id}: person "${t.personId}" does not exist`);
  for (const k of c.phone.calls) if (!personIds.has(k.personId)) errors.push(`Call ${k.id}: person "${k.personId}" does not exist`);
  const owner = (id: string) => id === 'me' || personIds.has(id);
  for (const w of c.phone.fitness ?? []) if (!owner(w.personId)) errors.push(`Workout ${w.id}: person "${w.personId}" does not exist`);
  for (const x of c.phone.social?.posts ?? []) if (!owner(x.personId)) errors.push(`Post ${x.id}: person "${x.personId}" does not exist`);

  // Unlock references
  const checkUnlock = (owner: string, u?: { afterPuzzle?: string; afterChatNode?: string }) => {
    if (u?.afterPuzzle && !puzzleIds.has(u.afterPuzzle)) errors.push(`${owner}: unlock puzzle "${u.afterPuzzle}" does not exist`);
    if (u?.afterChatNode && !nodeIds.has(u.afterChatNode)) errors.push(`${owner}: unlock chat node "${u.afterChatNode}" does not exist`);
  };
  const p = c.phone;
  [...c.people, ...p.threads.flatMap((t) => t.messages), ...p.photos, ...p.calls, ...p.bank.txns, ...p.mail, ...p.calendar, ...(p.fitness ?? []), ...(p.videos ?? []), ...(p.searches ?? []), ...(p.social?.posts ?? []), ...c.puzzles]
    .forEach((x) => checkUnlock(`Item ${x.id}`, x.unlock));

  // Puzzles
  for (const pz of c.puzzles) {
    for (const proof of pz.acceptedProof) if (!ids.has(proof)) errors.push(`Puzzle ${pz.id}: proof item "${proof}" does not exist`);
    if (pz.kind === 'lie') {
      if (!statementIds.has(pz.answer)) errors.push(`Puzzle ${pz.id}: lie answer "${pz.answer}" is not a chat statement`);
    } else if (c.answerMode === 'options') {
      const n = pz.options?.length ?? 0;
      if (n < 3 || n > 4) errors.push(`Puzzle ${pz.id}: options mode needs 3 or 4 options`);
      if (!pz.options?.some((o) => o.id === pz.answer)) errors.push(`Puzzle ${pz.id}: answer "${pz.answer}" is not one of its options`);
    } else if (!ids.has(pz.answer)) {
      errors.push(`Puzzle ${pz.id}: tap answer "${pz.answer}" does not exist`);
    }
  }

  findEmDashes(c, '', errors);
  return errors;
}
