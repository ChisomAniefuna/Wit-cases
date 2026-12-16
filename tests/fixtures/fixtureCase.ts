import type { CaseFile, Puzzle } from '../../src/cases/types';

const opts = [
  { id: 'a', text: 'Option A' },
  { id: 'b', text: 'Option B' },
  { id: 'c', text: 'Option C' },
];

function q(n: number, proof: string[]): Puzzle {
  return { id: `p${n}`, prompt: `Question ${n}?`, kind: 'question', options: opts, answer: 'a', acceptedProof: proof };
}

export const fixtureCase: CaseFile = {
  id: 'fixture',
  number: 1,
  title: 'The Fixture',
  hook: 'A test case for the test suite.',
  releaseDate: '2026-12-23',
  setting: { country: 'England', locale: 'en-GB', currency: 'GBP' },
  answerMode: 'options',
  witness: { personId: 'per-anna', role: 'guilty' },
  victim: { name: 'Victor Vale', phoneOwnerLabel: "Victor's phone" },
  people: [
    { id: 'per-anna', name: 'Anna Vale', relation: 'Daughter', bio: 'The eldest.', avatar: '', favourite: true },
    { id: 'per-ben', name: 'Ben Vale', relation: 'Son', bio: 'The youngest.', avatar: '' },
    { id: 'per-cora', name: 'Cora Lane', relation: 'Friend', bio: 'An old friend.', avatar: '', favourite: true },
    { id: 'per-dan', name: 'Dan Moss', relation: 'Solicitor', bio: 'Handles the will.', avatar: '' },
  ],
  chat: {
    start: 'n1',
    nodes: [
      { id: 'n1', from: 'witness', text: 'Hello. Are you the detective?', next: 'n2' },
      { id: 'n2', from: 'witness', text: 'I need your help.', choices: [
        { label: 'What happened?', next: 'n3' },
        { label: 'Who are you?', next: 'n4' },
      ] },
      { id: 'n3', from: 'player', text: 'What happened?', next: 'n5' },
      { id: 'n4', from: 'player', text: 'Who are you?', next: 'n5' },
      { id: 'n5', from: 'witness', text: 'I was at home all night.', statementId: 'st-alibi', next: 'n6' },
      { id: 'n6', from: 'witness', text: 'Here is his phone.', end: true },
      { id: 'n7', from: 'witness', text: 'Fine. I went out for an hour.' },
    ],
    afterCaught: [{ puzzleId: 'p10', nodeId: 'n7' }],
  },
  phone: {
    threads: [
      { id: 'thr-anna', personId: 'per-anna', messages: [
        { id: 'msg-1', from: 'per-anna', text: 'Coming home tonight.', at: '2026-12-24T18:00:00' },
        { id: 'msg-2', from: 'me', text: 'Good.', at: '2026-12-24T18:05:00' },
      ] },
    ],
    photos: [
      { id: 'pho-1', src: '', caption: 'Dinner', at: '2026-12-24T19:00:00', place: 'Home' },
      { id: 'pho-2', src: '', caption: 'Car outside', at: '2026-12-24T22:30:00', place: 'Lane', unlock: { afterChatNode: 'n4' } },
    ],
    calls: [
      { id: 'call-1', personId: 'per-anna', direction: 'in', at: '2026-12-24T20:00:00', durationSec: 60 },
      { id: 'call-2', personId: 'per-dan', direction: 'out', at: '2026-12-24T21:00:00', durationSec: 300 },
      { id: 'call-3', personId: 'per-ben', direction: 'missed', at: '2026-12-24T23:00:00', durationSec: 0, unlock: { afterPuzzle: 'p1' } },
    ],
    bank: {
      bankName: 'Fixture Bank', accountName: 'V VALE', balance: 1000,
      txns: [
        { id: 'txn-1', counterparty: 'Grocer', amount: -40, at: '2026-12-22T10:00:00' },
        { id: 'txn-2', counterparty: 'Ben Vale', amount: -250, at: '2026-12-23T10:00:00' },
        { id: 'txn-3', counterparty: 'Pension', amount: 900, at: '2026-12-01T09:00:00' },
      ],
    },
    mail: [
      { id: 'mail-1', from: 'dan@moss-law.example', to: 'victor@vale.example', subject: 'Your will', body: 'Signed copy attached.', at: '2026-12-20T09:00:00', folder: 'inbox' },
      { id: 'mail-2', from: 'victor@vale.example', to: 'dan@moss-law.example', subject: 'Re: Your will', body: 'Change it.', at: '2026-12-21T09:00:00', folder: 'sent' },
    ],
    calendar: [
      { id: 'cal-1', title: 'Christmas dinner', start: '2026-12-24T19:00:00', end: '2026-12-24T22:00:00', place: 'Home' },
      { id: 'cal-2', title: 'Solicitor', start: '2026-12-27T10:00:00', end: '2026-12-27T11:00:00' },
    ],
  },
  puzzles: [
    q(1, ['call-1']),
    q(2, ['call-2']),
    q(3, ['txn-2']),
    q(4, ['mail-1']),
    q(5, ['mail-2']),
    q(6, ['cal-1']),
    q(7, ['pho-1']),
    q(8, ['msg-1']),
    { ...q(9, ['call-3']), unlock: { afterPuzzle: 'p1' } },
    { id: 'p10', prompt: 'Which statement was a lie?', kind: 'lie', answer: 'st-alibi', acceptedProof: ['pho-1', 'call-1'] },
  ],
  reveal: { summary: 'Anna did it.', timeline: ['19:00 dinner', '22:30 Anna leaves'] },
};
