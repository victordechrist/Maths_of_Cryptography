import type { LabExercise } from '../types';

// Lesson 1.3 — Primes & Primality Testing.
// Solutions concatenate into valid Python (stdlib only).
export const l1_3Exercise: LabExercise = {
  labSlug: 'primes-and-primality-testing',
  title: 'Primality Testing in Code',
  intro:
    'Build the primality pipeline every key generator depends on: trial division for small cases, the sieve for bulk generation, and Miller–Rabin for cryptographic sizes.',
  steps: [
    {
      id: 'l1-3-s1',
      order: 1,
      title: 'Trial division',
      instruction:
        'Assemble is_prime_trial — test divisors only up to √n, and skip even candidates after handling 2. Testing beyond √n is wasted work: a composite n always has a factor ≤ √n.',
      expectedInput: 'integer n ≥ 2',
      expectedOutput: 'True when n is prime, False otherwise',
      blocks: [
        { id: 'b1', code: 'def is_prime_trial(n):', caption: 'signature' },
        {
          id: 'b2',
          code: '    if n < 2:\n        return False\n    if n == 2:\n        return True\n    if n % 2 == 0:\n        return False',
          caption: 'edge cases: small evens settled first',
        },
        { id: 'b3', code: '    d = 3', caption: 'smallest odd candidate divisor' },
        { id: 'b4', code: '    while d * d <= n:', caption: 'stop at √n — not at n' },
        {
          id: 'b5',
          code: '        if n % d == 0:\n            return False',
          caption: 'a witness divisor disqualifies primality',
        },
        { id: 'b6', code: '        d += 2', caption: 'next ODD candidate' },
        { id: 'b7', code: '    return True', caption: 'no divisor found up to √n' },
        {
          id: 'b8',
          code: '    while d <= n:',
          caption: 'testing every d up to n — O(n) instead of O(√n)',
        },
      ],
    },
    {
      id: 'l1-3-s2',
      order: 2,
      title: 'Sieve of Eratosthenes',
      instruction:
        'Assemble sieve — mark multiples of each prime starting from its square; multiples below p² were already crossed off by smaller primes.',
      expectedInput: 'upper bound n',
      expectedOutput: 'list of all primes ≤ n',
      blocks: [
        { id: 'b1', code: 'def sieve(n):', caption: 'signature' },
        {
          id: 'b2',
          code: '    is_prime = [True] * (n + 1)\n    is_prime[0] = is_prime[1] = False',
          caption: 'everyone prime until crossed off; 0 and 1 never are',
        },
        { id: 'b3', code: '    for p in range(2, n + 1):', caption: 'scan candidates in order' },
        { id: 'b4', code: '        if is_prime[p]:', caption: 'unmarked means prime' },
        {
          id: 'b5',
          code: '            for multiple in range(p * p, n + 1, p):',
          caption: 'cross off multiples STARTING AT p²',
        },
        { id: 'b6', code: '                is_prime[multiple] = False', caption: 'composite — crossed off' },
        {
          id: 'b7',
          code: '    return [x for x in range(n + 1) if is_prime[x]]',
          caption: 'survivors are exactly the primes',
        },
        {
          id: 'b8',
          code: '            for multiple in range(p, n + 1, p):',
          caption: 'starting at p — unmarks p itself, losing every prime',
        },
      ],
    },
    {
      id: 'l1-3-s3',
      order: 3,
      title: 'Miller–Rabin witness loop',
      instruction:
        'Assemble the core of miller_rabin — write n − 1 = 2ʳ·d with d odd, then hunt for a witness. A prime must yield aⁱ ≡ 1 or hit −1 somewhere in the squaring chain; anything else exposes a composite.',
      expectedInput: 'odd candidate n, base a, decomposition n − 1 = 2ʳ·d',
      expectedOutput: 'True if n is a strong probable prime to base a, False if composite',
      blocks: [
        { id: 'b1', code: 'def strong_probable_prime(n, a, r, d):', caption: 'signature' },
        {
          id: 'b2',
          code: '    x = pow(a, d, n)',
          caption: 'first power: a^d mod n — reduce every multiplication',
        },
        {
          id: 'b3',
          code: '    if x == 1 or x == n - 1:\n        return True',
          caption: 'trivially consistent with primality',
        },
        { id: 'b4', code: '    for _ in range(r - 1):', caption: 'squarings left in the chain' },
        { id: 'b5', code: '        x = pow(x, 2, n)', caption: 'square the PREVIOUS value mod n' },
        {
          id: 'b6',
          code: '        if x == n - 1:\n            return True',
          caption: 'reached −1 — consistent with primality',
        },
        { id: 'b7', code: '    return False', caption: 'never hit ±1 correctly — witness to composite' },
        {
          id: 'b8',
          code: '        x = pow(a, 2, n)',
          caption: 'squaring the BASE again — recomputes the same value every round',
        },
      ],
    },
  ],
};
