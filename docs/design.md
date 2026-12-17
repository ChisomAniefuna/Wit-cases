# Witness: Phone Investigation Game, Design

Date: 16 December 2026
Owner: Victoria (Chisom) Aniefuna

## 1. Intent and why

Witness began as a Gemini Live Agent Challenge entry where players scanned their real room and interrogated an AI witness. Getting players to capture their environment reliably stalled the project. Instead of waiting on that, Victoria wants to ship a playable Witness now, gather her own players, and learn whether people enjoy the investigation itself. The room scan and the live AI witness become the paid Pro/Ultra tier later.

The new game: each case is a dead person's phone. A witness messages you first, you tap through a pre-written chat, then you dig through the phone (photos, calls, bank, mail, calendar, inner circle) and solve 10 puzzles, scored as you go.

## 2. Goals

- Launch a polished, playable game on **23 December 2026** with the two Christmas cases.
- Release the New Year case on **30 December 2026**, and the work and money cases in early January 2027.
- Every case feels like holding a real phone and snooping through it.
- Players are rewarded for digging through the phone, not for guessing.
- Learn from real players: which cases they start, how far they get, where they get stuck, and how many want Pro.

## 3. Non-goals (for launch)

- No AI in the free game. All chats and content are hand-written.
- No room scan, no live voice, no payments.
- No app store release.
- No user accounts or login.

## 4. Anti-goals (a failure even if it technically works)

- A thin or broken launch that wastes the Christmas window.
- A witness pattern players can predict (for example, "the first person is always guilty").
- Puzzles that can be passed by guessing.
- Clues that contradict each other or a case with more than one defensible answer.

## 5. Constraints

