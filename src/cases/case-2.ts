import type { CaseFile } from './types';

/**
 * Case 2: The Empty Red Bag.
 * Lagos, Nigeria, Christmas Day 2026. Witness role: hiding something unrelated
 * (Ada secretly left law school to DJ, and lies about where she was and about fighting with her mother).
 * Truth: Tunde Bakare, Ngozi's business partner, forged her signature on a ₦45 million loan.
 * She was taking it to the bank's fraud team on 28 December. On Christmas Day he took the two
 * adrenaline pens from her red handbag at 14:22 and stirred groundnut paste into the pepper soup
 * he served her himself. She died of anaphylaxis just before 16:00.
 */
const IMG = '/cases/case-2';
const NG = 'ngozi@ngozistable.example';
const IF = 'ifeoma@nwosu-chambers.example';

export const case2: CaseFile = {
  id: 'case-2',
  number: 2,
  title: 'The Empty Red Bag',
  hook: 'Ngozi Eze hosted Christmas lunch for the people she trusted most. Before the video call with her son, she was dead.',
  releaseDate: '2026-12-23',
  setting: { country: 'Nigeria', locale: 'en-NG', currency: 'NGN' },
  answerMode: 'options',
  witness: { personId: 'per-ada', role: 'hiding' },
  victim: { name: 'Ngozi Eze', phoneOwnerLabel: "Ngozi's phone" },

  people: [
    { id: 'per-ada', name: 'Adaeze Eze', relation: 'Daughter', bio: '24. Ada. Meant to be in her final year of law school. Lives at home in Lekki with her mother.', avatar: '', favourite: true },
    { id: 'per-kelechi', name: 'Kelechi Eze', relation: 'Son', bio: '29. A nurse in Houston. Calls home every Sunday and every Christmas.', avatar: '', favourite: true },
    { id: 'per-chioma', name: 'Chioma Obi', relation: 'Younger sister', bio: '51. A secondary school vice principal. Never misses a church vigil and never misses gossip.', avatar: '', favourite: true },
    { id: 'per-tunde', name: 'Tunde Bakare', relation: 'Business partner', bio: "49. Co-founded Ngozi's Table with her twenty years ago. Runs the money side. Famous for his pepper soup.", avatar: '' },
    { id: 'per-bisi', name: 'Bisi Lawal', relation: 'Kitchen manager', bio: "38. Runs the Ngozi's Table kitchen and store in Yaba. Writes everything down.", avatar: '' },
    { id: 'per-ifeoma', name: 'Ifeoma Nwosu', relation: 'Lawyer and friend', bio: "Barrister, Nwosu Chambers, Ikoyi. Ngozi's friend since secondary school.", avatar: '' },
    { id: 'per-femi', name: 'Femi Adeleke', relation: "Ada's boyfriend", bio: '26. A sound engineer. Polite, nervous around Ngozi, always early.', avatar: '' },
  ],

  chat: {
    start: 'c1',
    nodes: [
      { id: 'c1', from: 'witness', text: "Good evening. Barrister Ifeoma Nwosu gave me this number. She said you look at the things the police don't have time for.", next: 'c2' },
      { id: 'c2', from: 'witness', text: "I'm Adaeze Eze. Ada. My mother, Ngozi, died today. Christmas Day.", freeChoice: 0, choices: [
        { label: "I'm so sorry, Ada. What happened?", next: 'pa' },
        { label: 'Why did her lawyer send you to me?', next: 'pb' },
      ] },
      { id: 'pa', from: 'player', text: "I'm so sorry, Ada. What happened?", next: 'c3a' },
      { id: 'c3a', from: 'witness', text: 'She started struggling to breathe just before four, at the table. Her lips, her face, everything swelled.', statementId: 'st-time', next: 'c4' },
      { id: 'pb', from: 'player', text: 'Why did her lawyer send you to me?', next: 'c3b' },
      { id: 'c3b', from: 'witness', text: "Because the police took one look and said allergic reaction, Merry Christmas. Aunty Ifeoma says it's not that simple.", next: 'c3b2' },
      { id: 'c3b2', from: 'witness', text: 'She started struggling to breathe just before four, at the table.', statementId: 'st-time', next: 'c4' },
      { id: 'c4', from: 'witness', text: 'Mum had a serious groundnut allergy. Everybody knew. We never cook with groundnut in this house.', statementId: 'st-allergy', next: 'c5' },
      { id: 'c5', from: 'witness', text: 'She always kept two pens in her red handbag. When we ran to the bag, there was nothing in it but her purse.', statementId: 'st-pens', freeChoice: 0, choices: [
        { label: 'Who was at lunch?', next: 'pc' },
        { label: 'Where were you last night?', next: 'pd' },
      ] },
      { id: 'pc', from: 'player', text: 'Who was at lunch?', next: 'c6c' },
      { id: 'c6c', from: 'witness', text: "Me, my boyfriend Femi, Aunty Chioma, and Uncle Tunde, Mum's business partner. Five of us with Mum.", statementId: 'st-guests', next: 'c7c' },
      { id: 'c7c', from: 'witness', text: 'Last night I was at the vigil at church with Aunty Chioma, till about one. Then home to help Mum cook.', statementId: 'st-church', next: 'c8' },
      { id: 'pd', from: 'player', text: 'Where were you last night?', next: 'c6d' },
      { id: 'c6d', from: 'witness', text: 'At church. I was at the vigil with Aunty Chioma till about one. Then home to help Mum cook.', statementId: 'st-church', next: 'c7d' },
      { id: 'c7d', from: 'witness', text: "Today it was me, my boyfriend Femi, Aunty Chioma, and Uncle Tunde, Mum's business partner. Five of us with Mum.", statementId: 'st-guests', next: 'c8' },
      { id: 'c8', from: 'witness', text: "Uncle Tunde served her pepper soup himself. He always makes it special for her. He's like family.", statementId: 'st-soup', next: 'c9' },
      { id: 'c9', from: 'witness', text: 'Kelechi was meant to video call at four. He called and called.', freeChoice: 0, choices: [
        { label: 'How were things between you and your mum?', next: 'pe' },
        { label: 'Was anything worrying her?', next: 'pf' },
      ] },
      { id: 'pe', from: 'player', text: 'How were things between you and your mum?', next: 'c10e' },
      { id: 'c10e', from: 'witness', text: 'Mum and I were fine. No fights, nothing. Ask anyone.', statementId: 'st-fine', next: 'c11' },
      { id: 'pf', from: 'player', text: 'Was anything worrying her?', next: 'c10f' },
      { id: 'c10f', from: 'witness', text: 'Work. Always work. But if you are asking about me, Mum and I were fine. No fights, nothing.', statementId: 'st-fine', next: 'c11' },
      { id: 'c11', from: 'witness', text: 'Aunty Ifeoma is bringing you her phone. Mum never locked anything from me.', next: 'c12' },
      { id: 'c12', from: 'witness', text: "Please find out what happened. I can't stop seeing that empty bag.", end: true },

      { id: 'f1', from: 'witness', text: "Okay. I wasn't at church. I was playing a set at Club Ivory. I left law school in September and I've been DJing.", next: 'f1b' },
      { id: 'f1b', from: 'witness', text: "I didn't want you thinking I was hiding something worse. I got home at two and slept. That's all it was." },

      { id: 'f2', from: 'witness', text: 'We did fight. About school, about the club. But she came round. She sent me money for equipment on the 23rd.', next: 'f2b' },
      { id: 'f2b', from: 'witness', text: 'The last thing she told me was to finish what I start. I am trying.' },
    ],
    afterCaught: [
      { puzzleId: 'p1', nodeId: 'f1' },
      { puzzleId: 'p6', nodeId: 'f2' },
    ],
  },

  phone: {
    threads: [
      { id: 'thr-tunde', personId: 'per-tunde', messages: [
        { id: 'msg-tu-1218a', from: 'me', text: 'Tunde, Lagoon Citizens Bank called me. What is this loan?', at: '2026-12-18T08:40:00' },
        { id: 'msg-tu-1218b', from: 'per-tunde', text: "It's a working capital facility, Ngozi. I mentioned it in November. Relax.", at: '2026-12-18T09:02:00' },
        { id: 'msg-tu-1218c', from: 'me', text: 'I have the papers in front of me. That is not my signature. I have never signed anything for ₦45 million.', at: '2026-12-18T21:15:00' },
        { id: 'msg-tu-1218d', from: 'per-tunde', text: "Please. Let me explain after Christmas. Don't involve anybody yet.", at: '2026-12-18T21:40:00' },
        { id: 'msg-tu-1221a', from: 'me', text: "I've spoken to Ifeoma. We meet the bank on the 28th. You can explain there.", at: '2026-12-21T10:31:00' },
        { id: 'msg-tu-1221b', from: 'per-tunde', text: "Understood. Can we at least have a peaceful Christmas? I'll still bring the pepper soup.", at: '2026-12-21T10:58:00' },
        { id: 'msg-tu-1224a', from: 'me', text: 'Remember: NO groundnut. Not in the soup, not near my plate.', at: '2026-12-24T19:12:00' },
        { id: 'msg-tu-1224b', from: 'per-tunde', text: "Ngozi, I've known you twenty years. No groundnut in anything I'm bringing. I know.", at: '2026-12-24T19:20:00' },
        { id: 'msg-tu-1328', from: 'per-tunde', text: 'Outside. Open the gate.', at: '2026-12-25T13:28:00' },
      ] },
      { id: 'thr-bisi', personId: 'per-bisi', messages: [
        { id: 'msg-bi-1222', from: 'per-bisi', text: 'Ma, all Christmas orders delivered. Store log updated like you said.', at: '2026-12-22T16:00:00' },
        { id: 'msg-bi-1041', from: 'per-bisi', text: "Ma, Mr Tunde came to the store this morning and took a tub of groundnut paste. He said it's for his house. I wrote it in the log. Just so you know, since you said to log everything now.", at: '2026-12-24T10:41:00' },
        { id: 'msg-bi-1102', from: 'me', text: 'Thank you Bisi. Merry Christmas. Go home and rest.', at: '2026-12-24T11:02:00' },
      ] },
      { id: 'thr-ada', personId: 'per-ada', messages: [
        { id: 'msg-ad-1220', from: 'me', text: 'Chioma sent me a video. Club Ivory. That was you behind the decks?', at: '2026-12-20T23:10:00' },
        { id: 'msg-ad-1221a', from: 'per-ada', text: 'Mummy I can explain.', at: '2026-12-21T00:02:00' },
        { id: 'msg-ad-1221b', from: 'me', text: 'You left law school in September and told me nothing. A whole semester of fees, Ada.', at: '2026-12-21T08:15:00' },
        { id: 'msg-ad-1221c', from: 'per-ada', text: "Because I knew you'd react like this. This is what I'm good at.", at: '2026-12-21T08:30:00' },
        { id: 'msg-ad-1222', from: 'me', text: "I watched the video again. You are good. We will talk properly after Christmas. I'm not angry. I'm hurt.", at: '2026-12-22T22:00:00' },
        { id: 'msg-ad-1223a', from: 'me', text: "I've sent you something. For your equipment. Go and be great, but finish what you start this time.", at: '2026-12-23T09:10:00' },
        { id: 'msg-ad-1223b', from: 'per-ada', text: "Mummy. I'm crying. Thank you.", at: '2026-12-23T09:31:00' },
        { id: 'msg-ad-2350', from: 'me', text: 'Ivory again? On Christmas Eve? Be home before 3.', at: '2026-12-24T23:50:00' },
        { id: 'msg-ad-2352', from: 'per-ada', text: 'Sorry Mummy. Last one this year, I promise. Home by 2.', at: '2026-12-24T23:52:00' },
        { id: 'msg-ad-1250', from: 'me', text: 'The pharmacy delivered my new pens yesterday. Both are in my red bag on the hallway chair. Remind me to show Femi how to use them.', at: '2026-12-25T12:50:00' },
      ] },
      { id: 'thr-chioma', personId: 'per-chioma', messages: [
        { id: 'msg-ch-1220', from: 'per-chioma', text: 'Ngozi, is this not your daughter at Club Ivory?? Somebody sent me this video.', at: '2026-12-20T22:48:00' },
        { id: 'msg-ch-2340', from: 'per-chioma', text: "Ada didn't come to vigil o. Her story says she's playing at Ivory tonight. Don't shout at her on Christmas.", at: '2026-12-24T23:40:00' },
        { id: 'msg-ch-1100', from: 'per-chioma', text: "Coming at 1. I'm bringing the moi moi. Groundnut-free kitchen, I know, I know.", at: '2026-12-25T11:00:00' },
      ] },
      { id: 'thr-ifeoma', personId: 'per-ifeoma', messages: [
        { id: 'msg-if-1219', from: 'per-ifeoma', text: "I've seen the copies. That signature doesn't match a single one of your specimens. We report it before the bank does anything else.", at: '2026-12-19T17:20:00' },
        { id: 'msg-if-1020', from: 'per-ifeoma', text: 'Confirmed: Monday 28th, 11am, Lagoon Citizens Bank head office, with Mr Okonkwo from their fraud team. Bring the originals.', at: '2026-12-21T10:20:00' },
        { id: 'msg-if-1025', from: 'me', text: "I'll be there. I've told Tunde he can explain himself there.", at: '2026-12-21T10:25:00' },
        { id: 'msg-if-1026', from: 'per-ifeoma', text: 'You told him? Ngozi, I wish you had not.', at: '2026-12-21T10:26:00' },
      ] },
      { id: 'thr-femi', personId: 'per-femi', messages: [
        { id: 'msg-fe-0900', from: 'per-femi', text: 'Merry Christmas Ma! What can I bring?', at: '2026-12-25T09:00:00' },
        { id: 'msg-fe-0912', from: 'me', text: 'Just yourself and ice. Plenty of ice.', at: '2026-12-25T09:12:00' },
      ] },
      { id: 'thr-kelechi', personId: 'per-kelechi', messages: [
        { id: 'msg-ke-0800', from: 'per-kelechi', text: 'Merry Christmas Mum! Video call at 4 your time? I want to see everybody.', at: '2026-12-25T08:00:00' },
        { id: 'msg-ke-0815', from: 'me', text: 'Four o clock. Wear something nice, your aunty will screenshot it.', at: '2026-12-25T08:15:00' },
        { id: 'msg-ke-1606', from: 'per-kelechi', text: 'Mum? Nobody is picking up. Is everything ok?', at: '2026-12-25T16:06:00' },
      ] },
    ],

    photos: [
      { id: 'pho-ivory', src: `${IMG}/ivory.svg`, caption: 'Saved from Chioma: Club Ivory', at: '2026-12-20T22:49:00', place: 'Club Ivory, Victoria Island' },
      { id: 'pho-table', src: `${IMG}/table.svg`, caption: 'Table ready. Twelve years hosting and still nervous.', at: '2026-12-25T12:30:00', place: 'Home, Lekki Phase 1' },
      { id: 'pho-door', src: `${IMG}/door.svg`, caption: 'Front door camera: visitor at the gate', at: '2026-12-25T13:31:00', place: 'Front door camera, Lekki Phase 1' },
      { id: 'pho-hall', src: `${IMG}/hall.svg`, caption: 'Hallway camera: motion near the coat chair. One person, blue clothing.', at: '2026-12-25T14:22:00', place: 'Hallway camera, Lekki Phase 1' },
      { id: 'pho-soup', src: `${IMG}/soup.svg`, caption: "Tunde's pepper soup, made special for me", at: '2026-12-25T15:12:00', place: 'Home, Lekki Phase 1' },
      { id: 'pho-group', src: `${IMG}/group.svg`, caption: 'Kelechi, we missed you! Tunde in his blue agbada as usual, Chioma in gold, Femi trying.', at: '2026-12-25T15:30:00', place: 'Home, Lekki Phase 1' },
    ],

    calls: [
      { id: 'call-tu-1218', personId: 'per-tunde', direction: 'in', at: '2026-12-18T20:02:00', durationSec: 734 },
      { id: 'call-if-1219', personId: 'per-ifeoma', direction: 'out', at: '2026-12-19T16:40:00', durationSec: 1510 },
      { id: 'call-ch-1220', personId: 'per-chioma', direction: 'in', at: '2026-12-20T22:55:00', durationSec: 402 },
      { id: 'call-ad-1224', personId: 'per-ada', direction: 'out', at: '2026-12-24T23:47:00', durationSec: 0 },
      { id: 'call-bi-1224', personId: 'per-bisi', direction: 'out', at: '2026-12-24T11:05:00', durationSec: 96 },
      { id: 'call-ch-1225', personId: 'per-chioma', direction: 'in', at: '2026-12-25T10:30:00', durationSec: 211 },
      { id: 'call-ke-1601', personId: 'per-kelechi', direction: 'missed', at: '2026-12-25T16:01:00', durationSec: 0 },
      { id: 'call-ke-1604', personId: 'per-kelechi', direction: 'missed', at: '2026-12-25T16:04:00', durationSec: 0 },
    ],

    bank: {
      bankName: 'Eko Heritage Bank',
      accountName: 'NGOZI A. EZE, SAVINGS',
      balance: 6214380,
      txns: [
        { id: 'txn-fees', counterparty: 'Lagos Coastal University', amount: -950000, at: '2026-09-15T10:12:00', note: "Ada, first semester fees" },
        { id: 'txn-salary', counterparty: "Ngozi's Table Ltd", amount: 1500000, at: '2026-12-01T07:00:00', note: 'December salary' },
        { id: 'txn-chioma', counterparty: 'Chioma Obi', amount: -200000, at: '2026-12-15T12:30:00', note: "For the children's school things" },
        { id: 'txn-church', counterparty: "St Jude's Parish, Lekki", amount: -50000, at: '2026-12-20T09:40:00', note: 'Christmas offering' },
        { id: 'txn-ada', counterparty: 'Adaeze Eze', amount: -800000, at: '2026-12-23T09:08:00', note: 'Equipment. Be great.' },
        { id: 'txn-market', counterparty: 'Lekki Fresh Market', amount: -146000, at: '2026-12-23T15:20:00' },
        { id: 'txn-pharm', counterparty: 'Bluewell Pharmacy', amount: -38500, at: '2026-12-24T08:40:00', note: 'Adrenaline pens x2' },
        { id: 'txn-drinks', counterparty: 'Palmgrove Drinks Depot', amount: -64000, at: '2026-12-24T16:10:00' },
      ],
    },

    mail: [
      { id: 'mail-orders', from: 'orders@ngozistable.example', to: NG, subject: 'Christmas orders: final count', body: 'Total Christmas orders: 312 trays.\nAll delivered by 22 December.\n\nWell done, team.', at: '2026-12-22T17:00:00', folder: 'inbox' },
      { id: 'mail-loan', from: 'facilities@lagooncitizens.example', to: NG, subject: 'Facility LCB/2026/4471: first repayment due', body: "Dear Mrs Eze,\n\nThis is a reminder that the first repayment on the working capital facility of ₦45,000,000 granted to Ngozi's Table Ltd on 3 November 2026 is due on 15 January 2027.\n\nThe facility was signed by both directors, Mrs Ngozi Eze and Mr Tunde Bakare, and the funds were paid to the account nominated by Mr Bakare.\n\nLagoon Citizens Bank, Facilities Team", at: '2026-12-17T14:05:00', folder: 'archive' },
      { id: 'mail-ifeoma', from: NG, to: IF, subject: 'The loan', body: "Ifeoma,\n\nThe bank papers are attached. I did not sign them. Only Tunde could have done this. The money went to an account he chose.\n\nAfter Christmas I want him out of the company and I want the police told. Twenty years, Ifeoma.\n\nNgozi", at: '2026-12-19T18:02:00', folder: 'sent' },
      { id: 'mail-pharm', from: 'delivery@bluewellpharmacy.example', to: NG, subject: 'Delivered: your adrenaline auto-injectors (2)', body: 'Dear Mrs Eze,\n\nYour prescription of two adrenaline auto-injectors was delivered at 08:58 today and signed for by the household.\n\nPlease keep at least one with you at all times, and make sure the people around you know how to use it.\n\nBluewell Pharmacy, Lekki', at: '2026-12-24T09:12:00', folder: 'inbox' },
      { id: 'mail-parish', from: 'office@stjudeslekki.example', to: NG, subject: 'Christmas Eve vigil: 10pm', body: 'Dear parishioners,\n\nThe Christmas Eve vigil begins at 10pm and ends after midnight Mass. The choir would be grateful for your prayers and your patience.', at: '2026-12-21T07:00:00', folder: 'inbox' },
      { id: 'mail-hamper', from: 'hello@palmgrove.example', to: NG, subject: 'Your drinks order is on its way', body: 'Your order of zobo concentrate, malt and sparkling water left our depot at 16:30.', at: '2026-12-24T16:31:00', folder: 'inbox' },
    ],

    calendar: [
      { id: 'cal-orders', title: 'Last Christmas orders out', start: '2026-12-22T08:00:00', end: '2026-12-22T16:00:00', place: "Ngozi's Table kitchen, Yaba" },
      { id: 'cal-vigil', title: 'Vigil, St Jude\'s', start: '2026-12-24T22:00:00', end: '2026-12-25T01:00:00', place: "St Jude's Parish, Lekki" },
      { id: 'cal-lunch', title: 'Christmas lunch at home', start: '2026-12-25T13:00:00', end: '2026-12-25T18:00:00', place: 'Home, Lekki Phase 1' },
      { id: 'cal-kelechi', title: 'Video call, Kelechi', start: '2026-12-25T16:00:00', end: '2026-12-25T16:30:00' },
      { id: 'cal-bank', title: 'Bank fraud team with Ifeoma. Bring originals.', start: '2026-12-28T11:00:00', end: '2026-12-28T12:30:00', place: 'Lagoon Citizens Bank, Marina' },
      { id: 'cal-board', title: "Ngozi's Table board: Tunde", start: '2027-01-05T10:00:00', end: '2027-01-05T12:00:00', place: 'Nwosu Chambers, Ikoyi' },
    ],
  },

  puzzles: [
    {
      id: 'p1', kind: 'lie',
      prompt: 'Ada lied about where she was on Christmas Eve. Pick the false statement, then the proof.',
      answer: 'st-church',
      acceptedProof: ['msg-ch-2340', 'msg-ad-2350', 'msg-ad-2352'],
    },
    {
      id: 'p2', kind: 'question',
      prompt: "What was in Ngozi's red handbag on Christmas morning?",
      options: [
        { id: 'a', text: 'Only her purse and car keys' },
        { id: 'b', text: 'Two new adrenaline pens' },
        { id: 'c', text: 'The original loan papers' },
        { id: 'd', text: "Ada's DJ money" },
      ],
      answer: 'b',
      acceptedProof: ['msg-ad-1250'],
    },
    {
      id: 'p3', kind: 'question',
      prompt: 'Who did the hallway camera catch beside the red bag at 14:22?',
      options: [
        { id: 'a', text: 'Ada' },
        { id: 'b', text: 'Chioma' },
        { id: 'c', text: 'Tunde' },
        { id: 'd', text: 'Femi' },
      ],
      answer: 'c',
      acceptedProof: ['pho-hall', 'pho-group'],
    },
    {
      id: 'p4', kind: 'question',
      prompt: 'What had Ngozi found out about the business?',
      options: [
        { id: 'a', text: 'A ₦45 million loan had been signed with her forged signature' },
        { id: 'b', text: 'Bisi had been stealing from the store' },
        { id: 'c', text: 'Tunde was selling the company without her' },
        { id: 'd', text: 'Ada had borrowed from the company account' },
      ],
      answer: 'a',
      acceptedProof: ['mail-loan', 'msg-tu-1218c', 'mail-ifeoma', 'msg-if-1219'],
    },
    {
      id: 'p5', kind: 'question',
      prompt: 'What was going to happen on 28 December?',
      options: [
        { id: 'a', text: 'Tunde was going to buy Ngozi out' },
        { id: 'b', text: "Ngozi and her lawyer would take the loan to the bank's fraud team" },
        { id: 'c', text: 'Ada was going back to law school' },
        { id: 'd', text: 'Kelechi was flying home' },
      ],
      answer: 'b',
      acceptedProof: ['cal-bank', 'msg-if-1020'],
    },
    {
      id: 'p6', kind: 'lie',
      prompt: 'Ada lied about her mother. Pick the false statement, then the proof.',
      answer: 'st-fine',
      acceptedProof: ['msg-ad-1221b', 'msg-ad-1221c', 'msg-ad-1220', 'msg-ad-1222'],
    },
    {
      id: 'p7', kind: 'question',
      prompt: 'Why did Ngozi send Ada ₦800,000 on 23 December?',
      options: [
        { id: 'a', text: 'To pay back the wasted school fees' },
        { id: 'b', text: 'A loan Ada had to repay' },
        { id: 'c', text: 'To buy DJ equipment' },
        { id: 'd', text: 'To keep her quiet about the loan' },
      ],
      answer: 'c',
      acceptedProof: ['msg-ad-1223a', 'txn-ada'],
    },
    {
      id: 'p8', kind: 'question',
      prompt: 'What did Bisi warn Ngozi about on Christmas Eve?',
      options: [
        { id: 'a', text: 'Tunde took groundnut paste from the company store' },
        { id: 'b', text: 'The pharmacy delivery was late' },
        { id: 'c', text: 'Tunde asked for the store keys' },
        { id: 'd', text: 'Chioma had cancelled her moi moi order' },
      ],
      answer: 'a',
      acceptedProof: ['msg-bi-1041'],
    },
    {
      id: 'p9', kind: 'question',
      prompt: 'Tunde swore nothing he brought had groundnut in it. What did Ngozi eat that he made and served only to her?',
      options: [
        { id: 'a', text: "Chioma's moi moi" },
        { id: 'b', text: 'The jollof everyone shared' },
        { id: 'c', text: "Tunde's pepper soup" },
        { id: 'd', text: "Femi's zobo" },
      ],
      answer: 'c',
      acceptedProof: ['pho-soup', 'msg-tu-1221b'],
      unlock: { afterPuzzle: 'p3' },
    },
    {
      id: 'p10', kind: 'question',
      prompt: 'Who killed Ngozi Eze, and why?',
      options: [
        { id: 'a', text: 'Ada, after their fight about law school' },
        { id: 'b', text: 'Tunde, to stop her taking the forged loan to the bank on the 28th' },
        { id: 'c', text: 'Chioma, for her share of the house' },
        { id: 'd', text: 'Nobody. Groundnut got into the shared food by accident.' },
      ],
      answer: 'b',
      acceptedProof: ['msg-bi-1041', 'pho-hall', 'msg-if-1026', 'mail-ifeoma'],
      unlock: { afterPuzzle: 'p9' },
    },
  ],

  reveal: {
    summary:
      "Tunde Bakare killed Ngozi Eze.\n\nIn November Tunde took out a ₦45 million loan in the company's name and forged Ngozi's signature on it. The money went to an account he controlled. When the bank's reminder reached Ngozi on 17 December, she knew at once. On the 21st she told him she would meet the bank's fraud team with her lawyer on the 28th. Ifeoma wished she had kept that to herself.\n\nOn Christmas Eve morning Tunde took a tub of groundnut paste from the company store. Bisi logged it. That evening he promised Ngozi there would be no groundnut in anything he brought.\n\nOn Christmas Day he arrived at 13:31. At 14:22 the hallway camera caught a man in blue at the coat chair, where Ngozi's red bag sat with the two adrenaline pens delivered the day before. He served her his pepper soup himself. Just before four she could not breathe, and the bag was empty.\n\nAda lied to you about the club and about the fight with her mother. She was ashamed, not guilty. Her mother had already forgiven her.",
    timeline: [
      '3 Nov. A ₦45 million loan is signed in Ngozi\'s name.',
      "17 Dec, 14:05. The bank's repayment reminder reaches Ngozi.",
      '18 Dec, 21:15. Ngozi to Tunde: that is not my signature.',
      '21 Dec, 10:31. Ngozi tells Tunde about the meeting on the 28th.',
      '24 Dec, 08:58. Two adrenaline pens are delivered.',
      '24 Dec, 10:41. Bisi: Tunde took groundnut paste from the store.',
      '24 Dec, 23:40. Chioma: Ada is at Club Ivory, not at the vigil.',
      '25 Dec, 12:50. Ngozi: both pens are in my red bag.',
      '25 Dec, 13:31. Tunde arrives.',
      '25 Dec, 14:22. The hallway camera catches a man in blue at the coat chair.',
      "25 Dec, 15:12. Ngozi photographs Tunde's pepper soup.",
      '25 Dec, just before 16:00. Ngozi cannot breathe. The bag is empty.',
    ],
  },
};
