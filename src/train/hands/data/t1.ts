import type { PlayHand } from '../play';

export const T1: PlayHand[] = [
  {
    id: 'ts8s-3bet-bluff',
    title: 'A 3-bet bluff that met a calling station',
    theme: '3-bet bluffing',
    format: 'tournament',
    table: 9,
    sb: 250,
    bb: 500,
    ante: 75,
    hero: 'SB',
    cards: 'Ts8s',
    seats: { UTG: { stack: 37000, type: 'Tight regular' }, SB: { stack: 60000 } },
    pre: 'UTG r1500, SB r4200, BB f, UTG c',
    flop: 'SB b4000, UTG c',
    turn: 'SB b7000, UTG c',
    river: 'SB ai, UTG c',
    board: 'Qc7d6dKs7c',
    says: [
      {
        why: 'T8 suited sits just below the hands you call with here, which makes it a good 3-bet bluff: it looks like big cards on ace and king flops and hits the middle boards well. If you 3-bet your best hands, you need some bluffs too.',
        range: 'A tight early range: big pairs, AK, AQ, AJ, KQ and the middle pairs that call.',
      },
      {
        why: 'A gutshot (a nine) is enough to keep going. Pairs like jacks call once and hate the turn, and AK and AJ fold soon. Bet small, the same way you would with aces.',
        range: 'Queens, overpairs, diamond draws, AK and AJ.',
      },
      {
        why: 'The 7 changes nothing for your story, so keep it going. A small bet keeps his ace-highs and draws in, which means you will need to finish the bluff on the river.',
        range: 'Queens, overpairs, draws and sticky ace-highs.',
      },
      {
        why: 'The king is a good card for your range, since AK just got there for you. You would bet AA, KK, QQ and the sets here, so bluff with your worst hands. The aim is to fold out queens and everything worse.',
        range: 'Queens, overpairs, kings and missed draws.',
      },
    ],
    shown: { UTG: 'AhKh' },
    result: 'He called with AK, which the king turned into the winner. If he calls down with ace-high when he misses, he is a calling station and the bluffs stop.',
    takeaway: 'Use suited hands just below your calling range as 3-bet bluffs, and stop bluffing a player who shows he calls too much.',
  },
];
