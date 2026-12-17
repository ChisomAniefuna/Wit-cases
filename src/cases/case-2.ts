import type { CaseFile } from './types';

/**
 * Case 2: The Empty Red Bag.
 * Oak Park, Chicago, United States, Christmas Day 2026. Witness role: hiding something unrelated
 * (Tessa secretly left law school to DJ, and lies about where she was and about fighting with her mother).
 * Truth: Greg Halvorsen, Carol's business partner, forged her signature on a $450,000 loan.
 * She was taking it to the bank's fraud team on 28 December. On Christmas Day he took the two
 * epinephrine pens from her red handbag at 14:22 and stirred peanut butter into the chili
 * he served her himself. She died of anaphylaxis just before 16:00.
 */
const IMG = '/cases/case-2';
const CB = 'carol@brennanskitchen.example';
const DO = 'danielle@okaforlaw.example';

export const case2: CaseFile = {
  id: 'case-2',
  number: 2,
  title: 'The Empty Red Bag',
  hook: 'Carol Brennan hosted Christmas lunch for the people she trusted most. Before the video call with her son, she was dead.',
  releaseDate: '2026-12-23',
  setting: { country: 'United States', locale: 'en-US', currency: 'USD' },
  answerMode: 'options',
  witness: { personId: 'per-tessa', role: 'hiding' },
  victim: { name: 'Carol Brennan', phoneOwnerLabel: "Carol's phone" },

  people: [
    { id: 'per-tessa', name: 'Tessa Brennan', relation: 'Daughter', bio: '24. Meant to be in her final year of law school. Lives at home in Oak Park with her mother.', avatar: '', favourite: true },
    { id: 'per-sam', name: 'Sam Brennan', relation: 'Son', bio: '29. An ER nurse in Seattle. Calls home every Sunday and every Christmas.', avatar: '', favourite: true },
    { id: 'per-linda', name: 'Linda Ortiz', relation: 'Younger sister', bio: '51. A middle school vice principal. Never misses midnight Mass and never misses gossip.', avatar: '', favourite: true },
    { id: 'per-greg', name: 'Greg Halvorsen', relation: 'Business partner', bio: "49. Co-founded Brennan's Kitchen with her twenty years ago. Runs the money side. Famous for his chili.", avatar: '' },
    { id: 'per-marisol', name: 'Marisol Vega', relation: 'Kitchen manager', bio: "38. Runs the Brennan's Kitchen commissary in Pilsen. Writes everything down.", avatar: '' },
    { id: 'per-danielle', name: 'Danielle Okafor', relation: 'Lawyer and friend', bio: "Attorney, Okafor Law, the Loop. Carol's friend since high school.", avatar: '' },
    { id: 'per-jordan', name: 'Jordan Kim', relation: "Tessa's boyfriend", bio: '26. A sound engineer. Polite, nervous around Carol, always early.', avatar: '' },
  ],

  chat: {
    start: 'c1',
    nodes: [
      { id: 'c1', from: 'witness', text: "Hi. Danielle Okafor gave me this number. She was my mom's lawyer. She said you look at the things the police don't have time for.", next: 'c2' },
      { id: 'c2', from: 'witness', text: "I'm Tessa Brennan. My mom, Carol, died today. Christmas Day.", freeChoice: 0, choices: [
        { label: "I'm so sorry, Tessa. What happened?", next: 'pa' },
        { label: 'Why did her lawyer send you to me?', next: 'pb' },
      ] },
      { id: 'pa', from: 'player', text: "I'm so sorry, Tessa. What happened?", next: 'c3a' },
      { id: 'c3a', from: 'witness', text: 'She started struggling to breathe just before four, at the table. Her lips, her face, everything swelled.', statementId: 'st-time', next: 'c4' },
      { id: 'pb', from: 'player', text: 'Why did her lawyer send you to me?', next: 'c3b' },
      { id: 'c3b', from: 'witness', text: "Because the police took one look and said allergic reaction, Merry Christmas. Danielle says it's not that simple.", next: 'c3b2' },
      { id: 'c3b2', from: 'witness', text: 'She started struggling to breathe just before four, at the table.', statementId: 'st-time', next: 'c4' },
      { id: 'c4', from: 'witness', text: 'Mom had a serious peanut allergy. Everybody knew. We never cook with peanuts in this house.', statementId: 'st-allergy', next: 'c5' },
      { id: 'c5', from: 'witness', text: 'She always kept two allergy pens in her red handbag. When we ran to the bag, there was nothing in it but her wallet.', statementId: 'st-pens', freeChoice: 0, choices: [
        { label: 'Who was at lunch?', next: 'pc' },
        { label: 'Where were you last night?', next: 'pd' },
      ] },
      { id: 'pc', from: 'player', text: 'Who was at lunch?', next: 'c6c' },
      { id: 'c6c', from: 'witness', text: "Me, my boyfriend Jordan, Aunt Linda, and Greg, Mom's business partner. Five of us with Mom.", statementId: 'st-guests', next: 'c7c' },
      { id: 'c7c', from: 'witness', text: 'Last night I was at midnight Mass with Aunt Linda, till about one. Then home to help Mom cook.', statementId: 'st-church', next: 'c8' },
      { id: 'pd', from: 'player', text: 'Where were you last night?', next: 'c6d' },
      { id: 'c6d', from: 'witness', text: 'At church. I was at midnight Mass with Aunt Linda till about one. Then home to help Mom cook.', statementId: 'st-church', next: 'c7d' },
      { id: 'c7d', from: 'witness', text: "Today it was me, my boyfriend Jordan, Aunt Linda, and Greg, Mom's business partner. Five of us with Mom.", statementId: 'st-guests', next: 'c8' },
      { id: 'c8', from: 'witness', text: "Greg served her his chili himself. He always makes a special batch for her. He's like family.", statementId: 'st-soup', next: 'c9' },
      { id: 'c9', from: 'witness', text: 'My brother Sam was supposed to video call at four. He called and called.', freeChoice: 0, choices: [
        { label: 'How were things between you and your mom?', next: 'pe' },
        { label: 'Was anything worrying her?', next: 'pf' },
      ] },
      { id: 'pe', from: 'player', text: 'How were things between you and your mom?', next: 'c10e' },
      { id: 'c10e', from: 'witness', text: 'Mom and I were fine. No fights, nothing. Ask anyone.', statementId: 'st-fine', next: 'c11' },
      { id: 'pf', from: 'player', text: 'Was anything worrying her?', next: 'c10f' },
      { id: 'c10f', from: 'witness', text: 'Work. Always work. But if you are asking about me, Mom and I were fine. No fights, nothing.', statementId: 'st-fine', next: 'c11' },
      { id: 'c11', from: 'witness', text: 'Danielle is bringing you her phone. Mom never locked anything from me.', next: 'c12' },
      { id: 'c12', from: 'witness', text: "Please find out what happened. I can't stop seeing that empty bag.", end: true },

      { id: 'f1', from: 'witness', text: "Okay. I wasn't at Mass. I was playing a set at The Copper Room. I left law school in September and I've been DJing.", next: 'f1b' },
      { id: 'f1b', from: 'witness', text: "I didn't want you thinking I was hiding something worse. I got home at two and slept. That's all it was." },

      { id: 'f2', from: 'witness', text: 'We did fight. About school, about the club. But she came around. She sent me money for equipment on the 23rd.', next: 'f2b' },
      { id: 'f2b', from: 'witness', text: 'The last thing she told me was to finish what I start. I am trying.' },
    ],
    afterCaught: [
      { puzzleId: 'p1', nodeId: 'f1' },
      { puzzleId: 'p6', nodeId: 'f2' },
    ],
  },

  phone: {
    threads: [
      { id: 'thr-greg', personId: 'per-greg', messages: [
        { id: 'msg-gr-1218a', from: 'me', text: 'Greg, Prairie Commerce Bank called me. What is this loan?', at: '2026-12-18T08:40:00' },
        { id: 'msg-gr-1218b', from: 'per-greg', text: "It's a working capital line, Carol. I mentioned it in November. Relax.", at: '2026-12-18T09:02:00' },
        { id: 'msg-gr-1218c', from: 'me', text: 'I have the papers in front of me. That is not my signature. I have never signed anything for $450,000.', at: '2026-12-18T21:15:00' },
        { id: 'msg-gr-1218d', from: 'per-greg', text: "Please. Let me explain after Christmas. Don't involve anybody yet.", at: '2026-12-18T21:40:00' },
        { id: 'msg-gr-1221a', from: 'me', text: "I've spoken to Danielle. We meet the bank on the 28th. You can explain there.", at: '2026-12-21T10:31:00' },
        { id: 'msg-gr-1221b', from: 'per-greg', text: "Understood. Can we at least have a peaceful Christmas? I'll still bring the chili.", at: '2026-12-21T10:58:00' },
        { id: 'msg-gr-1224a', from: 'me', text: 'Remember: NO peanuts. Not in the chili, not near my plate.', at: '2026-12-24T19:12:00' },
        { id: 'msg-gr-1224b', from: 'per-greg', text: "Carol, I've known you twenty years. No peanuts in anything I'm bringing. I know.", at: '2026-12-24T19:20:00' },
        { id: 'msg-gr-1328', from: 'per-greg', text: "Outside. Can't find parking, give me a minute.", at: '2026-12-25T13:28:00' },
      ] },
      { id: 'thr-marisol', personId: 'per-marisol', messages: [
        { id: 'msg-ma-1222', from: 'per-marisol', text: 'All Christmas orders delivered! Stock log updated like you said.', at: '2026-12-22T16:00:00' },
        { id: 'msg-ma-1041', from: 'per-marisol', text: "Heads up, Greg came by the commissary this morning and took a tub of peanut butter from the bakery shelf. Said it's for his house. I wrote it in the log. Just so you know, since you said to log everything now.", at: '2026-12-24T10:41:00' },
        { id: 'msg-ma-1102', from: 'me', text: 'Thank you Marisol. Merry Christmas. Go home and rest.', at: '2026-12-24T11:02:00' },
      ] },
      { id: 'thr-tessa', personId: 'per-tessa', messages: [
        { id: 'msg-te-1220', from: 'me', text: 'Linda sent me a video. The Copper Room. That was you behind the decks?', at: '2026-12-20T23:10:00' },
        { id: 'msg-te-1221a', from: 'per-tessa', text: 'Mom I can explain.', at: '2026-12-21T00:02:00' },
        { id: 'msg-te-1221b', from: 'me', text: 'You left law school in September and told me nothing. A whole semester of tuition, Tessa.', at: '2026-12-21T08:15:00' },
        { id: 'msg-te-1221c', from: 'per-tessa', text: "Because I knew you'd react like this. This is what I'm good at.", at: '2026-12-21T08:30:00' },
        { id: 'msg-te-1222', from: 'me', text: "I watched the video again. You are good. We will talk properly after Christmas. I'm not angry. I'm hurt.", at: '2026-12-22T22:00:00' },
        { id: 'msg-te-1223a', from: 'me', text: "I've sent you something. For your equipment. Go and be great, but finish what you start this time.", at: '2026-12-23T09:10:00' },
        { id: 'msg-te-1223b', from: 'per-tessa', text: "Mom. I'm crying. Thank you.", at: '2026-12-23T09:31:00' },
        { id: 'msg-te-2350', from: 'me', text: 'The Copper Room again? On Christmas Eve? Be home before 3.', at: '2026-12-24T23:50:00' },
        { id: 'msg-te-2352', from: 'per-tessa', text: 'Sorry Mom. Last one this year, I promise. Home by 2.', at: '2026-12-24T23:52:00' },
        { id: 'msg-te-1250', from: 'me', text: 'The pharmacy delivered my new allergy pens yesterday. Both are in my red bag on the hallway chair. Remind me to show Jordan how to use them.', at: '2026-12-25T12:50:00' },
      ] },
      { id: 'thr-linda', personId: 'per-linda', messages: [
        { id: 'msg-li-1220', from: 'per-linda', text: 'Carol, is this not your daughter at The Copper Room?? Somebody from church sent me this video.', at: '2026-12-20T22:48:00' },
        { id: 'msg-li-2340', from: 'per-linda', text: "Tessa didn't come to Mass. Her story says she's playing at The Copper Room tonight. Don't yell at her on Christmas.", at: '2026-12-24T23:40:00' },
        { id: 'msg-li-1100', from: 'per-linda', text: "Coming at 1. I'm bringing the sweet potato casserole. Peanut-free, I know, I know.", at: '2026-12-25T11:00:00' },
      ] },
      { id: 'thr-danielle', personId: 'per-danielle', messages: [
        { id: 'msg-da-1219', from: 'per-danielle', text: "I've seen the copies. That signature doesn't match a single one of your samples. We report it before the bank does anything else.", at: '2026-12-19T17:20:00' },
        { id: 'msg-da-1020', from: 'per-danielle', text: 'Confirmed: Monday the 28th, 11am, Prairie Commerce Bank on LaSalle, with Mr. Novak from their fraud team. Bring the originals.', at: '2026-12-21T10:20:00' },
        { id: 'msg-da-1025', from: 'me', text: "I'll be there. I've told Greg he can explain himself there.", at: '2026-12-21T10:25:00' },
        { id: 'msg-da-1026', from: 'per-danielle', text: "You told him? Carol, I wish you hadn't.", at: '2026-12-21T10:26:00' },
      ] },
      { id: 'thr-jordan', personId: 'per-jordan', messages: [
        { id: 'msg-jo-0900', from: 'per-jordan', text: 'Merry Christmas Mrs. Brennan! What can I bring?', at: '2026-12-25T09:00:00' },
        { id: 'msg-jo-0912', from: 'me', text: 'Just yourself and ice. Plenty of ice.', at: '2026-12-25T09:12:00' },
      ] },
      { id: 'thr-sam', personId: 'per-sam', messages: [
        { id: 'msg-sa-0800', from: 'per-sam', text: 'Merry Christmas Mom! Video call at 4 your time? I want to see everybody.', at: '2026-12-25T08:00:00' },
        { id: 'msg-sa-0815', from: 'me', text: "Four o'clock. Wear something nice, your aunt will screenshot it.", at: '2026-12-25T08:15:00' },
        { id: 'msg-sa-1606', from: 'per-sam', text: 'Mom? Nobody is picking up. Is everything ok?', at: '2026-12-25T16:06:00' },
      ] },
    ],

    photos: [
      { id: 'pho-ivory', src: `${IMG}/ivory.svg`, caption: 'Saved from Linda: The Copper Room', at: '2026-12-20T22:49:00', place: 'The Copper Room, Wicker Park' },
      { id: 'pho-table', src: `${IMG}/table.svg`, caption: 'Table ready. Twelve years hosting and still nervous.', at: '2026-12-25T12:30:00', place: 'Home, Oak Park' },
      { id: 'pho-door', src: `${IMG}/door.svg`, caption: 'Doorbell camera: visitor at the door', at: '2026-12-25T13:31:00', place: 'Doorbell camera, Oak Park' },
      { id: 'pho-hall', src: `${IMG}/hall.svg`, caption: 'Hallway camera: motion near the coat chair. One person, blue clothing.', at: '2026-12-25T14:22:00', place: 'Hallway camera, Oak Park' },
      { id: 'pho-soup', src: `${IMG}/soup.svg`, caption: "Greg's chili, special batch just for me", at: '2026-12-25T15:12:00', place: 'Home, Oak Park' },
      { id: 'pho-group', src: `${IMG}/group.svg`, caption: 'Sam, we missed you! Greg in his blue sweater as usual, Linda in gold, Jordan trying.', at: '2026-12-25T15:30:00', place: 'Home, Oak Park' },
    ],

    calls: [
      { id: 'call-gr-1218', personId: 'per-greg', direction: 'in', at: '2026-12-18T20:02:00', durationSec: 734 },
      { id: 'call-da-1219', personId: 'per-danielle', direction: 'out', at: '2026-12-19T16:40:00', durationSec: 1510 },
      { id: 'call-li-1220', personId: 'per-linda', direction: 'in', at: '2026-12-20T22:55:00', durationSec: 402 },
      { id: 'call-te-1224', personId: 'per-tessa', direction: 'out', at: '2026-12-24T23:47:00', durationSec: 0 },
      { id: 'call-ma-1224', personId: 'per-marisol', direction: 'out', at: '2026-12-24T11:05:00', durationSec: 96 },
      { id: 'call-li-1225', personId: 'per-linda', direction: 'in', at: '2026-12-25T10:30:00', durationSec: 211 },
      { id: 'call-sa-1601', personId: 'per-sam', direction: 'missed', at: '2026-12-25T16:01:00', durationSec: 0 },
      { id: 'call-sa-1604', personId: 'per-sam', direction: 'missed', at: '2026-12-25T16:04:00', durationSec: 0 },
    ],

    bank: {
      bankName: 'Lakeshore Federal Savings',
      accountName: 'CAROL A BRENNAN, CHECKING',
      balance: 41862.17,
      txns: [
        { id: 'txn-fees', counterparty: 'Midway School of Law', amount: -14500, at: '2026-08-15T10:12:00', note: 'Tessa, fall tuition' },
        { id: 'txn-salary', counterparty: "Brennan's Kitchen LLC", amount: 9000, at: '2026-12-01T07:00:00', note: 'December salary' },
        { id: 'txn-linda', counterparty: 'Linda Ortiz', amount: -1200, at: '2026-12-15T12:30:00', note: "For the kids' Christmas" },
        { id: 'txn-church', counterparty: "St. Brigid's Parish", amount: -300, at: '2026-12-20T09:40:00', note: 'Christmas collection' },
        { id: 'txn-tessa', counterparty: 'Tessa Brennan', amount: -8000, at: '2026-12-23T09:08:00', note: 'Equipment. Be great.' },
        { id: 'txn-market', counterparty: 'Harlem Avenue Market', amount: -386.4, at: '2026-12-23T15:20:00' },
        { id: 'txn-pharm', counterparty: 'Bluewell Pharmacy', amount: -142.5, at: '2026-12-24T08:40:00', note: 'Epinephrine pens x2' },
        { id: 'txn-drinks', counterparty: 'Northside Liquor & Wine', amount: -118, at: '2026-12-24T16:10:00' },
      ],
    },

    mail: [
      { id: 'mail-orders', from: 'orders@brennanskitchen.example', to: CB, subject: 'Christmas orders: final count', body: 'Total Christmas orders: 312 trays.\nAll delivered by December 22.\n\nGreat work, team.', at: '2026-12-22T17:00:00', folder: 'inbox' },
      { id: 'mail-loan', from: 'lending@prairiecommerce.example', to: CB, subject: 'Loan PCB-2026-4471: first payment due', body: "Dear Ms. Brennan,\n\nThis is a reminder that the first payment on the $450,000 working capital loan made to Brennan's Kitchen LLC on November 3, 2026 is due on January 15, 2027.\n\nThe loan was signed by both members of the company, Ms. Carol Brennan and Mr. Greg Halvorsen, and the funds were paid to the account nominated by Mr. Halvorsen.\n\nPrairie Commerce Bank, Business Lending", at: '2026-12-17T14:05:00', folder: 'archive' },
      { id: 'mail-lawyer', from: CB, to: DO, subject: 'The loan', body: "Danielle,\n\nThe bank papers are attached. I did not sign them. Only Greg could have done this. The money went to an account he chose.\n\nAfter Christmas I want him out of the company and I want the police told. Twenty years, Danielle.\n\nCarol", at: '2026-12-19T18:02:00', folder: 'sent' },
      { id: 'mail-pharm', from: 'delivery@bluewellpharmacy.example', to: CB, subject: 'Delivered: your epinephrine auto-injectors (2)', body: 'Hi Carol,\n\nYour prescription of two epinephrine auto-injectors was delivered at 8:58 AM today and signed for at your address.\n\nPlease keep at least one with you at all times, and make sure the people around you know how to use it.\n\nBluewell Pharmacy, Oak Park', at: '2026-12-24T09:12:00', folder: 'inbox' },
      { id: 'mail-parish', from: 'office@stbrigidsoakpark.example', to: CB, subject: 'Christmas Eve: midnight Mass', body: 'Dear parishioners,\n\nCarols begin at 11:30pm, followed by midnight Mass. The choir would be grateful for your prayers and your patience.', at: '2026-12-21T07:00:00', folder: 'inbox' },
      { id: 'mail-drinks', from: 'hello@northsideliquor.example', to: CB, subject: 'Your order is on its way', body: 'Your order of sparkling cider, red wine and club soda left our store at 4:30 PM.', at: '2026-12-24T16:31:00', folder: 'inbox' },
    ],

    searches: [
      { id: 'srch-cb-1217', query: 'loan in my name that I never signed what to do', at: '2026-12-17T14:20:00' },
      { id: 'srch-cb-1218', query: 'how to prove a signature is forged', at: '2026-12-18T20:50:00' },
      { id: 'srch-cb-1219', query: 'bank fraud team forged business loan illinois', at: '2026-12-19T09:30:00' },
      { id: 'srch-cb-1220', query: 'should I warn my business partner before reporting fraud', at: '2026-12-20T22:40:00' },
      { id: 'srch-cb-1222', query: 'epinephrine auto injector delivery oak park', at: '2026-12-22T16:05:00' },
      { id: 'srch-cb-1224', query: 'The Copper Room Chicago', at: '2026-12-24T23:47:00' },
      { id: 'srch-cb-1225a', query: 'peanut free chili recipe', at: '2026-12-25T10:15:00' },
      { id: 'srch-cb-1225b', query: 'what time is it in seattle', at: '2026-12-25T12:35:00' },
    ],
    calendar: [
      { id: 'cal-orders', title: 'Last Christmas orders out', start: '2026-12-22T08:00:00', end: '2026-12-22T16:00:00', place: "Brennan's Kitchen commissary, Pilsen" },
      { id: 'cal-mass', title: "Midnight Mass, St. Brigid's", start: '2026-12-24T23:30:00', end: '2026-12-25T01:00:00', place: "St. Brigid's Parish, Oak Park" },
      { id: 'cal-lunch', title: 'Christmas lunch at home', start: '2026-12-25T13:00:00', end: '2026-12-25T18:00:00', place: 'Home, Oak Park' },
      { id: 'cal-sam', title: 'Video call, Sam', start: '2026-12-25T16:00:00', end: '2026-12-25T16:30:00' },
      { id: 'cal-bank', title: 'Bank fraud team with Danielle. Bring originals.', start: '2026-12-28T11:00:00', end: '2026-12-28T12:30:00', place: 'Prairie Commerce Bank, LaSalle Street' },
      { id: 'cal-board', title: "Brennan's Kitchen members meeting: Greg", start: '2027-01-05T10:00:00', end: '2027-01-05T12:00:00', place: 'Okafor Law, the Loop' },
    ],
  },

  puzzles: [
    {
      id: 'p1', kind: 'lie',
      prompt: 'Tessa lied about where she was on Christmas Eve. Pick the false statement, then the proof.',
      answer: 'st-church',
      acceptedProof: ['msg-li-2340', 'msg-te-2350', 'msg-te-2352'],
    },
    {
      id: 'p2', kind: 'question',
      prompt: "What was in Carol's red handbag on Christmas morning?",
      options: [
        { id: 'a', text: 'Only her wallet and car keys' },
        { id: 'b', text: 'Two new allergy pens' },
        { id: 'c', text: 'The original loan papers' },
        { id: 'd', text: "Tessa's DJ money" },
      ],
      answer: 'b',
      acceptedProof: ['msg-te-1250'],
    },
    {
      id: 'p3', kind: 'question',
      prompt: 'Who did the hallway camera catch beside the red bag at 14:22?',
      options: [
        { id: 'a', text: 'Tessa' },
        { id: 'b', text: 'Linda' },
        { id: 'c', text: 'Greg' },
        { id: 'd', text: 'Jordan' },
      ],
      answer: 'c',
      acceptedProof: ['pho-hall', 'pho-group'],
    },
    {
      id: 'p4', kind: 'question',
      prompt: 'What had Carol found out about the business?',
      options: [
        { id: 'a', text: 'A $450,000 loan had been signed with her forged signature' },
        { id: 'b', text: 'Marisol had been stealing from the commissary' },
        { id: 'c', text: 'Greg was selling the company without her' },
        { id: 'd', text: 'Tessa had borrowed from the company account' },
      ],
      answer: 'a',
      acceptedProof: ['mail-loan', 'msg-gr-1218c', 'mail-lawyer', 'msg-da-1219'],
    },
    {
      id: 'p5', kind: 'question',
      prompt: 'What was going to happen on 28 December?',
      options: [
        { id: 'a', text: 'Greg was going to buy Carol out' },
        { id: 'b', text: "Carol and her lawyer would take the loan to the bank's fraud team" },
        { id: 'c', text: 'Tessa was going back to law school' },
        { id: 'd', text: 'Sam was flying home' },
      ],
      answer: 'b',
      acceptedProof: ['cal-bank', 'msg-da-1020'],
    },
    {
      id: 'p6', kind: 'lie',
      prompt: 'Tessa lied about her mother. Pick the false statement, then the proof.',
      answer: 'st-fine',
      acceptedProof: ['msg-te-1221b', 'msg-te-1221c', 'msg-te-1220', 'msg-te-1222'],
    },
    {
      id: 'p7', kind: 'question',
      prompt: 'Why did Carol send Tessa $8,000 on 23 December?',
      options: [
        { id: 'a', text: 'To pay back the wasted tuition' },
        { id: 'b', text: 'A loan Tessa had to repay' },
        { id: 'c', text: 'To buy DJ equipment' },
        { id: 'd', text: 'To keep her quiet about the loan' },
      ],
      answer: 'c',
      acceptedProof: ['msg-te-1223a', 'txn-tessa'],
    },
    {
      id: 'p8', kind: 'question',
      prompt: 'What did Marisol warn Carol about on Christmas Eve?',
      options: [
        { id: 'a', text: 'Greg took peanut butter from the company kitchen' },
        { id: 'b', text: 'The pharmacy delivery was late' },
        { id: 'c', text: 'Greg asked for the commissary keys' },
        { id: 'd', text: 'Linda had cancelled her casserole order' },
      ],
      answer: 'a',
      acceptedProof: ['msg-ma-1041'],
    },
    {
      id: 'p9', kind: 'question',
      prompt: 'Greg swore nothing he brought had peanuts in it. What did Carol eat that he made and served only to her?',
      options: [
        { id: 'a', text: "Linda's sweet potato casserole" },
        { id: 'b', text: 'The ham everyone shared' },
        { id: 'c', text: "Greg's chili" },
        { id: 'd', text: "Jordan's eggnog" },
      ],
      answer: 'c',
      acceptedProof: ['pho-soup', 'msg-gr-1221b'],
      unlock: { afterPuzzle: 'p3' },
    },
    {
      id: 'p10', kind: 'question',
      prompt: 'Who killed Carol Brennan, and why?',
      options: [
        { id: 'a', text: 'Tessa, after their fight about law school' },
        { id: 'b', text: 'Greg, to stop her taking the forged loan to the bank on the 28th' },
        { id: 'c', text: 'Linda, for her share of the house' },
        { id: 'd', text: 'Nobody. Peanuts got into the shared food by accident.' },
      ],
      answer: 'b',
      acceptedProof: ['msg-ma-1041', 'pho-hall', 'msg-da-1026', 'mail-lawyer'],
      unlock: { afterPuzzle: 'p9' },
    },
  ],

  reveal: {
    summary:
      "Greg Halvorsen killed Carol Brennan.\n\nIn November Greg took out a $450,000 loan in the company's name and forged Carol's signature on it. The money went to an account he controlled. When the bank's reminder reached Carol on 17 December, she knew at once. On the 21st she told him she would meet the bank's fraud team with her lawyer on the 28th. Danielle wished she had kept that to herself.\n\nOn Christmas Eve morning Greg took a tub of peanut butter from the company kitchen. Marisol logged it. That evening he promised Carol there would be no peanuts in anything he brought.\n\nOn Christmas Day he arrived at 13:31. At 14:22 the hallway camera caught a man in blue at the coat chair, where Carol's red bag sat with the two allergy pens delivered the day before. He served her his chili himself. Just before four she could not breathe, and the bag was empty.\n\nTessa lied to you about the club and about the fight with her mother. She was ashamed, not guilty. Her mother had already forgiven her.",
    timeline: [
      "3 Nov. A $450,000 loan is signed in Carol's name.",
      "17 Dec, 14:05. The bank's payment reminder reaches Carol.",
      '18 Dec, 21:15. Carol to Greg: that is not my signature.',
      '21 Dec, 10:31. Carol tells Greg about the meeting on the 28th.',
      '24 Dec, 08:58. Two allergy pens are delivered.',
      '24 Dec, 10:41. Marisol: Greg took peanut butter from the kitchen.',
      '24 Dec, 23:40. Linda: Tessa is at The Copper Room, not at Mass.',
      '25 Dec, 12:50. Carol: both pens are in my red bag.',
      '25 Dec, 13:31. Greg arrives.',
      '25 Dec, 14:22. The hallway camera catches a man in blue at the coat chair.',
      "25 Dec, 15:12. Carol photographs Greg's chili.",
      '25 Dec, just before 16:00. Carol cannot breathe. The bag is empty.',
    ],
  },
};
