export type ItemId = string; // unique within a case, e.g. "call-07"
export type Unlock = { afterPuzzle?: string; afterChatNode?: string };

export interface Person { id: ItemId; name: string; relation: string; bio: string; avatar: string; favourite?: boolean; unlock?: Unlock }
export interface Message { id: ItemId; from: string; text: string; at: string; unlock?: Unlock } // at = ISO datetime
export interface Thread { id: ItemId; personId: string; messages: Message[] }
export interface Photo { id: ItemId; src: string; caption: string; at: string; place: string; unlock?: Unlock }
export interface Call { id: ItemId; personId: string; direction: 'in' | 'out' | 'missed'; at: string; durationSec: number; unlock?: Unlock }
export interface Txn { id: ItemId; counterparty: string; amount: number; at: string; note?: string; unlock?: Unlock } // negative = money out
export interface Mail { id: ItemId; from: string; to: string; subject: string; body: string; at: string; folder: 'inbox' | 'sent' | 'archive'; unlock?: Unlock }
/** A workout from the fitness app. personId 'me' is the phone's owner; others appear in the friends feed. */
export interface Workout { id: ItemId; personId: string; kind: string; start: string; durationMin: number; distanceKm?: number; place: string; note?: string; unlock?: Unlock }
/** A video in the video app's watch history. watchedPct is how much was watched before it stopped. */
export interface Video { id: ItemId; title: string; channel: string; at: string; watchedPct: number; unlock?: Unlock }
export interface PostComment { from: string; text: string }
/** A search the owner typed into the search app. */
export interface Search { id: ItemId; query: string; at: string; unlock?: Unlock }
/** A quoted post inside a public feed post. */
export interface FeedQuote { name: string; handle: string; text: string }
/** A stranger's public post under a trending tag. Flavour only, not evidence, and kept in its original wording in every language. */
export interface FeedPost { name: string; handle: string; at: string; text: string; likes: number; reposts: number; quote?: FeedQuote }
/** A public feed trending around the case: the tag, the city it trends in, its total post count, and the posts. */
export interface Feed { tag: string; place: string; total: number; posts: FeedPost[] }
/** A post in the social app's feed. personId 'me' is the phone's owner. */
export interface Post { id: ItemId; personId: string; src?: string; caption: string; at: string; place?: string; likes: number; comments: PostComment[]; unlock?: Unlock }
export interface CalEvent { id: ItemId; title: string; start: string; end: string; place?: string; unlock?: Unlock }

export interface ChatNode {
  id: string;
  from: 'witness' | 'player';
  text: string;
  statementId?: string; // marks a witness claim a lie puzzle can target
  choices?: { label: string; next: string }[]; // player reply buttons; absent = auto-continue via `next`
  freeChoice?: number; // which choice a typed reply follows (default 0); the witness answers with that branch
  next?: string;
  end?: boolean; // last node of the opening chat
}
export interface ChatScript { start: string; nodes: ChatNode[]; afterCaught: { puzzleId: string; nodeId: string }[] }

export interface Puzzle {
  id: string;
  prompt: string;
  kind: 'question' | 'lie';
  options?: { id: string; text: string }[]; // required when answerMode = 'options' and kind = 'question'
  answer: string; // option id, ItemId (tap mode) or statementId (lie)
  acceptedProof: ItemId[]; // at least one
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
  phone: { threads: Thread[]; photos: Photo[]; calls: Call[]; bank: { bankName: string; accountName: string; balance: number; txns: Txn[] }; mail: Mail[]; calendar: CalEvent[]; fitness?: Workout[]; videos?: Video[]; searches?: Search[]; social?: { handle: string; posts: Post[] }; feed?: Feed };
  puzzles: Puzzle[];
  reveal: { summary: string; timeline: string[] };
}
