# Witness

A mobile-first web detective game. Each case is a dead person's phone: a witness messages you first, then you dig through the phone and solve 10 scored puzzles.

Design: [docs/design.md](docs/design.md) · Build plan: [docs/plan.md](docs/plan.md)

## Run it

```bash
npm install
npm run dev
```

Cases unlock on their release date. To play an unreleased case in dev, open `http://localhost:5173/?today=2026-12-23` (dev builds only; production ignores it).

To open every case at once for testing, whatever the date and whichever cases you have solved, add `?open=all` (for example `http://localhost:5173/cases?open=all`). It lasts until you close the tab; `?open=off` turns it off. Dev builds only; players always keep the locks.

```bash
npm test         # full test suite, including a playthrough of every chat path in every case
npm run build    # production build + per-case link-preview pages in dist/case/<id>/
```

## Adding a case

1. Write `src/cases/case-N.ts` (see `case-1.ts`) and put its images in `public/cases/case-N/`.
2. Register it in `src/cases/index.ts`.
3. Add a 1200x630 preview image at `public/og/case-N.png`. Copy `og-src/case-1.html`, change the number, title and hook, then render it with Chrome:
   `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=2000 --screenshot="$PWD/public/og/case-N.png" "file://$PWD/og-src/case-N.html"`
4. `npm test` must pass: the validator checks every id and reference, and the content test plays every chat branch and solves every puzzle.
5. Translate it: write `src/cases/i18n/case-N.es.json`, `.fr.json`, `.pt.json` and `.de.json`. The keys come from `caseStrings()` in `src/i18n/caseText.ts`. `npm test` fails until every file has every key.

## Languages

The game runs in English, Spanish, French, Portuguese (Brazil) and German. The player picks a language on the landing page or the case list; the first visit follows the browser's language.

- Menus and buttons: `src/i18n/en.ts` holds the English text. `es.ts`, `fr.ts`, `pt.ts` and `de.ts` must have exactly the same keys, or TypeScript and the tests fail.
- Case stories: `src/cases/i18n/case-N.<lang>.json`. Names, brands, money and ids stay the same in every language.
- The translations were written without a native speaker. Have each language checked by one before launch.

## Going live (Victoria)

1. Create a GitHub repo and push this folder to `main`.
2. Create a Firebase project with Hosting and Firestore. Put its id in `.firebaserc`. Deploy the rules and the leaderboard index with `firebase deploy --only firestore` (it reads `firestore.rules` and `firestore.indexes.json`).
3. Create a PostHog project.
4. Add GitHub secrets: `FIREBASE_SERVICE_ACCOUNT`, `VITE_POSTHOG_KEY`, `VITE_POSTHOG_HOST`, `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID`. Add a repository variable `SITE_URL` (for example `https://witness.example`).
5. Push to `main`. The workflow tests, builds and deploys.

Everything optional is optional: without PostHog keys analytics is off; without Firebase config the waitlist shows a polite retry message.
