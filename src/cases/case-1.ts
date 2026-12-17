import type { CaseFile } from './types';

/**
 * Case 1: Silent Night at Holloway House.
 * England, United Kingdom, Christmas Eve 2026. Witness role: protecting (Clara shields her brother).
 * Truth: Rupert Hale pushed his father down the cellar steps at about 23:40 so he would die
 * before signing a new will that cut Rupert out.
 */
const IMG = '/cases/case-1';
const ED = 'edmund.hale@quillmail.example';
const CL = 'clara.hm@quillmail.example';
const RU = 'rupert.hale@quillmail.example';
const DW = 'd.whitcombe@whitcombe-lowe.example';

export const case1: CaseFile = {
  id: 'case-1',
  number: 1,
  title: 'Silent Night at Holloway House',
  hook: 'The family came home for Christmas. By morning, Edmund Hale was dead at the foot of the cellar steps.',
  releaseDate: '2026-12-23',
  setting: { country: 'United Kingdom', locale: 'en-GB', currency: 'GBP' },
  answerMode: 'options',
  witness: { personId: 'per-clara', role: 'protecting' },
  victim: { name: 'Edmund Hale', phoneOwnerLabel: "Edmund's phone" },

  people: [
    { id: 'per-clara', name: 'Clara Hale-Mensah', relation: 'Daughter', bio: '44. A GP in Bristol. The eldest, the sensible one. Found her father on Christmas morning.', avatar: '', favourite: true },
    { id: 'per-rupert', name: 'Rupert Hale', relation: 'Son', bio: '40. Runs Hale & Sons Joinery day to day. Charming, restless, always one good month from fixing everything.', avatar: '', favourite: true },
    { id: 'per-kwame', name: 'Kwame Mensah', relation: 'Son-in-law', bio: "Clara's husband. An engineer. Slept through most of Christmas Eve after two glasses of Edmund's port.", avatar: '' },
    { id: 'per-theo', name: 'Theo Mensah', relation: 'Grandson', bio: "17. Clara and Kwame's son. Headphones on, games until late. Edmund's favourite chess opponent.", avatar: '', favourite: true },
    { id: 'per-priya', name: 'Priya Nair', relation: 'Carer and friend', bio: '52. Has looked after Edmund for two years, since his wife Margaret died. Lives in the village.', avatar: '', favourite: true },
    { id: 'per-daniel', name: 'Daniel Whitcombe', relation: 'Solicitor', bio: 'Whitcombe & Lowe, Cirencester. Has handled the Hale family affairs for twenty years.', avatar: '' },
    { id: 'per-frank', name: 'Frank Doyle', relation: 'Old friend', bio: 'Retired postman, neighbour, and Boxing Day pint partner for forty years.', avatar: '' },
  ],

  chat: {
    start: 'c1',
    nodes: [
      { id: 'c1', from: 'witness', text: "Hello? Daniel Whitcombe, my father's solicitor, gave me this number. He said you might be able to help.", next: 'c2' },
      { id: 'c2', from: 'witness', text: 'My name is Clara Hale-Mensah. My father, Edmund, died last night. Christmas Eve.', freeChoice: 0, choices: [
        { label: "I'm so sorry. What happened?", next: 'pa' },
        { label: 'Why message a detective and not the police?', next: 'pb' },
      ] },
      { id: 'pa', from: 'player', text: "I'm so sorry. What happened?", next: 'c3a' },
      { id: 'c3a', from: 'witness', text: 'I found him at the bottom of the cellar steps at ten to seven this morning.', statementId: 'st-found', next: 'c4' },
      { id: 'pb', from: 'player', text: 'Why message a detective and not the police?', next: 'c3b' },
      { id: 'c3b', from: 'witness', text: "The police have been. They think he fell. Daniel said a fresh pair of eyes couldn't hurt, and Dad's phone hasn't stopped buzzing.", next: 'c3b2' },
      { id: 'c3b2', from: 'witness', text: 'I found him at the bottom of the cellar steps at ten to seven this morning.', statementId: 'st-found', next: 'c4' },
      { id: 'c4', from: 'witness', text: 'One of the cellar steps has been loose for weeks. Everyone keeps saying he must have slipped.', statementId: 'st-step', next: 'c5' },
      { id: 'c5', from: 'witness', text: 'Ask me anything. I want this over with.', freeChoice: 0, choices: [
        { label: 'Who was in the house last night?', next: 'pc' },
        { label: 'Did he have any enemies?', next: 'pd' },
      ] },
      { id: 'pc', from: 'player', text: 'Who was in the house last night?', next: 'c6c' },
      { id: 'c6c', from: 'witness', text: 'Last night it was me, my husband Kwame, our son Theo, and Dad in the house. Priya, his carer, went home at ten, like always.', statementId: 'st-priya', next: 'c7c' },
      { id: 'c7c', from: 'witness', text: "My brother Rupert is staying too, but he was at the Plough until gone midnight. He didn't even know until I woke him.", statementId: 'st-pub', next: 'c8' },
      { id: 'pd', from: 'player', text: 'Did he have any enemies?', next: 'c6d' },
      { id: 'c6d', from: 'witness', text: "Dad? He made furniture and grew prize leeks. He didn't have enemies.", next: 'c7d' },
      { id: 'c7d', from: 'witness', text: "My brother Rupert was at the Plough until gone midnight. He didn't even know until I woke him.", statementId: 'st-pub', next: 'c7d2' },
      { id: 'c7d2', from: 'witness', text: 'And Priya, his carer, went home at ten, like always. So it was only family in the house.', statementId: 'st-priya', next: 'c8' },
      { id: 'c8', from: 'witness', text: "Dad said goodnight to us around half ten and went up. That's the last time I saw him.", statementId: 'st-goodnight', next: 'c9' },
      { id: 'c9', from: 'witness', text: 'Sorry. I keep thinking about his face.', freeChoice: 0, choices: [
        { label: 'Was anything worrying him?', next: 'pe' },
        { label: 'Who inherits?', next: 'pf' },
      ] },
      { id: 'pe', from: 'player', text: 'Was anything worrying him?', next: 'c10e' },
      { id: 'c10e', from: 'witness', text: 'If anything was worrying Dad, it was the business, and the business always worried him. Nothing new.', next: 'c11' },
      { id: 'pf', from: 'player', text: 'Who inherits?', next: 'c10f' },
      { id: 'c10f', from: 'witness', text: "Rupert and me, half each. It's never been a secret.", next: 'c11' },
      { id: 'c11', from: 'witness', text: 'And before you ask, Dad never said a word to any of us about changing his will.', statementId: 'st-will', next: 'c12' },
      { id: 'c12', from: 'witness', text: "I've got his phone. It was in his dressing gown pocket. Daniel is bringing it to you now. The code is Mum's birthday.", next: 'c13' },
      { id: 'c13', from: 'witness', text: 'Please. I just need someone to tell me it was an accident.', end: true },

      { id: 'f1', from: 'witness', text: "You've read his messages, haven't you.", next: 'f1b' },
      { id: 'f1b', from: 'witness', text: "Rupert came back about quarter past eleven. This morning he asked me to say he'd been at the pub all night. I thought he was ashamed of the state he was in.", next: 'f1c' },
      { id: 'f1c', from: 'witness', text: "That's all it was. He's my little brother." },

      { id: 'f2', from: 'witness', text: 'Fine. Dad emailed us both on the 22nd about the will.', next: 'f2b' },
      { id: 'f2b', from: 'witness', text: 'I begged him to leave it until after Christmas. I kept it from you because I knew how it would make Rupert look. Please be fair to him.' },
    ],
    afterCaught: [
      { puzzleId: 'p1', nodeId: 'f1' },
      { puzzleId: 'p6', nodeId: 'f2' },
    ],
  },

  phone: {
    threads: [
      { id: 'thr-rupert', personId: 'per-rupert', messages: [
        { id: 'msg-ru-1114a', from: 'per-rupert', text: "Dad, I wouldn't ask if it wasn't serious. Five grand and I'm clear by January. Promise.", at: '2026-11-14T19:02:00' },
        { id: 'msg-ru-1114b', from: 'me', text: 'Sent. Last time, Rupert. I mean it.', at: '2026-11-14T21:40:00' },
        { id: 'msg-ru-1217a', from: 'me', text: 'Call me. Now.', at: '2026-12-17T09:15:00' },
        { id: 'msg-ru-1217b', from: 'me', text: 'I know about the transfers. All of them.', at: '2026-12-17T18:30:00' },
        { id: 'msg-ru-1217c', from: 'per-rupert', text: "It's not what it looks like. I was going to put it all back before the year end. Please don't tell Clara.", at: '2026-12-17T22:51:00' },
        { id: 'msg-ru-1222a', from: 'per-rupert', text: 'Got your email. Can we talk before you do anything you regret?', at: '2026-12-22T08:10:00' },
        { id: 'msg-ru-1222b', from: 'me', text: 'After Christmas. With Daniel in the room.', at: '2026-12-22T08:45:00' },
        { id: 'msg-ru-1224a', from: 'per-rupert', text: 'Heading to the Plough with the old crowd. Start dinner without me.', at: '2026-12-24T18:20:00' },
        { id: 'msg-ru-2312', from: 'per-rupert', text: 'Back. In the kitchen. You still up?', at: '2026-12-24T23:12:00' },
        { id: 'msg-ru-2330', from: 'me', text: "I'm up. Let's get it over with.", at: '2026-12-24T23:30:00' },
        { id: 'msg-ru-2336', from: 'me', text: 'Cellar. Nobody will hear us down there.', at: '2026-12-24T23:36:00' },
        { id: 'msg-ru-2337', from: 'per-rupert', text: 'Coming down.', at: '2026-12-24T23:37:00' },
        { id: 'msg-ru-2352', from: 'per-rupert', text: "Dad, staying on at the Plough, back late. Don't wait up x", at: '2026-12-24T23:52:00' },
      ] },
      { id: 'thr-priya', personId: 'per-priya', messages: [
        { id: 'msg-pr-1212', from: 'per-priya', text: 'Garden centre tomorrow at 2? You promised you would not buy another poinsettia.', at: '2026-12-11T17:40:00' },
        { id: 'msg-pr-1605', from: 'per-priya', text: "Edmund, two thousand pounds?! That's far too much.", at: '2026-12-23T16:05:00' },
        { id: 'msg-pr-1620', from: 'me', text: "It's your November back pay plus a Christmas bonus. Put it towards that boiler. No arguments.", at: '2026-12-23T16:20:00' },
        { id: 'msg-pr-2214', from: 'per-priya', text: 'Home safe. Thank you for dinner, you old softie x', at: '2026-12-24T22:14:00' },
        { id: 'msg-pr-2326', from: 'per-priya', text: 'Please don\'t do it tonight. Not with Rupert drinking. Wait for Daniel on the 29th like we said.', at: '2026-12-24T23:26:00' },
        { id: 'msg-pr-2329', from: 'me', text: "I can't sit across from him at Christmas lunch and pretend. I'll text you after.", at: '2026-12-24T23:29:00' },
        { id: 'msg-pr-0016', from: 'per-priya', text: "Edmund? You said you'd text. Answer me.", at: '2026-12-25T00:16:00' },
        { id: 'msg-pr-0640', from: 'per-priya', text: "I haven't slept. Please just send a thumbs up.", at: '2026-12-25T06:40:00' },
      ] },
      { id: 'thr-clara', personId: 'per-clara', messages: [
        { id: 'msg-cl-1220', from: 'per-clara', text: "Train gets in at 4 on the 23rd. Theo's bringing his games console, sorry in advance.", at: '2026-12-20T12:00:00' },
        { id: 'msg-cl-2209', from: 'per-clara', text: "Dad, I got your email about the will. Please don't do this at Christmas. He's a mess. Let's all just get through it.", at: '2026-12-22T09:30:00' },
        { id: 'msg-cl-2210', from: 'me', text: "I'm not doing anything at Christmas. I'm doing it on the 29th.", at: '2026-12-22T10:02:00' },
        { id: 'msg-cl-2407', from: 'per-clara', text: 'Can you grab double cream at the village shop? I forgot it.', at: '2026-12-24T07:30:00' },
        { id: 'msg-cl-2408', from: 'me', text: 'Already got it. I know my daughter.', at: '2026-12-24T08:02:00' },
      ] },
      { id: 'thr-theo', personId: 'per-theo', messages: [
        { id: 'msg-th-1221a', from: 'per-theo', text: "grandad what's the wifi password", at: '2026-12-21T15:12:00' },
        { id: 'msg-th-1221b', from: 'me', text: "It's on the fridge. Where it has always been.", at: '2026-12-21T15:30:00' },
        { id: 'msg-th-1223', from: 'per-theo', text: 'rematch tomorrow. you got lucky', at: '2026-12-23T21:58:00' },
        { id: 'msg-th-2344', from: 'per-theo', text: 'grandad was that you?? massive crash downstairs', at: '2026-12-24T23:44:00' },
        { id: 'msg-th-2347', from: 'per-theo', text: 'nvm probably uncle rupert again lol. night', at: '2026-12-24T23:47:00' },
      ] },
      { id: 'thr-daniel', personId: 'per-daniel', messages: [
        { id: 'msg-da-2012', from: 'per-daniel', text: 'Draft is in your inbox. See you on the 29th at ten. Bring your reading glasses this time, Edmund.', at: '2026-12-20T15:10:00' },
        { id: 'msg-da-2013', from: 'me', text: "Ha. I'll be there.", at: '2026-12-20T15:31:00' },
        { id: 'msg-da-2509', from: 'per-daniel', text: 'Merry Christmas to you all. Ring me if you need anything before the 29th.', at: '2026-12-25T09:05:00' },
      ] },
      { id: 'thr-frank', personId: 'per-frank', messages: [
        { id: 'msg-fr-2410', from: 'per-frank', text: 'Merry Christmas, you old goat. Pint on Boxing Day, usual table?', at: '2026-12-24T10:00:00' },
        { id: 'msg-fr-2411', from: 'me', text: "Wouldn't miss it. Your round.", at: '2026-12-24T10:12:00' },
      ] },
    ],

    photos: [
      { id: 'pho-garden', src: `${IMG}/garden.svg`, caption: 'Priya and the biggest poinsettia in Gloucestershire', at: '2026-12-12T14:20:00', place: 'Holloway Garden Centre, Little Ashcombe' },
      { id: 'pho-statement', src: `${IMG}/statement.svg`, caption: 'Business statement, page 3', at: '2026-12-17T08:58:00', place: 'Study, Holloway House' },
      { id: 'pho-step', src: `${IMG}/step.svg`, caption: 'Loose step. Fix after Christmas.', at: '2026-12-20T11:15:00', place: 'Cellar, Holloway House' },
      { id: 'pho-plough', src: `${IMG}/plough.svg`, caption: 'Lunchtime pint with Frank', at: '2026-12-20T13:10:00', place: 'The Plough Inn, Little Ashcombe' },
      { id: 'pho-grave', src: `${IMG}/grave.svg`, caption: 'Flowers for Margaret', at: '2026-12-23T11:40:00', place: "St Mary's churchyard, Little Ashcombe" },
      { id: 'pho-tree', src: `${IMG}/tree.svg`, caption: 'The tree, finally up', at: '2026-12-23T18:02:00', place: 'Holloway House' },
      { id: 'pho-chess', src: `${IMG}/chess.svg`, caption: 'Theo, about to lose', at: '2026-12-23T21:30:00', place: 'Holloway House' },
      { id: 'pho-dinner', src: `${IMG}/dinner.svg`, caption: "Christmas Eve dinner. Rupert's chair empty again.", at: '2026-12-24T20:41:00', place: 'Holloway House' },
    ],

    calls: [
      { id: 'call-1217a', personId: 'per-rupert', direction: 'out', at: '2026-12-17T09:20:00', durationSec: 0 },
      { id: 'call-1217b', personId: 'per-rupert', direction: 'out', at: '2026-12-17T12:05:00', durationSec: 0 },
      { id: 'call-1219', personId: 'per-daniel', direction: 'out', at: '2026-12-19T11:02:00', durationSec: 846 },
      { id: 'call-1220', personId: 'per-clara', direction: 'in', at: '2026-12-20T18:00:00', durationSec: 1322 },
      { id: 'call-1222', personId: 'per-rupert', direction: 'in', at: '2026-12-22T20:14:00', durationSec: 187 },
      { id: 'call-1223', personId: 'per-frank', direction: 'out', at: '2026-12-23T14:00:00', durationSec: 121 },
      { id: 'call-1224a', personId: 'per-priya', direction: 'in', at: '2026-12-24T17:10:00', durationSec: 64 },
      { id: 'call-pr-2321', personId: 'per-priya', direction: 'out', at: '2026-12-24T23:21:00', durationSec: 250 },
      { id: 'call-pr-2358', personId: 'per-priya', direction: 'missed', at: '2026-12-24T23:58:00', durationSec: 0 },
      { id: 'call-pr-0012', personId: 'per-priya', direction: 'missed', at: '2026-12-25T00:12:00', durationSec: 0 },
      { id: 'call-da-0910', personId: 'per-daniel', direction: 'missed', at: '2026-12-25T09:10:00', durationSec: 0 },
    ],

    bank: {
      bankName: 'Cotswold Mutual',
      accountName: 'MR E J HALE · CURRENT ACCOUNT',
      balance: 18432.17,
      txns: [
        { id: 'txn-ru-1114', counterparty: 'Rupert Hale', amount: -5000, at: '2026-11-14T21:38:00', note: 'Last time' },
        { id: 'txn-pension', counterparty: 'Hale & Sons Pension Scheme', amount: 2140, at: '2026-12-01T06:00:00' },
        { id: 'txn-shop-1205', counterparty: 'Ashcombe Village Stores', amount: -64.2, at: '2026-12-05T10:22:00' },
        { id: 'txn-garden', counterparty: 'Holloway Garden Centre', amount: -86.5, at: '2026-12-12T14:41:00' },
        { id: 'txn-fenwick', counterparty: 'Fenwick & Shah Accountants', amount: -420, at: '2026-12-16T09:00:00', note: 'Business account review' },
        { id: 'txn-whitcombe', counterparty: 'Whitcombe & Lowe Solicitors', amount: -350, at: '2026-12-19T11:20:00', note: 'Will drafting' },
        { id: 'txn-plough', counterparty: 'The Plough Inn', amount: -31.4, at: '2026-12-20T13:55:00' },
        { id: 'txn-florist', counterparty: 'Bloom & Twig Florist', amount: -42, at: '2026-12-23T11:05:00', note: 'Margaret' },
        { id: 'txn-priya', counterparty: 'Priya Nair', amount: -2000, at: '2026-12-23T15:58:00', note: 'Nov back pay + Xmas' },
        { id: 'txn-shop-1224', counterparty: 'Ashcombe Village Stores', amount: -96.8, at: '2026-12-24T07:51:00' },
      ],
    },

    mail: [
      { id: 'mail-surgery', from: 'reminders@ashcombe-surgery.example', to: ED, subject: 'Your appointment on 21 December', body: 'Dear Mr Hale,\n\nThis is a reminder of your blood pressure review with Dr Okoye on Monday 21 December at 09:20.\n\nAshcombe Surgery', at: '2026-12-10T08:00:00', folder: 'inbox' },
      { id: 'mail-garden', from: 'news@cotswoldgardensociety.example', to: ED, subject: 'Winter newsletter: leeks, frost and the spring show', body: 'Members, the spring show entry forms are now open. Last year\'s leek champion, E. Hale, has been asked to judge. Please be kind to him.', at: '2026-12-15T07:30:00', folder: 'inbox' },
      { id: 'mail-fs', from: 'accounts@fenwickshah.example', to: ED, subject: 'Hale & Sons: the transfers you asked about', body: 'Dear Edmund,\n\nAs requested, we have reviewed the Hale & Sons business account from August to November.\n\nWe found eleven transfers totalling £48,000 to a personal account ending 4471, in the name of R J Hale. Each was approved using your online banking login, not Rupert\'s.\n\nNone of them appear in the company books. We would strongly advise speaking to a solicitor before the year end.\n\nKind regards,\nAmira Shah\nFenwick & Shah Accountants', at: '2026-12-18T09:12:00', folder: 'archive' },
      { id: 'mail-dw-sent', from: ED, to: DW, subject: 'New will', body: 'Daniel,\n\nAs we discussed on the phone. I want a new will.\n\nRupert is to receive nothing.\nThe house goes to Clara.\n£50,000 to Priya Nair, who has been kinder to me than I deserve.\nThe business to be sold, and the rest split between Clara and a trust for Theo\'s education.\n\nI want it signed before New Year.\n\nEdmund', at: '2026-12-19T11:30:00', folder: 'sent' },
      { id: 'mail-dw-reply', from: DW, to: ED, subject: 'Re: New will', body: 'Dear Edmund,\n\nThe draft is attached. We can sign on Tuesday 29 December at 10:00 here in Cirencester. Two of my staff will act as witnesses.\n\nOne thing I must make clear. Until the new will is signed, your 2019 will stands, and it leaves everything in equal halves to Clara and Rupert.\n\nBest wishes,\nDaniel', at: '2026-12-20T15:00:00', folder: 'archive' },
      { id: 'mail-parcel', from: 'updates@parcelly.example', to: ED, subject: 'Delivered: your parcel from Grand Gambit Chess Co.', body: 'Your parcel was delivered to the front porch at 11:42. Item: tournament chess set, walnut.', at: '2026-12-21T11:43:00', folder: 'inbox' },
      { id: 'mail-marlow', from: 'j.ferris@marlowoak.example', to: ED, subject: 'Viewing on 4 January', body: 'Dear Mr Hale,\n\nThank you for your call. We are very interested in acquiring Hale & Sons Joinery and look forward to visiting the workshop on 4 January.\n\nJudith Ferris\nMarlow Oak Ltd', at: '2026-12-21T16:20:00', folder: 'inbox' },
      { id: 'mail-kids', from: ED, to: `${CL}, ${RU}`, subject: 'After Christmas', body: "Clara, Rupert,\n\nI've asked Daniel to change my will, and I'm seeing him on the 29th. Rupert, you know why.\n\nWe will talk about it properly, with Daniel in the room, after Christmas. Until then I would like one quiet Christmas with my family.\n\nDad", at: '2026-12-22T07:50:00', folder: 'sent' },
      { id: 'mail-frank', from: 'frank.doyle@quillmail.example', to: ED, subject: 'Happy Christmas from Frank and Maureen', body: 'An e-card for you, since you never put the paper ones up. Love to the whole clan. F & M', at: '2026-12-23T09:00:00', folder: 'inbox' },
    ],

    searches: [
      { id: 'srch-eh-1218a', query: 'how to see who has logged into a business bank account', at: '2026-12-18T10:05:00' },
      { id: 'srch-eh-1218b', query: 'son taking money from the family business what to do', at: '2026-12-18T22:40:00' },
      { id: 'srch-eh-1219', query: 'changing a will to leave out one child UK', at: '2026-12-19T10:20:00' },
      { id: 'srch-eh-1220', query: 'how long does it take to sign a new will', at: '2026-12-20T16:15:00' },
      { id: 'srch-eh-1221', query: 'loose cellar step repair cost', at: '2026-12-21T12:30:00' },
      { id: 'srch-eh-1222', query: 'how to tell your children about a new will', at: '2026-12-22T07:20:00' },
      { id: 'srch-eh-1224a', query: 'chess openings to surprise a teenager', at: '2026-12-24T15:10:00' },
      { id: 'srch-eh-1224b', query: 'how to talk to your son about money without shouting', at: '2026-12-24T23:31:00' },
    ],
    calendar: [
      { id: 'cal-surgery', title: 'Dr Okoye, blood pressure', start: '2026-12-21T09:20:00', end: '2026-12-21T09:40:00', place: 'Ashcombe Surgery' },
      { id: 'cal-grave', title: 'Flowers for Margaret', start: '2026-12-23T11:00:00', end: '2026-12-23T12:00:00', place: "St Mary's churchyard" },
      { id: 'cal-dinner', title: 'Christmas Eve dinner', start: '2026-12-24T19:00:00', end: '2026-12-24T22:00:00', place: 'Holloway House' },
      { id: 'cal-lunch', title: 'Christmas lunch', start: '2026-12-25T13:00:00', end: '2026-12-25T16:00:00', place: 'Holloway House' },
      { id: 'cal-frank', title: 'Boxing Day pint, Frank', start: '2026-12-26T12:30:00', end: '2026-12-26T14:00:00', place: 'The Plough Inn' },
      { id: 'cal-will', title: 'Daniel W. Sign new will', start: '2026-12-29T10:00:00', end: '2026-12-29T11:00:00', place: 'Whitcombe & Lowe, Cirencester' },
      { id: 'cal-marlow', title: 'Marlow Oak viewing the workshop', start: '2027-01-04T11:00:00', end: '2027-01-04T12:30:00', place: 'Hale & Sons Joinery' },
    ],
  },

  puzzles: [
    {
      id: 'p1', kind: 'lie',
      prompt: 'Clara lied about where someone was that night. Pick the false statement, then the proof.',
      answer: 'st-pub',
      acceptedProof: ['msg-ru-2312', 'msg-ru-2337'],
    },
    {
      id: 'p2', kind: 'question',
      prompt: 'When did Edmund fall down the cellar steps?',
      options: [
        { id: 'a', text: 'Around 22:30, soon after saying goodnight' },
        { id: 'b', text: 'Between 23:37 and 23:44' },
        { id: 'c', text: 'Around 00:15, after Priya stopped hearing from him' },
        { id: 'd', text: 'Just before 06:50, when Clara found him' },
      ],
      answer: 'b',
      acceptedProof: ['msg-th-2344', 'msg-ru-2337'],
    },
    {
      id: 'p3', kind: 'question',
      prompt: 'What had Edmund found out about the family business?',
      options: [
        { id: 'a', text: 'It was close to bankruptcy' },
        { id: 'b', text: "£48,000 had been moved to Rupert using Edmund's login" },
        { id: 'c', text: 'Priya had been paid twice by mistake' },
        { id: 'd', text: 'The buyer was pulling out' },
      ],
      answer: 'b',
      acceptedProof: ['mail-fs'],
    },
    {
      id: 'p4', kind: 'question',
      prompt: 'What was Edmund going to do on 29 December?',
      options: [
        { id: 'a', text: 'Sell the business' },
        { id: 'b', text: 'Sign a new will' },
        { id: 'c', text: "Hold a memorial for Margaret" },
        { id: 'd', text: 'Go into hospital' },
      ],
      answer: 'b',
      acceptedProof: ['cal-will', 'mail-dw-reply', 'msg-da-2012'],
    },
    {
      id: 'p5', kind: 'question',
      prompt: 'Under the new will, who would get nothing?',
      options: [
        { id: 'a', text: 'Clara' },
        { id: 'b', text: 'Rupert' },
        { id: 'c', text: 'Priya' },
        { id: 'd', text: 'Theo' },
      ],
      answer: 'b',
      acceptedProof: ['mail-dw-sent'],
    },
    {
      id: 'p6', kind: 'lie',
      prompt: 'Clara lied about what the family knew. Pick the false statement, then the proof.',
      answer: 'st-will',
      acceptedProof: ['msg-cl-2209', 'mail-kids'],
    },
    {
      id: 'p7', kind: 'question',
      prompt: 'Edmund paid Priya £2,000 the day before Christmas Eve. What was it for?',
      options: [
        { id: 'a', text: 'A loan she never paid back' },
        { id: 'b', text: 'Money to keep her quiet' },
        { id: 'c', text: 'Back pay and a Christmas bonus' },
        { id: 'd', text: 'An early share of the new will' },
      ],
      answer: 'c',
      acceptedProof: ['msg-pr-1620', 'txn-priya'],
    },
    {
      id: 'p8', kind: 'question',
      prompt: 'Who tried to talk Edmund out of a confrontation that night?',
      options: [
        { id: 'a', text: 'Clara' },
        { id: 'b', text: 'Priya' },
        { id: 'c', text: 'Daniel' },
        { id: 'd', text: 'Theo' },
      ],
      answer: 'b',
      acceptedProof: ['msg-pr-2326'],
    },
    {
      id: 'p9', kind: 'question',
      prompt: "At 23:52 Rupert texted that he was still at the Plough. Why can't that be true?",
      options: [
        { id: 'a', text: 'He had texted from the kitchen at 23:12 and was on his way to the cellar at 23:37' },
        { id: 'b', text: 'The Plough closes at ten on Christmas Eve' },
        { id: 'c', text: 'His phone was switched off all evening' },
        { id: 'd', text: 'Clara saw him asleep upstairs at eleven' },
      ],
      answer: 'a',
      acceptedProof: ['msg-ru-2337', 'msg-ru-2312'],
      unlock: { afterPuzzle: 'p1' },
    },
    {
      id: 'p10', kind: 'question',
      prompt: 'Who killed Edmund Hale, and why?',
      options: [
        { id: 'a', text: 'Rupert, so his father died before the new will could cut him out' },
        { id: 'b', text: 'Priya, for the £50,000 in the new will' },
        { id: 'c', text: "Clara, to keep her brother's secret" },
        { id: 'd', text: 'Nobody. He slipped on the loose step.' },
      ],
      answer: 'a',
      acceptedProof: ['mail-dw-reply'],
      unlock: { afterPuzzle: 'p9' },
    },
  ],

  reveal: {
    summary:
      "Rupert Hale killed his father.\n\nSince August, Rupert had quietly moved £48,000 out of Hale & Sons using Edmund's own login to cover his debts. When the accountants found it, Edmund told Daniel Whitcombe to write a new will that left Rupert nothing, to be signed on 29 December. Until then, the 2019 will still left Rupert half of everything. Rupert only needed his father to die before the 29th.\n\nOn Christmas Eve Rupert came home from the Plough at 23:12. Priya begged Edmund to wait, but he would not pretend through Christmas lunch, and he asked Rupert to meet him in the cellar where the house would not hear. Rupert pushed him down the steps at about 23:40. Theo heard the crash at 23:44 and thought it was his uncle being clumsy.\n\nAt 23:52 Rupert sent his father's phone a message pretending he was still at the pub. In the morning he asked Clara to back up the story. Clara lied to protect her little brother. She knew about the will, but she never believed he could hurt anyone.\n\nThe loose step was only ever a loose step.",
    timeline: [
      '18 Dec, 09:12. The accountants report £48,000 moved to Rupert.',
      "19 Dec, 11:30. Edmund tells Daniel: Rupert is to receive nothing.",
      '20 Dec, 15:00. Daniel: until it is signed, the 2019 will stands.',
      '22 Dec, 07:50. Edmund emails Clara and Rupert about the will.',
      '24 Dec, 23:12. Rupert is back home, in the kitchen.',
      '24 Dec, 23:26. Priya begs Edmund to wait for Daniel.',
      '24 Dec, 23:36. Edmund asks Rupert to meet him in the cellar.',
      '24 Dec, 23:37. Rupert: Coming down.',
      '24 Dec, 23:44. Theo hears a crash downstairs.',
      '24 Dec, 23:52. Rupert texts a false alibi from inside the house.',
      '25 Dec, 06:50. Clara finds her father at the foot of the cellar steps.',
    ],
  },
};
