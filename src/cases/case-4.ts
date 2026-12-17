import type { CaseFile } from './types';

/**
 * Case 4: Last One Out.
 * Toronto, Canada, Monday 4 January 2027 (first day back after the holidays). Answer mode: tap.
 * Witness role: honest (Aisha Rahman, Marcus's junior colleague). She believes and repeats two
 * things she was told that are false.
 * Truth: Craig Lindqvist, VP of Operations, faked the November load test log for the K-40 picker
 * arm (the test rig was out for repairs) and put Marcus's name on it as the tester. The arm crushed
 * Joel Tremblay's hand on 14 December. Marcus told the board chair, Lena Park, who asked Craig for
 * the original records on 4 January. That night Craig came in through the garage, met Marcus in
 * Stairwell B (light broken since December) and pushed him down the stairs at about 21:45. His
 * fitness watch logged the walk, and it shows in Marcus's friends feed (office step challenge).
 */
const IMG = '/cases/case-4';
const MARCUS = 'marcus.bell@northvale.example';
const LENA = 'lena.park@northvaleboard.example';

export const case4: CaseFile = {
  id: 'case-4',
  number: 4,
  title: 'Last One Out',
  hook: 'Marcus Bell always stayed late to check the numbers. On the first Monday back after the holidays, he never went home.',
  releaseDate: '2027-01-06',
  setting: { country: 'Canada', locale: 'en-CA', currency: 'CAD' },
  answerMode: 'tap',
  witness: { personId: 'per-aisha', role: 'honest' },
  victim: { name: 'Marcus Bell', phoneOwnerLabel: "Marcus's phone" },

  people: [
    { id: 'per-aisha', name: 'Aisha Rahman', relation: 'Colleague, junior safety engineer', bio: '27. Marcus hired her two years ago and taught her everything. Sits at the desk next to his.', avatar: '', favourite: true },
    { id: 'per-nadia', name: 'Nadia Bell', relation: 'Wife', bio: '40. A pharmacist in Etobicoke. Married to Marcus for twelve years. Two kids, Leo and Maya.', avatar: '', favourite: true },
    { id: 'per-craig', name: 'Craig Lindqvist', relation: 'VP of Operations, Northvale Robotics', bio: "52. Marcus's boss. Promised the board that the Maplecart warehouse contract would go live in January.", avatar: '' },
    { id: 'per-joel', name: 'Joel Tremblay', relation: 'Technician', bio: '31. His left hand was crushed by a K-40 picker arm on 14 December. Off work since.', avatar: '' },
    { id: 'per-lena', name: 'Lena Park', relation: 'Chair of the board, Northvale Robotics', bio: '61. Runs board meetings like a courtroom. Marcus had never written to her before.', avatar: '' },
    { id: 'per-sam', name: 'Sam Osei', relation: 'Night security, Wellesley Tower', bio: '45. Works the overnight desk in the lobby and knows everyone who stays late.', avatar: '' },
  ],

  chat: {
    start: 'c1',
    nodes: [
      { id: 'c1', from: 'witness', text: "Hi. Nadia Bell gave me your number. I'm Aisha, I worked with her husband Marcus.", next: 'c2' },
      { id: 'c2', from: 'witness', text: 'Marcus died on Monday night. They found him at the bottom of Stairwell B in our office building. Everyone keeps saying he slipped.', freeChoice: 0, choices: [
        { label: "I'm so sorry. What happened?", next: 'pa' },
        { label: "Why don't you think he slipped?", next: 'pb' },
      ] },
      { id: 'pa', from: 'player', text: "I'm so sorry. What happened?", next: 'c3a' },
      { id: 'c3a', from: 'witness', text: 'Sam, the night guard, found him at ten past six on Tuesday morning, between the eighth and ninth floors.', statementId: 'st-found', next: 'c4' },
      { id: 'pb', from: 'player', text: "Why don't you think he slipped?", next: 'c3b' },
      { id: 'c3b', from: 'witness', text: 'Because Marcus took those stairs twice a day for ten years. He counted them out loud. He did not slip.', next: 'c3b2' },
      { id: 'c3b2', from: 'witness', text: 'Sam, the night guard, found him at ten past six on Tuesday morning, between the eighth and ninth floors.', statementId: 'st-found', next: 'c4' },
      { id: 'c4', from: 'witness', text: 'It was our first day back after the holidays. Marcus stayed late, like always. I left at half past seven.', statementId: 'st-aisha-left', next: 'c5' },
      { id: 'c5', from: 'witness', text: "The light in the stairwell on eight was broken. That part is true, it's been out since December.", statementId: 'st-light', freeChoice: 0, choices: [
        { label: 'Who else was in the office that night?', next: 'pc' },
        { label: 'Was Marcus worried about anything?', next: 'pd' },
      ] },
      { id: 'pc', from: 'player', text: 'Who else was in the office that night?', next: 'c6c' },
      { id: 'c6c', from: 'witness', text: "Nobody, as far as I know. Craig, our VP, left at six for his son's hockey game. He told me himself on Tuesday morning.", statementId: 'st-craig-hockey', next: 'c7c' },
      { id: 'c7c', from: 'witness', text: 'Craig was so upset. He cried in the kitchen.', next: 'c8' },
      { id: 'pd', from: 'player', text: 'Was Marcus worried about anything?', next: 'c6d' },
      { id: 'c6d', from: 'witness', text: 'He had been quiet since December. Joel, one of our technicians, had his hand crushed by a K-40 picker arm.', statementId: 'st-joel', next: 'c7d' },
      { id: 'c7d', from: 'witness', text: "That night it was just Marcus on our floor after I left. Craig, our VP, went at six for his son's hockey game.", statementId: 'st-craig-hockey', next: 'c8' },
      { id: 'c8', from: 'witness', text: 'Joel was furious with Marcus after the accident. He said Marcus should have stopped it. But Marcus took it harder than anyone.', statementId: 'st-joel-angry', next: 'c9' },
      { id: 'c9', from: 'witness', text: 'Sorry. I keep looking at his empty desk.', freeChoice: 0, choices: [
        { label: 'What happened with the K-40?', next: 'pe' },
        { label: 'What was Marcus working on?', next: 'pf' },
      ] },
      { id: 'pe', from: 'player', text: 'What happened with the K-40?', next: 'c10e' },
      { id: 'c10e', from: 'witness', text: 'The arm dropped a pallet on Joel during a demo. But it passed its load test in November. Marcus ran that test himself, his name is on the log.', statementId: 'st-k40-tested', next: 'c11' },
      { id: 'pf', from: 'player', text: 'What was Marcus working on?', next: 'c10f' },
      { id: 'c10f', from: 'witness', text: 'The K-40 rollout for Maplecart, our biggest client. It passed its load test in November. Marcus ran the test himself, his name is on the log.', statementId: 'st-k40-tested', next: 'c11' },
      { id: 'c11', from: 'witness', text: "On Monday afternoon he told me not to open the K-40 files and said he'd explain on Thursday. I thought he was joking.", statementId: 'st-thursday', next: 'c12' },
      { id: 'c12', from: 'witness', text: "Nadia is dropping his phone off with you. She'll give you the code.", next: 'c13' },
      { id: 'c13', from: 'witness', text: "Please find out what really happened. He would have done it for any of us.", end: true },

      { id: 'f1', from: 'witness', text: 'Craig was there? Walking around outside our building at a quarter to ten?', next: 'f1b' },
      { id: 'f1b', from: 'witness', text: 'He stood in the kitchen on Tuesday and cried, and told me he was at the rink all night. I believed every word.' },

      { id: 'f2', from: 'witness', text: 'Marcus was in Banff that week. I remember the photos of the kids in the snow. So who put his name on the log?', next: 'f2b' },
      { id: 'f2b', from: 'witness', text: "If that test never happened, Joel's hand was not an accident. Someone signed it to hit the Maplecart date." },
    ],
    afterCaught: [
      { puzzleId: 'p1', nodeId: 'f1' },
      { puzzleId: 'p4', nodeId: 'f2' },
    ],
  },

  phone: {
    threads: [
      { id: 'thr-aisha', personId: 'per-aisha', messages: [
        { id: 'msg-ai-1214a', from: 'per-aisha', text: "Joel's in the ambulance. The K-40 dropped the whole pallet. I'm shaking.", at: '2026-12-14T15:20:00' },
        { id: 'msg-ai-1214b', from: 'me', text: "Stay with him. I'm coming down. Don't let anyone reset the arm.", at: '2026-12-14T15:24:00' },
        { id: 'msg-ai-0104a', from: 'me', text: "Don't open the K-40 folder today. If anyone asks, you know nothing. I'll explain on Thursday.", at: '2027-01-04T14:05:00' },
        { id: 'msg-ai-0104b', from: 'per-aisha', text: "You're scaring me a bit", at: '2027-01-04T14:07:00' },
        { id: 'msg-ai-0104c', from: 'me', text: "It's fine. It's the right thing. Thursday.", at: '2027-01-04T14:09:00' },
        { id: 'msg-ai-1931', from: 'per-aisha', text: "Heading out. Don't stay till midnight again!", at: '2027-01-04T19:31:00' },
        { id: 'msg-ai-1933', from: 'me', text: 'Never.', at: '2027-01-04T19:33:00' },
      ] },
      { id: 'thr-nadia', personId: 'per-nadia', messages: [
        { id: 'msg-na-1230a', from: 'me', text: 'Sent it. The email to Lena Park. No going back now.', at: '2026-12-30T22:10:00' },
        { id: 'msg-na-1230b', from: 'per-nadia', text: "I'm proud of you. Whatever happens, we'll be fine.", at: '2026-12-30T22:14:00' },
        { id: 'msg-na-0104a', from: 'per-nadia', text: 'Leo wants you for bedtime. Late again?', at: '2027-01-04T18:02:00' },
        { id: 'msg-na-0104b', from: 'me', text: 'Sorry. Copying the old test files while the floor is quiet. Tell Leo Thursday is pizza night.', at: '2027-01-04T18:05:00' },
        { id: 'msg-na-2136', from: 'me', text: 'Almost done. One last thing to sort out. Home by half ten, promise.', at: '2027-01-04T21:36:00' },
        { id: 'msg-na-2241', from: 'per-nadia', text: '?', at: '2027-01-04T22:41:00' },
        { id: 'msg-na-2330', from: 'per-nadia', text: 'Going to sleep. Wake me when you get in.', at: '2027-01-04T23:30:00' },
        { id: 'msg-na-0550', from: 'per-nadia', text: "You didn't come home. I'm calling the building.", at: '2027-01-05T05:50:00' },
      ] },
      { id: 'thr-craig', personId: 'per-craig', messages: [
        { id: 'msg-cr-1215', from: 'per-craig', text: 'Terrible business with Joel. HR is handling it. No emails about the K-40 please, everything goes through me.', at: '2026-12-15T08:10:00' },
        { id: 'msg-cr-1222', from: 'per-craig', text: "Maplecart go-live stays 18 January. The board is counting on it. So am I. Enjoy the break.", at: '2026-12-22T17:00:00' },
        { id: 'msg-cr-0104a', from: 'per-craig', text: 'Lena asked me for the original K-40 test records today. Any idea why?', at: '2027-01-04T17:55:00' },
        { id: 'msg-cr-0104b', from: 'me', text: 'No idea. Busy till late.', at: '2027-01-04T18:20:00' },
        { id: 'msg-cr-2131', from: 'per-craig', text: "Still upstairs? I'm in the garage. Let's talk, just us. Meet me in Stairwell B.", at: '2027-01-04T21:31:00' },
        { id: 'msg-cr-2133', from: 'me', text: 'Five minutes.', at: '2027-01-04T21:33:00' },
        { id: 'msg-cr-0715', from: 'per-craig', text: 'Marcus, call me when you get in. We need to talk about the board meeting.', at: '2027-01-05T07:15:00' },
      ] },
      { id: 'thr-joel', personId: 'per-joel', messages: [
        { id: 'msg-jo-1220', from: 'per-joel', text: 'You were the safety guy. You told us that arm was safe. Look at my hand.', at: '2026-12-20T23:48:00' },
        { id: 'msg-jo-1221', from: 'me', text: "I'm so sorry, Joel. I did not sign off that test. I'm finding out who did.", at: '2026-12-21T08:05:00' },
        { id: 'msg-jo-2152', from: 'per-joel', text: "At the ER at Toronto General again, the hand is infected. Sorry for what I said in December. I know you're trying.", at: '2027-01-04T21:52:00' },
      ] },
      { id: 'thr-sam', personId: 'per-sam', messages: [
        { id: 'msg-sa-1218a', from: 'per-sam', text: 'Mr Bell, the light in Stairwell B on eight is out. Maintenance says January.', at: '2026-12-18T23:10:00' },
        { id: 'msg-sa-1218b', from: 'me', text: "Thanks Sam. I'll use my phone torch.", at: '2026-12-18T23:12:00' },
        { id: 'msg-sa-2210', from: 'per-sam', text: 'The garage door alarm on level B went off at 21:48. Probably the wind again. Doing my round at 6, sir.', at: '2027-01-04T22:10:00' },
      ] },
    ],

    photos: [
      { id: 'pho-banff', src: `${IMG}/banff.svg`, caption: "Leo's first time on skis", at: '2026-11-12T11:30:00', place: 'Banff, Alberta' },
      { id: 'pho-arm', src: `${IMG}/arm.svg`, caption: 'The K-40, after', at: '2026-12-14T16:10:00', place: 'Northvale Robotics, test bay' },
      { id: 'pho-pizza', src: `${IMG}/pizza.svg`, caption: 'Pizza night. Maya wins again.', at: '2027-01-01T19:20:00', place: 'Home, Leslieville' },
      { id: 'pho-log', src: `${IMG}/log.svg`, caption: 'K-40 load test log, 12 Nov. My name. Not my signature.', at: '2027-01-04T20:40:00', place: 'Northvale Robotics, floor 9' },
      { id: 'pho-desk', src: `${IMG}/desk.svg`, caption: 'Last one out again', at: '2027-01-04T21:05:00', place: 'Northvale Robotics, floor 9' },
    ],

    calls: [
      { id: 'call-jo-1221', personId: 'per-joel', direction: 'out', at: '2026-12-21T08:10:00', durationSec: 245 },
      { id: 'call-le-1231', personId: 'per-lena', direction: 'out', at: '2026-12-31T10:00:00', durationSec: 1310 },
      { id: 'call-cr-2125', personId: 'per-craig', direction: 'missed', at: '2027-01-04T21:25:00', durationSec: 0 },
      { id: 'call-na-2329', personId: 'per-nadia', direction: 'missed', at: '2027-01-04T23:29:00', durationSec: 0 },
      { id: 'call-na-0550', personId: 'per-nadia', direction: 'missed', at: '2027-01-05T05:50:00', durationSec: 0 },
      { id: 'call-cr-0716', personId: 'per-craig', direction: 'missed', at: '2027-01-05T07:16:00', durationSec: 0 },
    ],

    bank: {
      bankName: 'Lakeshore Trust',
      accountName: 'M BELL, CHEQUING',
      balance: 4120.37,
      txns: [
        { id: 'txn-banff', counterparty: 'Bow Valley Lodge', amount: -1890, at: '2026-11-15T10:00:00', note: 'Banff, 6 nights' },
        { id: 'txn-pay-dec', counterparty: 'Northvale Robotics', amount: 6840.12, at: '2026-12-18T06:00:00', note: 'Payroll' },
        { id: 'txn-mortgage', counterparty: 'Harbourfront Home Lending', amount: -3150, at: '2027-01-01T06:00:00', note: 'Mortgage' },
        { id: 'txn-pizza', counterparty: 'Slice of Leslieville', amount: -42, at: '2027-01-01T18:50:00', note: 'Pizza night' },
        { id: 'txn-copy', counterparty: 'Front Street Copy Centre', amount: -38.4, at: '2027-01-04T12:30:00', note: 'Copies' },
        { id: 'txn-coffee', counterparty: 'Union Bean Cafe', amount: -5.85, at: '2027-01-04T20:30:00' },
      ],
    },

    mail: [
      { id: 'mail-hr', from: 'hr@northvale.example', to: MARCUS, subject: 'Incident report: J. Tremblay, 14 December', body: 'Summary: a load fell from a K-40 picker arm during a client demonstration and injured technician Joel Tremblay.\n\nRoot cause: operator error.\n\nReport approved by C. Lindqvist, VP Operations.', at: '2026-12-21T09:00:00', folder: 'inbox' },
      { id: 'mail-rig', from: 'service@ironbridgetest.example', to: MARCUS, subject: 'Re: K-40 load rig, November repair', body: 'Hi Marcus,\n\nAs requested, from our service records: the load test rig at Northvale was taken offline on 2 November for a hydraulic repair and returned to service on 20 November. No tests could have been run on it in that period.\n\nRegards,\nTom Kessler\nIronbridge Test Systems', at: '2026-12-23T10:12:00', folder: 'inbox' },
      { id: 'mail-to-lena', from: MARCUS, to: LENA, subject: 'Confidential: K-40 safety test records', body: "Dear Ms Park,\n\nI'm the safety lead at Northvale. The K-40 load test log dated 12 November carries my name as the tester, but I did not run that test. I was on leave in Banff that week, and the test rig was out of service from 2 to 20 November.\n\nThe log was approved by Craig Lindqvist. The same arm injured Joel Tremblay on 14 December, and it is due to go live at Maplecart on 18 January.\n\nI would like to meet before anything ships.\n\nMarcus Bell", at: '2026-12-30T21:58:00', folder: 'sent' },
      { id: 'mail-lena', from: LENA, to: MARCUS, subject: 'Re: Confidential: K-40 safety test records', body: "Marcus,\n\nThank you. This is serious and I will treat it that way. Let's meet on Thursday 7 January at 9am, before the board session.\n\nOn Monday I'll ask Craig for the original test records, without saying why. Please keep copies of everything.\n\nLena Park", at: '2026-12-31T16:20:00', folder: 'inbox' },
      { id: 'mail-pulse', from: 'no-reply@strava.com', to: MARCUS, subject: 'The Northvale Step Challenge starts today', body: "You and 14 colleagues have joined the Northvale Step Challenge. From today, your colleagues' workouts appear in your Friends feed.\n\nGood luck!\nThe Strava team", at: '2027-01-04T07:00:00', folder: 'inbox' },
    ],

    calendar: [
      { id: 'cal-banff', title: 'Banff with Nadia and the kids', start: '2026-11-09T08:00:00', end: '2026-11-15T18:00:00', place: 'Banff, Alberta' },
      { id: 'cal-lena', title: 'Lena Park, K-40. Bring the copies.', start: '2027-01-07T09:00:00', end: '2027-01-07T10:00:00', place: 'Board room, floor 12' },
      { id: 'cal-pizza', title: 'Pizza night (promised Leo)', start: '2027-01-07T18:00:00', end: '2027-01-07T20:00:00' },
      { id: 'cal-maplecart', title: 'Maplecart go-live', start: '2027-01-18T08:00:00', end: '2027-01-18T17:00:00', place: 'Maplecart warehouse, Vaughan' },
    ],

    fitness: [
      { id: 'wo-me-0102', personId: 'me', kind: 'Outdoor run', start: '2027-01-02T08:10:00', durationMin: 42, distanceKm: 7.8, place: 'Martin Goodman Trail' },
      { id: 'wo-cr-0103', personId: 'per-craig', kind: 'Outdoor walk', start: '2027-01-03T10:00:00', durationMin: 35, distanceKm: 2.8, place: 'High Park' },
      { id: 'wo-me-0104', personId: 'me', kind: 'Stair climb', start: '2027-01-04T08:40:00', durationMin: 6, place: 'Wellesley Tower, Stairwell B', note: '9 floors' },
      { id: 'wo-ai-0104', personId: 'per-aisha', kind: 'Indoor cycle', start: '2027-01-04T20:15:00', durationMin: 45, distanceKm: 18, place: 'Home' },
      { id: 'wo-cr-0104', personId: 'per-craig', kind: 'Outdoor walk', start: '2027-01-04T21:12:00', durationMin: 52, distanceKm: 2.3, place: 'Front Street West, Wellesley Tower garage' },
    ],

    searches: [
      { id: 'srch-mb-1215', query: 'hand crush injury recovery time', at: '2026-12-15T23:48:00' },
      { id: 'srch-mb-1220', query: 'report workplace safety violation ontario anonymous', at: '2026-12-20T22:14:00' },
      { id: 'srch-mb-1222', query: 'Ironbridge Test Systems service records request', at: '2026-12-22T09:05:00' },
      { id: 'srch-mb-1228', query: 'can my employer fire me for reporting a safety problem ontario', at: '2026-12-28T23:31:00' },
      { id: 'srch-mb-1229', query: 'how to email a board chair confidentially', at: '2026-12-29T21:40:00' },
      { id: 'srch-mb-0103', query: 'easy pizza dough recipe for kids', at: '2027-01-03T16:20:00' },
      { id: 'srch-mb-0104a', query: 'what to say if your boss asks if you reported him', at: '2027-01-04T18:02:00' },
      { id: 'srch-mb-0104b', query: 'toronto montreal score tonight', at: '2027-01-04T21:36:00' },
    ],
    videos: [
      { id: 'vid-banff', title: 'Banff in winter: 10 things to do with kids', channel: 'Rocky Road Travel', at: '2026-11-01T21:00:00', watchedPct: 100 },
      { id: 'vid-rights', title: 'Reporting a safety problem at work: your rights in Ontario', channel: 'Workplace Law Simplified', at: '2026-12-29T23:05:00', watchedPct: 100 },
      { id: 'vid-hockey', title: 'Toronto vs Montreal: all the goals', channel: 'Hockey Night Recap', at: '2027-01-04T21:38:00', watchedPct: 23 },
    ],
  },

  puzzles: [
    {
      id: 'p1', kind: 'lie',
      prompt: 'Aisha was told something false about where Craig was that night. Pick the statement, then the proof.',
      answer: 'st-craig-hockey',
      acceptedProof: ['wo-cr-0104', 'msg-cr-2131', 'msg-cr-2133'],
    },
    {
      id: 'p2', kind: 'question',
      prompt: 'Find the last thing Marcus did on his phone. Tap it, then attach the first call he missed after it.',
      answer: 'vid-hockey',
      acceptedProof: ['call-na-2329'],
    },
    {
      id: 'p3', kind: 'question',
      prompt: "Marcus's name is on the K-40 load test log. Tap the photo of it, then attach the proof of who approved it.",
      answer: 'pho-log',
      acceptedProof: ['mail-to-lena'],
    },
    {
      id: 'p4', kind: 'lie',
      prompt: 'Aisha believes Marcus ran the K-40 test himself. Pick the statement, then the proof he could not have.',
      answer: 'st-k40-tested',
      acceptedProof: ['cal-banff', 'pho-banff', 'txn-banff', 'mail-rig'],
    },
    {
      id: 'p5', kind: 'question',
      prompt: 'Who did Marcus take the truth to? Tap the person, then attach the proof.',
      answer: 'per-lena',
      acceptedProof: ['mail-to-lena', 'mail-lena', 'call-le-1231'],
    },
    {
      id: 'p6', kind: 'question',
      prompt: 'Lena made one move that warned Craig. Tap it, then attach how Craig reacted.',
      answer: 'mail-lena',
      acceptedProof: ['msg-cr-0104a'],
    },
    {
      id: 'p7', kind: 'question',
      prompt: "Joel blamed Marcus for his hand. Tap Joel, then attach the proof he wasn't at the office that night.",
      answer: 'per-joel',
      acceptedProof: ['msg-jo-2152'],
    },
    {
      id: 'p8', kind: 'question',
      prompt: 'Marcus looked for help before he spoke up. Tap the video, then attach what he did next.',
      answer: 'vid-rights',
      acceptedProof: ['mail-to-lena', 'msg-na-1230a'],
    },
    {
      id: 'p9', kind: 'question',
      prompt: 'Someone left through the garage that night. Tap the message that shows when, then attach the message that sent Marcus to the stairwell.',
      answer: 'msg-sa-2210',
      acceptedProof: ['msg-cr-2131'],
      unlock: { afterPuzzle: 'p1' },
    },
    {
      id: 'p10', kind: 'question',
      prompt: 'Who killed Marcus Bell? Tap them, then attach the proof of why.',
      answer: 'per-craig',
      acceptedProof: ['mail-lena', 'msg-cr-0104a', 'mail-to-lena', 'pho-log'],
      unlock: { afterPuzzle: 'p9' },
    },
  ],

  reveal: {
    summary:
      "Craig Lindqvist killed Marcus Bell.\n\nIn November the K-40 picker arm had to pass a load test before it could go to Maplecart, Northvale's biggest client. The test rig was out for repairs from 2 to 20 November, so the test never happened. Craig filled in the log anyway, put Marcus down as the tester and approved it himself. Marcus was skiing in Banff with his family that week.\n\nOn 14 December the arm crushed Joel Tremblay's hand, and Craig's report blamed Joel. Marcus found the repair records, saw his own name on the log and wrote to the board chair, Lena Park. She booked a meeting for Thursday and, on Monday, asked Craig for the original records.\n\nCraig worked out who had talked. That night he came back downtown, came in through the garage and asked Marcus to meet him in Stairwell B, where the light had been out since December. At about 21:45 he pushed Marcus down the stairs, and he left by the garage door at 21:48. His fitness watch logged the whole walk. The next morning he told the office he had been at his son's hockey game.\n\nJoel was angry, but he was in the emergency room. Aisha only told you what she had been told.",
    timeline: [
      '2 to 20 Nov. The K-40 test rig is out for repairs.',
      '9 to 15 Nov. Marcus is in Banff with his family.',
      '12 Nov. A K-40 load test log is signed: tested by M. Bell, approved by C. Lindqvist.',
      "14 Dec. The K-40 crushes Joel Tremblay's hand.",
      '23 Dec. The rig company confirms that no tests ran in November.',
      '30 Dec. Marcus writes to Lena Park, the board chair.',
      '31 Dec. Lena books a meeting for 7 January and plans to ask Craig for the records.',
      '4 Jan, 17:55. Craig: Lena asked me for the original K-40 records.',
      "4 Jan, 21:12. Craig's watch starts logging a walk on Front Street.",
      '4 Jan, 21:31. Craig: meet me in Stairwell B.',
      '4 Jan, 21:38. Marcus starts a hockey video. It stops after a few minutes.',
      '4 Jan, 21:48. The garage door alarm goes off.',
      '5 Jan, 06:10. Sam finds Marcus between the eighth and ninth floors.',
    ],
  },
};
