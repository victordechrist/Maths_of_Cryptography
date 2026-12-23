import 'server-only';

/**
 * Server-only challenge answer keys. The solution explanation is returned by
 * the verify endpoint only after the student submits the correct answer.
 */

export interface ChallengeKey {
  expectedAnswer: string;
  solutionExplanation: string;
}

export const CHALLENGE_KEYS: Record<string, ChallengeKey> = {
  ch1: {
    expectedAnswer: 'HELLO WORLD',
    solutionExplanation:
      "Shifting each letter backward by 3 positions ($K \\to H, H \\to E, O \\to L, R \\to O, Z \\to W, U \\to R, G \\to D$) reveals 'HELLO WORLD'.",
  },
  ch2: {
    expectedAnswer: '11',
    solutionExplanation:
      '$17 \\times 11 = 187 = 6 \\times 31 + 1 \\equiv 1 \\pmod{31}$. Thus $x = 11$.',
  },
  ch3: {
    expectedAnswer: '103',
    solutionExplanation:
      '$p = 11, q = 13 \\implies \\phi(143) = 120$. $7 \\times 103 = 721 = 6 \\times 120 + 1 \\equiv 1 \\pmod{120}$. So $d = 103$.',
  },
  ch4: {
    expectedAnswer: '2',
    solutionExplanation:
      '$S = 19^6 \\bmod 23$. $19 \\equiv -4 \\pmod{23}$, so $(-4)^6 = 4096 \\equiv 2 \\pmod{23}$.',
  },
};
