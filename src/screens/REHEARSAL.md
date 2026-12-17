# Landing hero demo: rehearsal notes

`HeroDemo.tsx` and `heroDemo.css`, built with the stageshow skill's kit (copied to `src/stageshow/kit`, MIT, see `src/stageshow/LICENSE`).

## Story

One flow on Edmund's phone, played once when it scrolls into view (about 12s):

1. Lock screen, Friday 25 December, 6:52, Priya's unanswered text.
2. Clara's first message drops in as a notification.
3. A finger taps it; her chat opens out of the banner.
4. Two reply buttons appear; the player picks "Why message a detective and not the police?" and it becomes the sent bubble.
5. Clara types, and her answer lands. This is the payoff and the poster (reduced motion shows it as a still).

Every chat line is read from the translated Case 1 (`c1`, `c2`, `pa`, `pb`, `c3b`), so the demo speaks all five languages. If Case 1 is missing, the hero shows no demo.

## Gold examples copied from

- `phone-touch`: a phone pinned from the top, an app opened as one object (`Expand`).
- `messages`: bubbles, a reply formed out of the control it came from, typing dots growing into the reply.

## What changed from them

- The page is the ground: transparent stage, no plate, the phone fading out at its foot over filler (the composer).
- The game's own chat look: amber replies, slate witness bubbles, the dark room behind.
- Contacts show round monogram pictures on the lock screen, not an app tile.
- Replies and composer are docked at the foot and the log fills from the top, as in the game, so nothing jumps as messages land.

## Checked

- `film.mjs --gate` at 1280 and 390 wide: `rehearsal passed`.
- Frame by frame through the tap and launch (60ms).
- The finished chat fits above the fade in English, German and French (wide) and Portuguese (390 wide).
- The page never scrolls while it plays.

## Not checked

- Spanish at 390 wide (its lines are no longer than Portuguese).
- Safari and Firefox (filmed in Chrome only).
- A native speaker's eye on the translated chat lines (they come from the case files, which still need that review).

## Re-filming

The filming tools live in the gitignored skill folder:

```
cd .agents/skills/stageshow && npm install
node scripts/film.mjs "http://localhost:5179/?today=2026-12-31" --select '.lp-demo .ss-fit' --width 1280 --gate --out /tmp/hero.png
```
