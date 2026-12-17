import type { CaseFile } from './types';

/**
 * Case 5: Brother From Day One.
 * Lagos, Nigeria, Saturday 9 January 2027. Answer mode: tap.
 * Witness role: guilty (Kelechi Nwosu, the best friend, gentle and seriously ill).
 * Truth: Tobenna and Kelechi came to Lagos together in 2012. In 2024 Tobenna sold his KOLA
 * tokens for 210 million naira and shared freely. Kelechi tried to repeat the win and lost
 * everything. Then his kidneys failed. Too proud to ask, he invented Greenfield Estates and an
 * agent, "Sola Martins" (his second phone line), and sold Tobenna a plot of land that does not
 * exist; the 38 million went to KN Ventures, Kelechi's own account. On 9 January Tobenna learned
 * both the fraud and the illness, decided to forgive the debt and pay for the transplant, and
 * invited Kelechi over. Before he could say so, they argued by the pool and Kelechi pushed him
 * into the deep end, knowing he could not swim. Kelechi signed out at the gate at 23:52.
 */
const IMG = '/cases/case-5';
const TOBE = 'tobenna@ezeholdings.example';

export const case5: CaseFile = {
  id: 'case-5',
  number: 5,
  title: 'Brother From Day One',
  hook: 'Tobenna Eze made it first, and he never forgot his friends. On Saturday night he was found in his building\'s pool. He could not swim.',
  releaseDate: '2027-01-13',
  setting: { country: 'Nigeria', locale: 'en-NG', currency: 'NGN' },
  answerMode: 'tap',
  witness: { personId: 'per-kelechi', role: 'guilty' },
  victim: { name: 'Tobenna Eze', phoneOwnerLabel: "Tobenna's phone" },

  people: [
    { id: 'per-kelechi', name: 'Kelechi Nwosu', relation: 'Best friend', bio: '34. Grew up with Tobenna in Enugu and came to Lagos with him in 2012. Everybody\'s favourite person at any party.', avatar: '', favourite: true },
    { id: 'per-zainab', name: 'Zainab Bello', relation: 'Girlfriend', bio: '31. Runs an events company. In Abuja that weekend for a client\'s wedding.', avatar: '', favourite: true },
    { id: 'per-adaeze', name: 'Adaeze Nwosu', relation: "Kelechi's sister", bio: '29. A nurse in Surulere. Has called Tobenna "big brother" since she was eight.', avatar: '' },
    { id: 'per-femi', name: 'Femi Lawal', relation: 'Former business partner', bio: '38. Ran a delivery start-up with Tobenna until they fell out over money in 2025.', avatar: '' },
    { id: 'per-sola', name: 'Sola Martins', relation: 'Agent, Greenfield Estates', bio: 'Sold Tobenna a plot of land in Ibeju-Lekki in October.', avatar: '' },
    { id: 'per-musa', name: 'Musa Garba', relation: 'Gate security, Palm Court', bio: '50. Has signed every visitor in and out of Palm Court, Lekki, for nine years.', avatar: '' },
  ],

  chat: {
    start: 'c1',
    nodes: [
      { id: 'c1', from: 'witness', text: "Good morning. Zainab gave me your number. I'm Kelechi, Tobenna's friend. His brother, really.", next: 'c2' },
      { id: 'c2', from: 'witness', text: "They found him in the pool at Palm Court this morning. Tobe couldn't swim. He never even put his legs in the water.", statementId: 'st-swim', freeChoice: 0, choices: [
        { label: "I'm so sorry, Kelechi. What happened?", next: 'pa' },
        { label: 'Why come to me and not the police?', next: 'pb' },
      ] },
      { id: 'pa', from: 'player', text: "I'm so sorry, Kelechi. What happened?", next: 'c3a' },
      { id: 'c3a', from: 'witness', text: 'The pool cleaner found him at six. The police are saying he was drunk and fell in.', statementId: 'st-found', next: 'c4' },
      { id: 'pb', from: 'player', text: 'Why come to me and not the police?', next: 'c3b' },
      { id: 'c3b', from: 'witness', text: "The police will write \"drunk\" and close the file. Tobe deserves better than that.", next: 'c3b2' },
      { id: 'c3b2', from: 'witness', text: 'The pool cleaner found him at six this morning.', statementId: 'st-found', next: 'c4' },
      { id: 'c4', from: 'witness', text: "Forgive me if I'm slow to reply. I'm on dialysis three times a week, and today is one of the days.", statementId: 'st-dialysis', next: 'c5' },
      { id: 'c5', from: 'witness', text: 'We came to Lagos together in 2012 with one bag each. He made it first, and after that he never let any of us go hungry.', statementId: 'st-dayone', freeChoice: 0, choices: [
        { label: 'When did you last see him?', next: 'pc' },
        { label: 'Who would want to hurt him?', next: 'pd' },
      ] },
      { id: 'pc', from: 'player', text: 'When did you last see him?', next: 'c6c' },
      { id: 'c6c', from: 'witness', text: 'Saturday night. I went to his place, we had a drink and played old highlife. I left around half past ten. He was fine, a bit tipsy.', statementId: 'st-left', next: 'c7c' },
      { id: 'c7c', from: 'witness', text: 'Zainab was in Abuja for a wedding, so he was alone after I left.', statementId: 'st-zainab', next: 'c8' },
      { id: 'pd', from: 'player', text: 'Who would want to hurt him?', next: 'c6d' },
      { id: 'c6d', from: 'witness', text: "Femi, his old partner. He's been telling everyone that Tobe stole his half of their company.", statementId: 'st-femi', next: 'c7d' },
      { id: 'c7d', from: 'witness', text: 'I was with Tobe on Saturday night, a drink and some highlife. I left around half past ten. He was fine, a bit tipsy.', statementId: 'st-left', next: 'c8' },
      { id: 'c8', from: 'witness', text: 'Money changes people. It never changed Tobe.', next: 'c9' },
      { id: 'c9', from: 'witness', text: "Sorry. My hands are shaking. It's the treatment.", freeChoice: 0, choices: [
        { label: 'Did you two ever do business together?', next: 'pe' },
        { label: 'Was Tobe worried about money?', next: 'pf' },
      ] },
      { id: 'pe', from: 'player', text: 'Did you two ever do business together?', next: 'c10e' },
      { id: 'c10e', from: 'witness', text: 'Small small. We both put money into a land deal in Ibeju-Lekki last year. The agent ran away with everybody\'s money, mine too.', statementId: 'st-land', next: 'c11' },
      { id: 'pf', from: 'player', text: 'Was Tobe worried about money?', next: 'c10f' },
      { id: 'c10f', from: 'witness', text: 'Only about a land deal. We both put money into a plot in Ibeju-Lekki. The agent disappeared with everybody\'s money, mine too.', statementId: 'st-land', next: 'c11' },
      { id: 'c11', from: 'witness', text: 'I tried to copy his luck once, with crypto, and I lost everything. He never once laughed at me.', statementId: 'st-copied', next: 'c12' },
      { id: 'c12', from: 'witness', text: 'Zainab is bringing you his phone. She knows the code.', next: 'c13' },
      { id: 'c13', from: 'witness', text: 'Please. Find out what happened to my brother.', end: true },

      { id: 'f1', from: 'witness', text: 'Okay. I stayed later. We sat by the pool and talked, like when we were boys by the river at home.', next: 'f1b' },
      { id: 'f1b', from: 'witness', text: 'When I left, he was alive. I lied because a sick man was the last one with him, and I know how that looks.' },

      { id: 'f2', from: 'witness', text: 'Yes. Greenfield was me. Sola was me. I needed 45 million or I would die on a waiting list.', next: 'f2b' },
      { id: 'f2b', from: 'witness', text: 'You don\'t know what it is to watch your own body stop working. I was going to pay back every kobo. I just needed to live first.' },
    ],
    afterCaught: [
      { puzzleId: 'p1', nodeId: 'f1' },
      { puzzleId: 'p5', nodeId: 'f2' },
    ],
  },

  phone: {
    threads: [
      { id: 'thr-kelechi', personId: 'per-kelechi', messages: [
        { id: 'msg-ke-2403a', from: 'per-kelechi', text: 'TWO HUNDRED AND TEN MILLION?? Tobe!!! God did!!!', at: '2024-03-15T00:12:00' },
        { id: 'msg-ke-2403b', from: 'me', text: "God did. And I haven't forgotten you. Your mum's roof is first.", at: '2024-03-15T00:15:00' },
        { id: 'msg-ke-2404a', from: 'per-kelechi', text: "Teach me what you did. I'm putting everything in. My savings, the shop money, everything.", at: '2024-04-20T22:30:00' },
        { id: 'msg-ke-2404b', from: 'me', text: "Kelz, I got lucky. Don't put in money you can't lose.", at: '2024-04-20T22:41:00' },
        { id: 'msg-ke-2409', from: 'per-kelechi', text: "It's gone. All of it, and the loan. Please don't tell anybody, not even Ada.", at: '2024-09-03T02:10:00' },
        { id: 'msg-ke-2503', from: 'per-kelechi', text: 'Thank you bro. Send it to my business account, KN Ventures. Same Lagoon Trust.', at: '2025-03-11T10:00:00' },
        { id: 'msg-ke-2610a', from: 'per-kelechi', text: "My guy, Sola from Greenfield is legit. Plots in Ibeju-Lekki near the new airport road. Double in two years. I'm putting my small money too.", at: '2026-10-12T19:20:00' },
        { id: 'msg-ke-2610b', from: 'me', text: 'If you trust him, I trust him. Send me his number.', at: '2026-10-12T19:45:00' },
        { id: 'msg-ke-0109a', from: 'me', text: 'I know about Greenfield. And I know about your kidneys. Come tonight. Just us.', at: '2027-01-09T21:40:00' },
        { id: 'msg-ke-0109b', from: 'per-kelechi', text: "I'm coming.", at: '2027-01-09T21:52:00' },
        { id: 'msg-ke-0110', from: 'per-kelechi', text: "Tobe? Musa says you didn't come down for your morning walk. Call me.", at: '2027-01-10T07:30:00' },
      ] },
      { id: 'thr-adaeze', personId: 'per-adaeze', messages: [
        { id: 'msg-ad-0109a', from: 'per-adaeze', text: 'Good evening big bro. Sorry to disturb you. Kelechi will kill me for telling you this.', at: '2027-01-09T18:05:00' },
        { id: 'msg-ad-0109b', from: 'per-adaeze', text: 'His kidneys have failed. He has been on dialysis three times a week since last year. A hospital in India can do a transplant, but it costs 45 million.', at: '2027-01-09T18:07:00' },
        { id: 'msg-ad-0109c', from: 'per-adaeze', text: 'He paid the deposit with the money from your land deal. Please don\'t be angry with him. He is dying.', at: '2027-01-09T18:09:00' },
        { id: 'msg-ad-0109d', from: 'me', text: "Land money? Ada, there is no land. I went to Ibeju-Lekki on Thursday. Plot 14 doesn't exist.", at: '2027-01-09T18:40:00' },
        { id: 'msg-ad-0109e', from: 'per-adaeze', text: "Jesus. Tobe, I swear I didn't know. Sola's number, does it start 0809? That's Kelechi's second line.", at: '2027-01-09T18:52:00' },
        { id: 'msg-ad-0109f', from: 'me', text: "Leave it to me. Nobody is going to prison. I'll pay for the transplant. Just let me talk to him first.", at: '2027-01-09T21:25:00' },
        { id: 'msg-ad-0110', from: 'per-adaeze', text: "Big bro, did you talk to him? He's not picking up.", at: '2027-01-10T08:15:00' },
      ] },
      { id: 'thr-zainab', personId: 'per-zainab', messages: [
        { id: 'msg-za-0108', from: 'per-zainab', text: 'Landed in Abuja. The client is already a nightmare. Miss you.', at: '2027-01-08T16:00:00' },
        { id: 'msg-za-0109a', from: 'me', text: "Bad day. I found out something about Kelz. I'll tell you on Monday.", at: '2027-01-09T20:05:00' },
        { id: 'msg-za-0109b', from: 'per-zainab', text: 'Are you ok? Call me after the reception.', at: '2027-01-09T20:30:00' },
        { id: 'msg-za-0110', from: 'per-zainab', text: 'Reception just ended. Are you asleep? Love you.', at: '2027-01-10T01:10:00' },
      ] },
      { id: 'thr-femi', personId: 'per-femi', messages: [
        { id: 'msg-fe-1220a', from: 'per-femi', text: 'You walked away with my half of the company. I want my 15 million or I will make noise.', at: '2026-12-20T22:00:00' },
        { id: 'msg-fe-1220b', from: 'me', text: "There was no half, Femi. We went through all of this with the lawyers.", at: '2026-12-20T22:30:00' },
        { id: 'msg-fe-0109', from: 'per-femi', text: "You're lucky I'm in a good mood tonight. We'll talk on Monday.", at: '2027-01-09T23:20:00' },
      ] },
      { id: 'thr-musa', personId: 'per-musa', messages: [
        { id: 'msg-mu-2205', from: 'per-musa', text: 'Oga, your guest Mr Kelechi has arrived. I have signed him in.', at: '2027-01-09T22:05:00' },
        { id: 'msg-mu-2352', from: 'per-musa', text: 'Oga, Mr Kelechi has signed out. He said you are sleeping and I should not disturb you.', at: '2027-01-09T23:52:00' },
        { id: 'msg-mu-0610', from: 'per-musa', text: 'OGA PLEASE. THE POOL. We have called the ambulance.', at: '2027-01-10T06:10:00' },
      ] },
    ],

    photos: [
      { id: 'pho-bus', src: `${IMG}/bus.svg`, caption: 'Day one. Two boys from Enugu, one bag each.', at: '2012-08-14T07:00:00', place: 'Jibowu, Lagos' },
      { id: 'pho-roof', src: `${IMG}/roof.svg`, caption: "Mama Kelz's new roof", at: '2024-05-10T12:00:00', place: 'Enugu' },
      { id: 'pho-bday', src: `${IMG}/party.svg`, caption: "Zainab's birthday. Kelz on the dance floor all night.", at: '2026-11-28T23:15:00', place: 'Lekki Phase 1' },
      { id: 'pho-plot', src: `${IMG}/plot.svg`, caption: 'Where Plot 14 is supposed to be', at: '2027-01-07T13:20:00', place: 'Ibeju-Lekki' },
    ],

    calls: [
      { id: 'call-so-1015', personId: 'per-sola', direction: 'in', at: '2026-10-15T11:00:00', durationSec: 640 },
      { id: 'call-so-1021', personId: 'per-sola', direction: 'out', at: '2026-10-21T09:30:00', durationSec: 120 },
      { id: 'call-so-0107', personId: 'per-sola', direction: 'out', at: '2027-01-07T14:02:00', durationSec: 0 },
      { id: 'call-ad-1845', personId: 'per-adaeze', direction: 'in', at: '2027-01-09T18:45:00', durationSec: 900 },
      { id: 'call-za-2010', personId: 'per-zainab', direction: 'out', at: '2027-01-09T20:10:00', durationSec: 300 },
      { id: 'call-ke-0731', personId: 'per-kelechi', direction: 'missed', at: '2027-01-10T07:31:00', durationSec: 0 },
    ],

    bank: {
      bankName: 'Lagoon Trust Bank',
      accountName: 'T. EZE, SAVINGS',
      balance: 61450200,
      txns: [
        { id: 'txn-cashout', counterparty: 'Tortoise Exchange', amount: 210000000, at: '2024-03-14T16:40:00', note: 'Sold my KOLA tokens' },
        { id: 'txn-roof', counterparty: 'Kelechi Nwosu', amount: -2000000, at: '2024-04-02T10:00:00', note: "For your mum's roof" },
        { id: 'txn-kn-2503', counterparty: 'KN Ventures', amount: -500000, at: '2025-03-11T10:20:00', note: 'For the shop' },
        { id: 'txn-greenfield', counterparty: 'KN Ventures', amount: -38000000, at: '2026-10-21T09:40:00', note: 'Greenfield Estates, Plot 14, Ibeju-Lekki' },
        { id: 'txn-palm', counterparty: 'Palm Court Estate', amount: -450000, at: '2027-01-02T09:00:00', note: 'Service charge' },
        { id: 'txn-wine', counterparty: 'Lekki Wine Cellar', amount: -86500, at: '2027-01-09T19:40:00' },
        { id: 'txn-ada', counterparty: 'Adaeze Nwosu', amount: -3000000, at: '2027-01-09T21:20:00', note: 'For Kelz. More is coming.' },
      ],
    },

    mail: [
      { id: 'mail-greenfield', from: 'sola.martins@greenfieldestates.example', to: TOBE, subject: 'Greenfield Estates: Plot 14 allocation letter', body: 'Dear Mr Eze,\n\nThank you for your payment of 38,000,000 naira for Plot 14, Palmgrove Layout, Ibeju-Lekki. Your survey plan and deed will follow within 90 days.\n\nPayment account: KN Ventures, Lagoon Trust Bank.\n\nSola Martins\nGreenfield Estates', at: '2026-10-22T10:05:00', folder: 'inbox' },
      { id: 'mail-survey', from: 'office@okonkwosurveys.example', to: TOBE, subject: 'Re: Plot 14, Palmgrove Layout', body: 'Mr Eze,\n\nWe checked the coordinates you sent. There is no Palmgrove Layout at that location. The land is part of a forest reserve and has never been sold.\n\nI am sorry.\n\nEmeka Okonkwo, Surveyor', at: '2027-01-08T15:30:00', folder: 'inbox' },
      { id: 'mail-lawyer', from: TOBE, to: 'funmi@adeyemichambers.example', subject: 'Kelechi', body: "Barrister,\n\nThe Greenfield money is gone, and it was Kelechi. I don't want the police, and I don't want him to know you know.\n\nPlease draw up a letter writing off the 38 million as a gift, and set up a payment of 45 million to the hospital for his transplant. I'll sign on Monday.\n\nHe's my brother. He should have just asked.\n\nTobenna", at: '2027-01-09T21:30:00', folder: 'sent' },
      { id: 'mail-funmi', from: 'funmi@adeyemichambers.example', to: TOBE, subject: 'Re: Kelechi', body: 'Received. Both documents will be ready for you to sign on Monday at 10am.\n\nFor the record, I think you are being very kind.\n\nFunmilayo Adeyemi', at: '2027-01-09T22:48:00', folder: 'inbox' },
    ],

    calendar: [
      { id: 'cal-plot', title: 'Drive to Ibeju-Lekki, see Plot 14', start: '2027-01-07T10:00:00', end: '2027-01-07T15:00:00', place: 'Ibeju-Lekki' },
      { id: 'cal-funmi', title: 'Sign papers with Barrister Funmi', start: '2027-01-11T10:00:00', end: '2027-01-11T11:00:00', place: 'Adeyemi Chambers, Ikoyi' },
      { id: 'cal-zainab', title: 'Pick Zainab up from the airport', start: '2027-01-11T16:00:00', end: '2027-01-11T17:00:00', place: 'Lagos airport' },
    ],

    searches: [
      { id: 'srch-te-2403', query: 'how to cash out crypto to naira safely', at: '2024-03-13T23:10:00' },
      { id: 'srch-te-2404', query: 'how to tell a friend not to invest everything in crypto', at: '2024-04-20T22:45:00' },
      { id: 'srch-te-2610', query: 'Ibeju-Lekki land prices near new airport road', at: '2026-10-12T20:30:00' },
      { id: 'srch-te-2611', query: 'adult swimming lessons Lekki', at: '2026-11-03T07:15:00' },
      { id: 'srch-te-0107a', query: 'Palmgrove Layout Ibeju-Lekki', at: '2027-01-07T15:42:00' },
      { id: 'srch-te-0107b', query: 'how to verify land title in Lagos', at: '2027-01-07T16:05:00' },
      { id: 'srch-te-0109a', query: 'kidney failure dialysis life expectancy', at: '2027-01-09T18:24:00' },
      { id: 'srch-te-0109b', query: 'kidney transplant India cost in naira', at: '2027-01-09T18:31:00' },
      { id: 'srch-te-0109c', query: 'how to forgive a friend who stole from you', at: '2027-01-09T20:58:00' },
      { id: 'srch-te-0109d', query: 'deed of gift to forgive a debt Nigeria', at: '2027-01-09T21:24:00' },
    ],
    videos: [
      { id: 'vid-kola', title: 'Is KOLA going to the moon? What nobody is telling you', channel: 'Crypto Baba', at: '2024-02-20T23:10:00', watchedPct: 100 },
      { id: 'vid-swim', title: 'Adult swimming for beginners, lesson 1', channel: 'Swim Lagos', at: '2026-12-02T21:00:00', watchedPct: 12 },
      { id: 'vid-land', title: 'How to check that land in Lagos is real before you pay', channel: 'Naija Property Talk', at: '2027-01-06T22:15:00', watchedPct: 100 },
      { id: 'vid-kidney', title: 'Kidney transplant in India: the real costs for Nigerians', channel: 'Health Matters NG', at: '2027-01-09T19:30:00', watchedPct: 100 },
      { id: 'vid-highlife', title: 'Old school highlife mix, 2 hours', channel: 'Highlife Corner', at: '2027-01-09T22:30:00', watchedPct: 41 },
    ],

    social: {
      handle: '@tobe.eze',
      posts: [
        { id: 'post-goddid', personId: 'me', src: `${IMG}/car.svg`, caption: 'God did. From Jibowu motor park to this. Thank you, Lord.', at: '2024-03-15T09:00:00', place: 'Lekki Phase 1', likes: 2140, comments: [
          { from: 'kelz_nwosu', text: 'My brother!!! Proud of you, from day one.' },
          { from: 'zainab.events', text: 'Big man!' },
        ] },
        { id: 'post-roof', personId: 'me', src: `${IMG}/roof.svg`, caption: 'Mama Kelz has a new roof. Family is family.', at: '2024-05-10T13:00:00', place: 'Enugu', likes: 860, comments: [
          { from: 'kelz_nwosu', text: 'I can never repay you.' },
        ] },
        { id: 'post-kelz', personId: 'per-kelechi', caption: "Grateful to be alive this Christmas. Don't take your health for granted, my people.", at: '2026-12-25T15:00:00', place: 'Enugu', likes: 143, comments: [
          { from: 'tobe.eze', text: 'Amen. Merry Christmas, my brother.' },
        ] },
        { id: 'post-pool', personId: 'me', src: `${IMG}/pool.svg`, caption: "Late night with my brother from day one. Some things money can't fix, but we'll try.", at: '2027-01-09T23:21:00', place: 'Palm Court, Lekki', likes: 64, comments: [
          { from: 'zainab.events', text: 'Who is this philosopher? Go and sleep.' },
        ] },
        { id: 'post-zainab', personId: 'per-zainab', src: `${IMG}/wedding.svg`, caption: 'Third wedding of the season and my feet are finished.', at: '2027-01-09T23:30:00', place: 'Maitama, Abuja', likes: 312, comments: [] },
        { id: 'post-femi', personId: 'per-femi', src: `${IMG}/club.svg`, caption: 'The party never stops. Live from the dance floor.', at: '2027-01-09T23:46:00', place: 'Ikoyi, Lagos', likes: 97, comments: [] },
      ],
    },
    feed: {
      tag: '#JusticeForTobe',
      place: 'Lagos',
      total: 48200,
      posts: [
        { name: 'Lekki Gist', handle: '@lekkigist', at: '2027-01-10T07:42:00', text: 'BREAKING: Young crypto investor Tobenna Eze has been found dead in the swimming pool of his estate in Lekki. Police say he was drunk and fell in. #JusticeForTobe', likes: 4200, reposts: 3100 },
        { name: 'Adanna', handle: '@ada_obi_', at: '2027-01-10T07:58:00', text: 'Fellow man cannot do this. Fellow man CANNOT do this. #JusticeForTobe', likes: 1800, reposts: 410,
          quote: { name: 'Lekki Gist', handle: '@lekkigist', text: 'BREAKING: Young crypto investor Tobenna Eze has been found dead in the swimming pool of his estate in Lekki. Police say he was drunk and fell in. #JusticeForTobe' } },
        { name: 'Mazi Okeke', handle: '@mazi_okeke', at: '2027-01-10T08:05:00', text: 'Drunk? Tobe that never even put leg inside pool at parties? Police should rest abeg. #JusticeForTobe', likes: 2600, reposts: 880 },
        { name: 'Tunde', handle: '@tunde_ttt', at: '2027-01-10T08:11:00', text: 'Might be a woman o. Every time na woman. Check the girlfriend first.', likes: 2100, reposts: 300 },
        { name: 'Chioma', handle: '@chiomaaaa_', at: '2027-01-10T08:14:00', text: 'The girlfriend is in Abuja planning a wedding, Tunde. Use your head for something other than wearing cap.', likes: 7300, reposts: 1200,
          quote: { name: 'Tunde', handle: '@tunde_ttt', text: 'Might be a woman o. Every time na woman. Check the girlfriend first.' } },
        { name: 'Yemi', handle: '@yemi_vibes', at: '2027-01-10T08:20:00', text: 'Might also be yahoo. 210 million from crypto? When last did crypto pay you 210 naira? #JusticeForTobe', likes: 3400, reposts: 760 },
        { name: 'Uche Crypto', handle: '@uche_onchain', at: '2027-01-10T08:27:00', text: 'Not everybody with money is yahoo. The man bought KOLA early and sold at the top. Some of us were there. Respect him.', likes: 1500, reposts: 220,
          quote: { name: 'Yemi', handle: '@yemi_vibes', text: 'Might also be yahoo. 210 million from crypto? When last did crypto pay you 210 naira? #JusticeForTobe' } },
        { name: 'Kelechi Nwosu', handle: '@kelz_nwosu', at: '2027-01-10T08:40:00', text: 'From Jibowu motor park with one bag each. You carried all of us. Rest well, my brother. I can\'t breathe. #JusticeForTobe', likes: 9800, reposts: 2600 },
        { name: 'Nneka', handle: '@nneka_writes', at: '2027-01-10T08:46:00', text: 'This one pain me pass. Look at his best friend. God, why?', likes: 4100, reposts: 530,
          quote: { name: 'Kelechi Nwosu', handle: '@kelz_nwosu', text: 'From Jibowu motor park with one bag each. You carried all of us. Rest well, my brother. I can\'t breathe. #JusticeForTobe' } },
        { name: 'Ify', handle: '@ify_in_lekki', at: '2027-01-10T08:52:00', text: 'I live in Palm Court. I heard two men arguing near the pool around 11:40 last night. I thought na drink talk. I haven\'t slept since morning.', likes: 5200, reposts: 2300 },
        { name: 'Ebuka', handle: '@sir_ebuka', at: '2027-01-10T08:58:00', text: 'Ma, please go and tell the police, not X 😭', likes: 6100, reposts: 640,
          quote: { name: 'Ify', handle: '@ify_in_lekki', text: 'I live in Palm Court. I heard two men arguing near the pool around 11:40 last night. I thought na drink talk. I haven\'t slept since morning.' } },
        { name: 'Femi Lawal', handle: '@femi_lawal', at: '2027-01-10T09:15:00', text: 'God is the judge. That is all I will say.', likes: 870, reposts: 95 },
        { name: 'Amebo HQ', handle: '@amebo_hq', at: '2027-01-10T09:21:00', text: 'His former business partner said "God is the judge" and logged off. Somebody should check where this man was last night 👀', likes: 3900, reposts: 1400,
          quote: { name: 'Femi Lawal', handle: '@femi_lawal', text: 'God is the judge. That is all I will say.' } },
        { name: 'Femi Lawal', handle: '@femi_lawal', at: '2027-01-10T09:30:00', text: 'I was in Ikoyi dancing till 3am. Two hundred people saw me. Leave me alone.', likes: 2200, reposts: 310,
          quote: { name: 'Amebo HQ', handle: '@amebo_hq', text: 'His former business partner said "God is the judge" and logged off. Somebody should check where this man was last night 👀' } },
        { name: 'Pastor Dayo', handle: '@pastordayo', at: '2027-01-10T09:48:00', text: 'This is what happens when young people chase quick money. Pool, party, crypto. Come to church on Sunday and surrender.', likes: 640, reposts: 120 },
        { name: 'Ade', handle: '@wizzy_ade', at: '2027-01-10T09:55:00', text: 'Sir, today IS Sunday. And you are on X.', likes: 11000, reposts: 2400,
          quote: { name: 'Pastor Dayo', handle: '@pastordayo', text: 'This is what happens when young people chase quick money. Pool, party, crypto. Come to church on Sunday and surrender.' } },
        { name: 'Mama Rent', handle: '@lagos_landlady', at: '2027-01-10T10:30:00', text: 'Una see why I no dey build pool for my compound. Make nobody come ask me again.', likes: 1900, reposts: 260 },
        { name: 'Hauwa', handle: '@hauwa_m', at: '2027-01-10T11:05:00', text: 'Can we stop the jokes? A man is dead. His mother is in Enugu reading all of this. #JusticeForTobe', likes: 6400, reposts: 1700 },
        { name: 'Ejike', handle: '@ejike_says', at: '2027-01-10T11:40:00', text: 'Gateman always knows. Ask the gateman who came in and who went out. Lagos estates keep better records than the government.', likes: 4800, reposts: 1100 },
        { name: 'Zainab Bello', handle: '@zainab_events', at: '2027-01-10T12:10:00', text: 'Please. Stop. Let him rest.', likes: 12000, reposts: 900 },
        { name: 'Dami', handle: '@dami_dd', at: '2027-01-10T12:20:00', text: 'Sending you strength, Zainab. #JusticeForTobe', likes: 2300, reposts: 140,
          quote: { name: 'Zainab Bello', handle: '@zainab_events', text: 'Please. Stop. Let him rest.' } },
      ],
    },
  },

  puzzles: [
    {
      id: 'p1', kind: 'lie',
      prompt: "Kelechi lied about when he left Tobenna's place. Pick the statement, then the proof.",
      answer: 'st-left',
      acceptedProof: ['post-pool', 'msg-mu-2352'],
    },
    {
      id: 'p2', kind: 'question',
      prompt: 'Tobenna made his money before anyone else. Tap the payment that made him rich, then attach the proof.',
      answer: 'txn-cashout',
      acceptedProof: ['post-goddid', 'msg-ke-2403a', 'vid-kola'],
    },
    {
      id: 'p3', kind: 'question',
      prompt: "Kelechi tried to copy Tobenna's win. Tap the message where he went all in, then attach how it ended.",
      answer: 'msg-ke-2404a',
      acceptedProof: ['msg-ke-2409'],
    },
    {
      id: 'p4', kind: 'question',
      prompt: 'Tobenna paid for a plot of land. Tap the payment, then attach the proof that the plot never existed.',
      answer: 'txn-greenfield',
      acceptedProof: ['mail-survey', 'pho-plot', 'msg-ad-0109d'],
    },
    {
      id: 'p5', kind: 'lie',
      prompt: 'Kelechi lied about the land deal. Pick the statement, then the proof.',
      answer: 'st-land',
      acceptedProof: ['msg-ke-2503', 'msg-ad-0109e', 'txn-kn-2503'],
    },
    {
      id: 'p6', kind: 'question',
      prompt: 'Who told Tobenna that Kelechi was ill? Tap the person, then attach the proof.',
      answer: 'per-adaeze',
      acceptedProof: ['msg-ad-0109b', 'msg-ad-0109a', 'call-ad-1845'],
    },
    {
      id: 'p7', kind: 'question',
      prompt: 'Tobenna decided what to do about the stolen money. Tap the proof of his decision, then attach what he sent that same night.',
      answer: 'mail-lawyer',
      acceptedProof: ['txn-ada', 'msg-ad-0109f'],
    },
    {
      id: 'p8', kind: 'question',
      prompt: 'Someone else wanted money from Tobenna. Tap them, then attach the proof they were somewhere else that night.',
      answer: 'per-femi',
      acceptedProof: ['post-femi'],
    },
    {
      id: 'p9', kind: 'question',
      prompt: 'Musa signs every visitor in and out. Tap the message that shows when Kelechi really left, then attach the message that brought him there.',
      answer: 'msg-mu-2352',
      acceptedProof: ['msg-ke-0109a', 'msg-ke-0109b'],
      unlock: { afterPuzzle: 'p1' },
    },
    {
      id: 'p10', kind: 'question',
      prompt: 'Who killed Tobenna Eze? Tap them, then attach the proof of why.',
      answer: 'per-kelechi',
      acceptedProof: ['msg-ke-0109a', 'msg-ad-0109e', 'mail-greenfield', 'txn-greenfield'],
      unlock: { afterPuzzle: 'p9' },
    },
  ],

  reveal: {
    summary:
      "Kelechi Nwosu killed Tobenna Eze.\n\nThey came to Lagos together in 2012 with one bag each. In March 2024 Tobenna sold his KOLA tokens for 210 million naira. He paid for a new roof on Kelechi's mother's house and helped everyone he knew. Kelechi tried to repeat the win. He put in everything he had, and a loan on top, and by September it was gone.\n\nThen Kelechi's kidneys failed. He told nobody but his sister. A transplant in India would cost 45 million. Too proud to ask, he invented Greenfield Estates and an agent called Sola Martins, who answered on his second phone line, and he sold Tobenna a plot of land that did not exist. The 38 million went to KN Ventures, Kelechi's own business account.\n\nOn 7 January Tobenna drove out to the plot and found only bush. On 9 January Adaeze told him about the illness. Tobenna was not angry. He sent Adaeze 3 million, asked his lawyer to write off the debt as a gift and pay for the transplant, and invited Kelechi over to tell him in person.\n\nKelechi came expecting to be handed to the police. They drank by the pool, and Tobenna posted a photo at 23:21. Before Tobenna could explain what he had decided, they argued. Kelechi pushed his friend into the deep end, knowing he could not swim, and walked out past the gate at 23:52, telling Musa that Tobenna was asleep.\n\nFemi wanted money, but he was dancing in Ikoyi. Kelechi was dying, and his best friend had already decided to save him.",
    timeline: [
      '14 Aug 2012. Tobenna and Kelechi arrive in Lagos with one bag each.',
      '14 Mar 2024. Tobenna sells his KOLA tokens for 210 million naira.',
      '20 Apr 2024. Kelechi puts everything into crypto.',
      '3 Sep 2024. Kelechi has lost it all.',
      '12 Oct 2026. Kelechi recommends Sola Martins of Greenfield Estates.',
      '21 Oct 2026. Tobenna pays 38 million to KN Ventures.',
      '7 Jan. Tobenna visits Plot 14. There is only bush.',
      '9 Jan, 18:07. Adaeze tells Tobenna that Kelechi has kidney failure.',
      '9 Jan, 21:20. Tobenna sends Adaeze 3 million for Kelechi.',
      '9 Jan, 21:30. Tobenna asks his lawyer to forgive the debt and pay for the transplant.',
      '9 Jan, 21:40. Tobenna: Come tonight. Just us.',
      '9 Jan, 22:05. Musa signs Kelechi in.',
      '9 Jan, 23:21. Tobenna posts a photo by the pool.',
      '9 Jan, 23:52. Kelechi signs out and tells Musa not to disturb Tobenna.',
      '10 Jan, 06:00. The pool cleaner finds Tobenna.',
    ],
  },
};
