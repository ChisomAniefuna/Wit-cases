# Witness Phone Game Implementation Plan

## Getting started with Codex

1. Create an empty GitHub repo (for example `witness-phone`) and connect it to Codex.
2. Add Part 1 of this document to the repo as `docs/design.md` and Part 2 as `docs/plan.md`.
3. Add a file named `AGENTS.md` at the repo root containing:

```
This repo is Witness, a mobile-first web detective game. Read docs/design.md and docs/plan.md before any work.
Build the tasks in docs/plan.md in order, test-first, one task at a time. Run `npm test` before every commit.
Never use em dashes in player-facing text. Use only fictional people, banks and companies. Social and video apps on the phones use their real names (Google, Instagram, YouTube, X, Strava). No AI calls and no game server.
```

4. Ask Codex: "Do Task 1 from docs/plan.md." When its tests pass and you've glanced at the result, move to Task 2.
5. Tasks 14 (step 5) and 15 to 16 (review steps) need you personally.


> **For Codex:** work through the tasks in order, one task per session or pull request. Each task is test-first: write the failing test, see it fail, implement, see it pass, commit. Tick the checkboxes as you go. Do not start a task until the previous one's tests pass.

**Goal:** A mobile-first web game where the player, as detective, chats with a witness, searches a victim's phone and solves 10 scored puzzles per case, launching 23 December 2026 with two Christmas cases.

**Architecture:** A static React single-page app. Each case is one typed content file validated at test time. Game rules (scoring, unlocks, chat branching, progress) live in pure TypeScript modules with unit tests; React screens sit on top. No game server: progress is saved on the device, events go to PostHog, waitlist emails go to Firestore.

**Tech Stack:** React 19, TypeScript, Vite, React Router, Zod, Vitest, React Testing Library, posthog-js, Firebase (Hosting and Firestore), GitHub Actions.

**Spec:** `docs/design.md` (the design in Part 1 of this document).

## Global Constraints