- New repo, separate from the original Witness repo (Victoria's decision).
- Mobile-first web game opened from a link. Must work well in a phone browser; desktop shows the phone centred.
- Near-zero running cost: no server needed for gameplay.
- Five cases total, released in waves (see Goals).
- No Gemini. When AI is added for Pro, it uses OpenAI models (Victoria's decision).
- Settings are international, not Nigeria. Characters, places, currency and customs fit each case's own country (Victoria's decision).

## 6. Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| Mobile-first web game inside the existing Witness repo | Reuses hosting and deploy setup; fastest | Not chosen |
| Mobile-first web game in a **new repo** | Clean start; hosting and deploy set up again | **Chosen by Victoria** |
| Native iPhone and Android app | Feels most real; app store review risks the 23 Dec deadline | Not chosen; can wrap the web game later |

## 7. The player experience

### 7.0 Who the player is
The player is themselves, playing detective (Victoria's decision). In each case the witness is the first person to contact them, and the witness is the one who hands over the victim's phone. The game speaks to the player directly as "you"; they have no name or backstory of their own.

### 7.1 Case select
Home screen lists the cases released so far. Each card shows the title, a one-line hook, and the player's best score. Unreleased cases show "Coming 30 Dec" or "Coming January" (a reason to return).

### 7.2 The witness chat (start of every case)
- The player is themselves, addressed as "you". There is no named detective character (Victoria's decision).
- The witness is the first person to contact the player, and the witness is the one who hands over the dead person's phone (Victoria's decision).
- Looks like WhatsApp or iMessage.
- The witness messages the player first. The player picks from 2 or 3 pre-written replies; the conversation branches based on choices.
- Choices change what the witness reveals, not who the culprit is. The truth of each case is fixed.
- The chat stays available as an app on the phone, and new witness messages can appear later (for example, after the player catches a lie).

### 7.3 The phone
After the opening chat, the player gets the victim's phone. Home screen apps:

- **Messages:** the victim's threads with family, friends and colleagues.
- **Photos:** each photo has a date, time and place.
- **Phone:** call log (incoming, outgoing, missed, times, durations) and Favourites.
- **Bank:** balance and transactions with dates, amounts and names.
- **Mail:** inbox and sent.
- **Calendar:** past and upcoming events.
- **Inner circle:** family tree and close relationships, each person with a short profile.
- **Case notes:** the puzzle tracker (see 7.4).

Some content is locked or hidden until the chat or a solved puzzle reveals it (for example, a passcode-protected note or an archived email). This controls pacing.

### 7.4 Puzzles (10 per case)
Each case has 10 puzzles shown in Case notes, roughly ordered from early discoveries to the final question of who did it and why.

**How players answer**
- **Cases 1 and 2 (with options):** choose from 3 or 4 answers, then attach one item from the phone as proof (a call, photo, payment, email, message or calendar event).
- **Case 3 onward (without options):** no answer list. The player answers by tapping the item itself in the phone (a contact, payment, photo, message and so on), then attaches proof.
- "With options" does not mean easier content. Cases 1 and 2 are still demanding.

**Catching the witness lying**
Some puzzles ask the player to catch a lie: pick the false statement from the witness chat, then attach the evidence that breaks it. When caught, the witness's later messages change.

**Scoring**
- Correct answer with valid proof: full points.
- Correct answer with wrong proof: half points.
- Wrong answer: zero for that attempt, and the player can try again (Victoria's decision). Each retry is worth less (Claude's call: second attempt earns half of what it would have, third attempt a quarter, then the puzzle can be skipped for zero).
- Score shows live as the player goes. Each case ends with a result screen: total score, what really happened, and which clues the player missed.

### 7.5 Witness roles
The witness is always the first person the player chats with. Their role changes by case:
- Guilty: covering up their crime.
- Protecting someone: lying to shield a person they care about.
- Hiding something unrelated: a secret that looks suspicious but is not the crime.
- Honest: telling the truth; the answer is elsewhere in the phone.

Planned mix across the five cases: 2 guilty, 1 protecting someone, 1 hiding something unrelated, 1 honest, ordered so no pattern shows.

### 7.6 Pro teaser
"Talk to the witness live" and "Scan your own room" appear with a Pro badge. Tapping either opens a short waitlist signup (email). No payments.

## 8. Cases

| # | Release | Theme | Answer mode |
|---|---|---|---|
| 1 | 23 Dec | Christmas: the family comes home for Christmas and the father is killed over his will | With options |
| 2 | 23 Dec | Christmas: second story, to be drafted | With options |
| 3 | 30 Dec | New Year | Without options |
| 4 | Jan | Work | Without options |
| 5 | Jan | Money | Without options |

Claude drafts all five cases; Victoria edits and approves each one before release.

Each case contains: the fixed truth (who, how, why, timeline), the witness and their role, the branching chat script, the full phone contents, the 10 puzzles with correct answers and accepted proof items, and the end-of-case reveal.

## 9. Learning from players

Analytics is set up as part of the first build, not after launch (Victoria's decision). Tool: PostHog (Claude's call), because it captures ad and link sources automatically and shows step-by-step funnels, which suits "where do players drop off in a case". Victoria creates the PostHog account; the game sends events to it.


Track these events: case opened, chat finished, each puzzle answered (correct, half, wrong), witness lie caught, case finished with score, Pro feature tapped, waitlist joined.

### 9.1 Launch and growth
Victoria will share the game and run ads across social media. To support that:
- Each event records which link or ad the player came from, so ad channels can be compared.
- Proper link previews (title, image, hook) when the game or a case is shared.
- A shareable result at the end of each case (score and case title, no spoilers) so players can post it.

## 10. Calls Claude made (Victoria to check)

- Each case gets its own country, with a mixed cast. Case 1 (the Christmas will case) is set in England, at the family home.
- Target markets for the first cases are the four biggest English-speaking audiences for detective games and crime shows: the United Kingdom, the United States, Australia and Canada. Case 1 is the United Kingdom, Case 2 the United States (Chicago), Case 3 Australia (Sydney), Case 4 Canada. Case 5 is not decided yet.
- Finished cases can be replayed, and the best score is kept.
- Cases unlock in order: finishing a case unlocks the next released one, so the with-options cases always come first.
- Photos in each phone are generated or illustrated images of fictional people. No real people.
- Choices in the witness chat change what is revealed, never the culprit.

## 11. Left to the builder

- Framework and libraries (suggestion: React, TypeScript and Vite, matching Victoria's other work).
- Hosting and deploy pipeline for the new repo.
- How case content is stored (one content file per case, validated so every puzzle's answer and proof point at items that exist).
- Saving progress on the player's device.
- Where waitlist emails and analytics events go.
- Visual design within a noir tone carried over from the original Witness.