- Launch 23 Dec 2026 with cases 1 and 2. Case 3 releases 30 Dec 2026. Cases 4 and 5 release in January 2027.
- Exactly 10 puzzles per case.
- Cases 1 and 2: `answerMode: 'options'` (3 or 4 options plus proof). Case 3 onward: `answerMode: 'tap'` (tap the item in the phone plus proof).
- Scoring: 100 points per puzzle. Correct with accepted proof = full; correct with other proof = half; wrong = 0 for that attempt. Attempt multipliers 1, 0.5, 0.25. After 3 wrong attempts the puzzle can be skipped for 0.
- Replays allowed; best score kept. Cases unlock in order and only on or after their release date (player's local date).
- No AI, no payments, no accounts, no game server.
- International settings; currency and date formats follow each case's `setting.locale` and `setting.currency`.
- Fictional people, banks, companies and email providers. Social and video apps on the phones use their real names (Google, Instagram, YouTube, X, Strava); the bank is always fictional.
- No em dashes in any player-facing text (enforced by the case validator).
- Witness chat choices change what is revealed, never the culprit.
- Mobile-first: designed for a 390px wide screen; on wider screens the phone is centred at max 430px wide.

## Review Focus

1. **Saved progress is missing, corrupted or from an older version:** the game should start fresh for that case and not crash. Test in Task 3.
2. **PostHog key or Firestore config missing (local dev, ad blockers):** the game must play normally with analytics silently off and the waitlist showing a polite retry message. Tests in Tasks 11 and 12.
3. **Player taps an answer or proof item that is still locked or hidden:** it must not be selectable. Test in Task 4.
4. **Player opens a case link before its release date or before finishing the previous case:** they see the locked case screen, not the case. Test in Task 3 and Task 6.
5. **Player leaves mid-case and comes back:** they resume at the same chat point with solved puzzles and scores intact. Test in Task 3.

---

### Task 1: Project scaffold, case types and validator

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`
- Create: `src/cases/types.ts`
- Create: `src/cases/validateCase.ts`
- Create: `tests/fixtures/fixtureCase.ts`
- Test: `tests/cases/validateCase.test.ts`

**Interfaces:**
- Produces (in `src/cases/types.ts`):

```ts
export type ItemId = string;          // unique within a case, e.g. "call-07"
export type Unlock = { afterPuzzle?: string; afterChatNode?: string };

export interface Person { id: ItemId; name: string; relation: string; bio: string; avatar: string; favourite?: boolean; unlock?: Unlock }
export interface Message { id: ItemId; from: string; text: string; at: string; unlock?: Unlock }   // at = ISO datetime
export interface Thread { id: ItemId; personId: string; messages: Message[] }
export interface Photo { id: ItemId; src: string; caption: string; at: string; place: string; unlock?: Unlock }
export interface Call { id: ItemId; personId: string; direction: 'in' | 'out' | 'missed'; at: string; durationSec: number; unlock?: Unlock }
export interface Txn { id: ItemId; counterparty: string; amount: number; at: string; note?: string; unlock?: Unlock } // negative = money out
export interface Mail { id: ItemId; from: string; to: string; subject: string; body: string; at: string; folder: 'inbox' | 'sent' | 'archive'; unlock?: Unlock }
export interface CalEvent { id: ItemId; title: string; start: string; end: string; place?: string; unlock?: Unlock }

export interface ChatNode {
  id: string;
  from: 'witness' | 'player';
  text: string;
  statementId?: string;              // marks a witness claim a lie puzzle can target
  choices?: { label: string; next: string }[];  // player reply buttons; absent = auto-continue via `next`
  next?: string;
  end?: boolean;                     // last node of the opening chat
}
export interface ChatScript { start: string; nodes: ChatNode[]; afterCaught: { puzzleId: string; nodeId: string }[] }

export interface Puzzle {
  id: string;
  prompt: string;
  kind: 'question' | 'lie';
  options?: { id: string; text: string }[];   // required when answerMode = 'options' and kind = 'question'
  answer: string;                              // option id, ItemId (tap mode) or statementId (lie)
  acceptedProof: ItemId[];                     // at least one
  unlock?: Unlock;
}

export interface CaseFile {
  id: string; number: 1 | 2 | 3 | 4 | 5; title: string; hook: string; releaseDate: string; // YYYY-MM-DD
  setting: { country: string; locale: string; currency: string };
  answerMode: 'options' | 'tap';
  witness: { personId: string; role: 'guilty' | 'protecting' | 'hiding' | 'honest' };
  victim: { name: string; phoneOwnerLabel: string };
  people: Person[];
  chat: ChatScript;
  phone: { threads: Thread[]; photos: Photo[]; calls: Call[]; bank: { bankName: string; accountName: string; balance: number; txns: Txn[] }; mail: Mail[]; calendar: CalEvent[] };
  puzzles: Puzzle[];
  reveal: { summary: string; timeline: string[] };
}
```

- Produces (in `src/cases/validateCase.ts`): `validateCase(c: CaseFile): string[]` returning a list of human-readable errors (empty = valid), and `allItemIds(c: CaseFile): Set<ItemId>`.

- [ ] **Step 1: Scaffold** with `npm create vite@latest . -- --template react-ts`, add `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`, `zod`, `react-router-dom`. Add `"test": "vitest run"` to `package.json`. Set Vitest `environment: 'jsdom'`.

- [ ] **Step 2: Write `tests/fixtures/fixtureCase.ts`**: a small valid case (`answerMode: 'options'`, 4 people, 1 thread, 2 photos, 3 calls, 3 txns, 2 mails, 2 events, a 6-node chat with one `statementId: 'st-alibi'`, 10 puzzles including one `kind: 'lie'` with `answer: 'st-alibi'`, one call locked with `unlock: { afterPuzzle: 'p1' }`). Every later task's tests use this fixture.

- [ ] **Step 3: Write the failing tests** in `tests/cases/validateCase.test.ts`:

```ts
it('accepts the fixture', () => expect(validateCase(fixtureCase)).toEqual([]));
it('requires exactly 10 puzzles', () => expect(validateCase({ ...fixtureCase, puzzles: fixtureCase.puzzles.slice(0, 9) })).toContain('Case must have exactly 10 puzzles (found 9)'));
it('rejects proof pointing at a missing item', () => { /* set puzzles[0].acceptedProof = ['nope'] */ expect(errors).toContain('Puzzle p1: proof item "nope" does not exist'); });
it('rejects a lie puzzle whose answer is not a chat statementId', ...);            // 'Puzzle pX: lie answer "..." is not a chat statement'
it('requires 3 or 4 options for question puzzles in options mode', ...);           // 'Puzzle pX: options mode needs 3 or 4 options'
it('requires the answer to be an existing item in tap mode', ...);                // 'Puzzle pX: tap answer "..." does not exist'
it('requires the options answer to be one of the option ids', ...);
it('rejects duplicate item ids', ...);                                             // 'Duplicate item id "..."'
it('rejects chat choices pointing at missing nodes', ...);                         // 'Chat node "...": next "..." does not exist'
it('rejects em dashes in any text', ...);                                          // 'Em dash found in ...'
it('rejects witness.personId not in people', ...);
```

- [ ] **Step 4: Run** `npm test -- validateCase` and confirm the tests fail because `validateCase` does not exist.

- [ ] **Step 5: Implement `validateCase`**: a Zod schema for shape, then cross-reference checks producing the exact error strings above. Walk every string field recursively for the em dash check (`\u2014`).

- [ ] **Step 6: Run** `npm test -- validateCase`. Expected: all pass.

- [ ] **Step 7: Commit** `git commit -m "scaffold app, case types and validator"`

---

### Task 2: Scoring rules

**Files:**
- Create: `src/game/scoring.ts`
- Test: `tests/game/scoring.test.ts`

**Interfaces:**
- Consumes: `Puzzle` from Task 1.
- Produces:

```ts
export type AttemptResult = 'full' | 'half' | 'wrong';
export interface PuzzleState { attempts: number; points: number; status: 'open' | 'solved' | 'skipped' }
export function judge(p: Puzzle, answer: string, proof: ItemId): AttemptResult;
export function applyAttempt(s: PuzzleState, r: AttemptResult): PuzzleState;
export function canSkip(s: PuzzleState): boolean;          // true after 3 wrong attempts
export function skip(s: PuzzleState): PuzzleState;
export function caseScore(states: Record<string, PuzzleState>): number;
export const MAX_CASE_SCORE = 1000;
```

- [ ] **Step 1: Write the failing tests**:

```ts
const fresh = { attempts: 0, points: 0, status: 'open' } as const;
it('full on first try = 100', () => expect(applyAttempt(fresh, 'full').points).toBe(100));
it('half on first try = 50', () => expect(applyAttempt(fresh, 'half').points).toBe(50));
it('full on second try = 50', () => expect(applyAttempt(applyAttempt(fresh, 'wrong'), 'full').points).toBe(50));
it('half on third try = 12.5 rounded to 13', ...);   // Math.round
it('wrong keeps puzzle open and adds an attempt', () => expect(applyAttempt(fresh, 'wrong')).toEqual({ attempts: 1, points: 0, status: 'open' }));
it('cannot skip before 3 wrong attempts', ...);
it('skip after 3 wrong = 0 points, status skipped', ...);
it('judge: right answer + accepted proof = full; right answer + other proof = half; wrong answer = wrong', ...);
it('applying an attempt to a solved puzzle changes nothing', ...);
it('caseScore sums points', ...);
```

- [ ] **Step 2: Run** `npm test -- scoring`; expect FAIL.
- [ ] **Step 3: Implement** in `src/game/scoring.ts`. Multiplier by attempt number: `[1, 0.5, 0.25]`, 4th and later attempts use 0.25.
- [ ] **Step 4: Run** `npm test -- scoring`; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "add scoring rules"`

---

### Task 3: Saved progress and case unlocking

**Files:**
- Create: `src/game/progress.ts`
- Test: `tests/game/progress.test.ts`

**Interfaces:**
- Consumes: `PuzzleState` (Task 2), `CaseFile` (Task 1).
- Produces:

```ts
export interface CaseRun { chatNodeId: string; chatLog: string[]; puzzles: Record<string, PuzzleState>; caughtLies: string[]; finished: boolean }
export interface Progress { version: 1; cases: Record<string, { bestScore: number; finishedOnce: boolean; run: CaseRun | null }> }
export const STORAGE_KEY = 'witness.progress.v1';
export function loadProgress(storage?: Storage): Progress;     // corrupted/missing/wrong version -> empty Progress
export function saveProgress(p: Progress, storage?: Storage): void;
export function startRun(p: Progress, c: CaseFile): Progress;   // fresh run, keeps bestScore
export function finishRun(p: Progress, caseId: string, score: number): Progress; // bestScore = max
export type LockReason = 'not-released' | 'previous-unfinished' | null;
export function lockReason(c: CaseFile, all: CaseFile[], p: Progress, today: string): LockReason; // today = local YYYY-MM-DD
```

- [ ] **Step 1: Write the failing tests**:

```ts
it('returns empty progress when storage has garbage', () => { storage.setItem(STORAGE_KEY, '{oops'); expect(loadProgress(storage)).toEqual({ version: 1, cases: {} }); });
it('returns empty progress for an unknown version', ...);
it('round-trips a mid-case run (resume)', ...);  // save run with chatNodeId 'n4' and p1 solved, load, deep-equal
it('finishRun keeps the higher best score', ...); // 700 then 500 -> 700
it('case 1 released and first is unlocked', () => expect(lockReason(case1, all, empty, '2026-12-23')).toBeNull());
it('case 1 before release is locked', () => expect(lockReason(case1, all, empty, '2026-12-22')).toBe('not-released'));
it('case 2 locked until case 1 finishedOnce', ...);
it('case 3 on 2026-12-30 with case 2 finished is unlocked', ...);
```

- [ ] **Step 2: Run** `npm test -- progress`; expect FAIL.
- [ ] **Step 3: Implement** `src/game/progress.ts`; `storage` defaults to `window.localStorage`, all reads in try/catch.
- [ ] **Step 4: Run** `npm test -- progress`; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "add saved progress and unlock rules"`

---

### Task 4: Chat branching and evidence locks

**Files:**
- Create: `src/game/chat.ts`, `src/game/visibility.ts`
- Test: `tests/game/chat.test.ts`, `tests/game/visibility.test.ts`

**Interfaces:**
- Consumes: `ChatScript`, `ChatNode`, `Unlock`, `CaseFile` (Task 1); `CaseRun` (Task 3).
- Produces:

```ts
// chat.ts
export function advance(script: ChatScript, fromNodeId: string, choiceIndex?: number): { log: ChatNode[]; stopAt: ChatNode };
// follows auto `next` links until a node with choices or `end`; returns nodes passed through
export function followUpFor(script: ChatScript, puzzleId: string): string | null;  // afterCaught node id
export function statementsInLog(script: ChatScript, log: string[]): { statementId: string; text: string }[];

// visibility.ts
export function isUnlocked(u: Unlock | undefined, run: CaseRun): boolean;
export function visibleItemIds(c: CaseFile, run: CaseRun): Set<ItemId>;
```

- [ ] **Step 1: Write the failing tests**:

```ts
it('advance from start stops at first node with choices', ...);
it('choosing option 1 follows its next', ...);
it('advance from an end node returns it with empty log', ...);
it('followUpFor returns afterCaught node or null', ...);
it('statementsInLog lists only statements the player has seen', ...);
it('item with afterPuzzle is hidden until that puzzle is solved or skipped', ...);
it('item with afterChatNode is hidden until that node is in chatLog', ...);
it('visibleItemIds excludes locked items (so they cannot be picked as answer or proof)', ...);
```

- [ ] **Step 2: Run** `npm test -- chat visibility`; expect FAIL.
- [ ] **Step 3: Implement** both modules.
- [ ] **Step 4: Run**; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "add chat branching and evidence locks"`

---

### Task 5: Case registry and formatting helpers

**Files:**
- Create: `src/cases/index.ts`, `src/lib/format.ts`
- Test: `tests/cases/registry.test.ts`, `tests/lib/format.test.ts`

**Interfaces:**
- Produces: `export const CASES: CaseFile[]` (sorted by `number`), `getCase(id: string): CaseFile | undefined`; `formatMoney(amount: number, c: CaseFile): string` and `formatDateTime(iso: string, c: CaseFile): string` using `Intl` with `c.setting.locale` and `c.setting.currency`; `todayLocal(): string`.

- [ ] **Step 1: Write the failing tests**: every case in `CASES` passes `validateCase` with `[]`; case numbers are unique; `formatMoney(-250, gbCase)` equals `'-£250.00'`; `formatDateTime('2026-12-24T23:14:00', gbCase)` contains `'24 Dec'` and `'23:14'`.
- [ ] **Step 2: Run**; expect FAIL.
- [ ] **Step 3: Implement.** Until Task 15 lands, `CASES` contains the fixture only when `import.meta.env.MODE === 'test'`, else an empty array.
- [ ] **Step 4: Run**; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "add case registry and formatting"`

---

### Task 6: Phone shell and case select

**Files:**
- Create: `src/ui/PhoneFrame.tsx`, `src/screens/CaseSelect.tsx`, `src/screens/LockedCase.tsx`, `src/App.tsx` (routes), `src/ui/theme.css`
- Test: `tests/screens/CaseSelect.test.tsx`

**Interfaces:**
- Consumes: `CASES`, `lockReason`, `loadProgress`, `todayLocal`.
- Produces routes: `/` (case select), `/case/:id` (case), `/case/:id/result`. `PhoneFrame` renders a status bar (time, battery) and children, max width 430px, centred.

- [ ] **Step 1: Write the failing tests**: a released, unlocked case shows title, hook and best score; a case with `not-released` shows "Coming 30 Dec" (formatted from `releaseDate`); a case with `previous-unfinished` shows "Finish case N first"; visiting `/case/case-3` while locked renders `LockedCase` instead of the case.
- [ ] **Step 2: Run**; expect FAIL.
- [ ] **Step 3: Implement.** Noir visual tone: near-black background (#0d0d0f), off-white text (#ece7df), one accent colour (blood red #b3261e) used only for alerts and the Pro badge; serif headings (Playfair Display), sans-serif body (Inter); app icons as simple line glyphs. The phone should look like a real, slightly worn smartphone, not a website.
- [ ] **Step 4: Run**; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "add phone frame and case select"`

---

### Task 7: Case state hook

**Files:**
- Create: `src/game/useCaseRun.ts`
- Test: `tests/game/useCaseRun.test.tsx`

**Interfaces:**
- Consumes: Tasks 2, 3, 4.
- Produces:

```ts
export function useCaseRun(c: CaseFile): {
  run: CaseRun; visible: Set<ItemId>; score: number;
  choose(choiceIndex: number): void;
  answer(puzzleId: string, answer: string, proof: ItemId): AttemptResult;
  skipPuzzle(puzzleId: string): void;
  finish(): void;                        // marks finished, calls finishRun
};
```
Saves progress after every change. On `answer` returning `full` or `half` for a `kind: 'lie'` puzzle, adds to `caughtLies` and appends `followUpFor` node to the chat.

- [ ] **Step 1: Write the failing tests**: answering correctly updates score and persists; catching a lie appends the follow-up witness node; reloading the hook resumes the same run; answers or proof outside `visible` return `'wrong'` without consuming an attempt (Review Focus 3).
- [ ] **Step 2: Run**; expect FAIL. **Step 3: Implement.** **Step 4: Run**; expect PASS.
- [ ] **Step 5: Commit** `git commit -m "add case run state"`

---

### Task 8: Witness chat app

**Files:**
- Create: `src/apps/WitnessChat.tsx`
- Test: `tests/apps/WitnessChat.test.tsx`

**Interfaces:**
- Consumes: `useCaseRun`. Props: `{ c: CaseFile; run; choose }`.

- [ ] **Step 1: Write the failing tests**: opening chat shows witness messages up to the first choices; tapping a reply shows it as a player bubble and continues; when `end` is reached a "Open the phone" button appears; follow-up messages after a caught lie appear with an unread badge on the app icon.
- [ ] **Step 2–4:** fail, implement (WhatsApp/iMessage-style bubbles, typing indicator 600ms before each witness message), pass.
- [ ] **Step 5: Commit** `git commit -m "add witness chat app"`

---

### Task 9: Evidence apps

**Files:**
- Create: `src/apps/Home.tsx`, `src/apps/Messages.tsx`, `src/apps/Photos.tsx`, `src/apps/PhoneApp.tsx` (Recents and Favourites tabs), `src/apps/Bank.tsx`, `src/apps/Mail.tsx`, `src/apps/Calendar.tsx`, `src/apps/InnerCircle.tsx`, `src/apps/EvidenceItem.tsx`
- Test: `tests/apps/apps.test.tsx`

**Interfaces:**
- Produces: `EvidenceItem` wrapper `{ id: ItemId; picking: boolean; onPick(id: ItemId): void; children }`. When `picking` is true, items are highlighted and tappable; locked items are never rendered.
- Consumes: `visible`, `formatMoney`, `formatDateTime`.

- [ ] **Step 1: Write the failing tests** (one per app, using the fixture): each app lists only visible items newest first; Bank shows balance and signed amounts in the case currency; Phone Favourites lists people with `favourite: true`; InnerCircle groups people by `relation`; in picking mode tapping an item calls `onPick` with its id.
- [ ] **Step 2–4:** fail, implement, pass.
- [ ] **Step 5: Commit** `git commit -m "add evidence apps"`

---

### Task 10: Case notes and answering

**Files:**
- Create: `src/apps/CaseNotes.tsx`, `src/ui/AnswerSheet.tsx`
- Test: `tests/apps/CaseNotes.test.tsx`

**Interfaces:**
- Consumes: `useCaseRun`, `EvidenceItem` picking mode, `statementsInLog`.

Flow: Case notes lists 10 puzzles with status and points, plus live total out of 1000. Tapping an open puzzle opens `AnswerSheet`:
- `options` mode question: pick an option, then "Attach proof" switches the phone into picking mode; tap an item; Submit.
- `tap` mode question: "Choose answer" enters picking mode; then "Attach proof"; Submit.
- `lie` puzzle (both modes): pick a statement from `statementsInLog`, then attach proof.
- After `wrong`: "Not quite. Try again" with the next attempt's maximum points shown. After 3 wrong: "Skip for 0" button appears.

- [ ] **Step 1: Write the failing tests**: options flow awards 100 for answer + accepted proof; tap flow awards 50 for answer + other proof; wrong then right shows 50; skip appears only after 3 wrong; locked puzzles (with `unlock`) show as "Locked" and cannot be opened; when all 10 are solved or skipped, "Close the case" navigates to `/case/:id/result`.
- [ ] **Step 2–4:** fail, implement, pass.
- [ ] **Step 5: Commit** `git commit -m "add case notes and answering"`

---

### Task 11: Analytics

**Files:**
- Create: `src/lib/analytics.ts`
- Modify: `src/main.tsx` (init), Tasks 6 to 10 screens (calls)
- Test: `tests/lib/analytics.test.ts`

**Interfaces:**
- Produces:

```ts
export type EventName = 'case_opened' | 'chat_finished' | 'puzzle_answered' | 'lie_caught' | 'case_finished' | 'pro_feature_tapped' | 'waitlist_joined' | 'result_shared';
export function initAnalytics(key = import.meta.env.VITE_POSTHOG_KEY, host = import.meta.env.VITE_POSTHOG_HOST): void;
export function track(name: EventName, props?: Record<string, string | number | boolean>): void;
```
Properties: `case_id` on all case events; `puzzle_answered` adds `puzzle_id`, `result`, `attempt`; `case_finished` adds `score`; `pro_feature_tapped` adds `feature: 'live_witness' | 'room_scan'`. PostHog captures UTM parameters automatically; no email or free text is ever sent.

- [ ] **Step 1: Write the failing tests**: with no key, `track` is a no-op and does not throw (Review Focus 2); with a key, `track` calls `posthog.capture` with name and props (mock `posthog-js`); `puzzle_answered` is fired once per submit from `AnswerSheet`.
- [ ] **Step 2–4:** fail, implement, pass.
- [ ] **Step 5: Commit** `git commit -m "add analytics"`

---

### Task 12: Pro teaser and waitlist

**Files:**
- Create: `src/ui/ProTeaser.tsx`, `src/lib/waitlist.ts`, `firestore.rules`
- Test: `tests/ui/ProTeaser.test.tsx`, `tests/lib/waitlist.test.ts`

**Interfaces:**
- Produces: `joinWaitlist(email: string, feature: 'live_witness' | 'room_scan'): Promise<'ok' | 'invalid' | 'error'>` writing `{ email, feature, createdAt: serverTimestamp(), source }` to Firestore collection `waitlist` (`source` = `utm_source` from the landing URL or `'direct'`).
- `firestore.rules`: `waitlist` allows `create` only when fields are exactly those four and `email` is a string under 254 chars; no `read`, `update` or `delete`.

Copy: badge "Pro"; sheet title "Coming to Witness Pro"; body "Talk to the witness live, or turn your own room into the crime scene. Join the waitlist and be first in."; button "Join the waitlist"; success "You're on the list."; error "That didn't go through. Try again in a moment."

- [ ] **Step 1: Write the failing tests**: tapping "Talk to the witness live" opens the sheet and fires `pro_feature_tapped`; invalid email shows "Enter a valid email" without calling Firestore; Firestore failure or missing config returns `'error'` and shows the error copy (Review Focus 2); success fires `waitlist_joined`.
- [ ] **Step 2–4:** fail, implement, pass.
- [ ] **Step 5: Commit** `git commit -m "add pro teaser and waitlist"`

---

### Task 13: Result screen and sharing

**Files:**
- Create: `src/screens/Result.tsx`, `src/lib/share.ts`
- Test: `tests/screens/Result.test.tsx`

**Interfaces:**
- Produces: `shareText(c: CaseFile, score: number, url: string): string` returning exactly `I closed Case ${c.number}: ${c.title} on Witness with ${score}/1000. Can you beat it? ${url}` where `url` ends with `?utm_source=share`; `shareResult(...)` uses `navigator.share` when available, else copies to clipboard and shows "Copied".

Result screen shows score out of 1000, best score, `reveal.summary`, `reveal.timeline`, and missed clues (accepted proof items of puzzles not scored full), then "Next case" or the next release date, and "Play again".

- [ ] **Step 1: Write the failing tests**: `shareText` exact string; result contains no spoilers in share text; missed clues list matches puzzles below full; `case_finished` fires once.
- [ ] **Step 2–4:** fail, implement, pass.
- [ ] **Step 5: Commit** `git commit -m "add result screen and sharing"`

---

### Task 14: Link previews and deploy

**Files:**
- Modify: `index.html` (Open Graph and Twitter card tags: title "Witness", description "A phone. A witness. A death that wasn't an accident. Can you solve it?", `og:image` `/og/witness.png`)
- Create: `scripts/case-pages.ts` (after build, writes `dist/case/<id>/index.html` copies of `dist/index.html` with that case's title, hook and `/og/<id>.png`)
- Create: `firebase.json` (SPA rewrite to `/index.html` except `/case/*/index.html` files), `.firebaserc`, `.github/workflows/deploy.yml` (on push to `main`: `npm ci`, `npm test`, `npm run build`, deploy with `FirebaseExtended/action-hosting-deploy`)
- Test: `tests/scripts/case-pages.test.ts`

- [ ] **Step 1: Write the failing test**: running the script over a fake `dist` creates one page per case containing `<meta property="og:title" content="Case 1: ...">`.
- [ ] **Step 2–4:** fail, implement, pass.
- [ ] **Step 5 (Victoria):** create the Firebase project, enable Hosting and Firestore, create the PostHog project, and add `FIREBASE_SERVICE_ACCOUNT`, `VITE_POSTHOG_KEY`, `VITE_POSTHOG_HOST` and the Firebase web config as GitHub secrets.
- [ ] **Step 6:** push to `main`; confirm the workflow passes and the live URL loads the case select on a phone.
- [ ] **Step 7: Commit** `git commit -m "add link previews and deploy pipeline"`

---

### Task 15: Case 1 content (Christmas: the will)

**Files:**
- Create: `src/cases/case-1.ts`, `public/cases/case-1/*` (avatars and 10 to 15 photos)
- Modify: `src/cases/index.ts` (register)

Content brief: England, Christmas at the father's family home; the father is killed over his will; `answerMode: 'options'`; witness role chosen from the planned mix (2 guilty, 1 protecting, 1 hiding, 1 honest across cases 1 to 5) and recorded in the case file; 10 puzzles including at least 2 `lie` puzzles; currency GBP, locale `en-GB`; release `2026-12-23`.

Images: stylised illustrations of fictional people, consistent per character. Until Victoria approves final art, ship neutral silhouette placeholders so the case is playable.

- [ ] **Step 1:** Draft the case file. Run `npm test`; the registry test from Task 5 must pass `validateCase` with `[]`.
- [ ] **Step 2:** Play the case end to end on a phone-sized screen; record every puzzle has exactly one defensible answer.
- [ ] **Step 3 (Victoria):** review and edit by **19 Dec 2026**.
- [ ] **Step 4: Commit** `git commit -m "add case 1"`

### Task 16: Case 2 content (Christmas, second story)

Same files and steps as Task 15 for `case-2`, with its own country and witness role, `answerMode: 'options'`, release `2026-12-23`. Victoria reviews by **21 Dec 2026**.

### Later waves (separate short plans when due)

Case 3 (New Year, `tap`, release `2026-12-30`), case 4 (work) and case 5 (money), each following Task 15's steps.
