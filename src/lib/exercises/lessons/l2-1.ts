import type { LabExercise } from '../types';

// Lesson 2.1 — Group Theory & Cyclic Groups.
// Solutions concatenate into valid Python (stdlib only).
export const l2_1Exercise: LabExercise = {
  labSlug: 'group-theory-cyclic-groups',
  title: 'Cyclic Groups in Code',
  intro:
    'Build the cyclic-group toolkit behind every discrete-logarithm protocol: the order of an element, generator recognition, and the divisor structure Lagrange’s theorem imposes.',
  steps: [
    {
      id: 'l2-1-s1',
      order: 1,
      title: 'Order of an element',
      instruction:
        'Assemble multiplicative_order — the order of g mod p is the smallest positive k with gᵏ ≡ 1 (mod p). Accumulate powers instead of recomputing them: one multiplication per step.',
      expectedInput: 'element g and prime modulus p',
      expectedOutput: 'smallest k ≥ 1 with g^k ≡ 1 (mod p)',
      blocks: [
        { id: 'b1', code: 'def multiplicative_order(g, p):', caption: 'signature' },
        { id: 'b2', code: '    power = 1', caption: 'g⁰ — the identity, before any multiplication' },
        { id: 'b3', code: '    k = 0', caption: 'exponent counter' },
        { id: 'b4', code: '    while True:', caption: 'walk the cycle once' },
        {
          id: 'b5',
          code: '        power = (power * g) % p\n        k += 1',
          caption: 'advance one multiplication AND count it — the pair must move together',
        },
        {
          id: 'b6',
          code: '        if power == 1:\n            return k',
          caption: 'first return to identity = the order',
        },
        {
          id: 'b7',
          code: '        power = pow(g, k, p)',
          caption: 'recomputing from scratch each round — correct but O(k²), and k lags one behind',
        },
      ],
    },
    {
      id: 'l2-1-s2',
      order: 2,
      title: 'Generator test',
      instruction:
        'Assemble is_generator — g generates (ℤ/pℤ)* exactly when its order is p − 1, the full group size. Anything smaller means g spans only a subgroup.',
      expectedInput: 'element g and prime p',
      expectedOutput: 'True when ⟨g⟩ is all of (ℤ/pℤ)*',
      blocks: [
        { id: 'b1', code: 'def is_generator(g, p):', caption: 'signature' },
        {
          id: 'b2',
          code: '    return multiplicative_order(g, p) == p - 1',
          caption: 'full order = full group — cyclic with generator g',
        },
        {
          id: 'b3',
          code: '    return multiplicative_order(g, p) == p',
          caption: 'off by one: the multiplicative group has p − 1 elements, never p',
        },
      ],
    },
    {
      id: 'l2-1-s3',
      order: 3,
      title: 'Lagrange-constrained order search',
      instruction:
        'Assemble possible_orders — Lagrange’s theorem says every element order DIVIDES the group order. Instead of testing all exponents, test only divisors of p − 1, smallest first.',
      expectedInput: 'element g, prime p, list of divisors of p − 1 sorted ascending',
      expectedOutput: 'the order of g, checking only divisor candidates',
      blocks: [
        { id: 'b1', code: 'def order_via_lagrange(g, p, divisors):', caption: 'signature' },
        { id: 'b2', code: '    for k in divisors:', caption: 'only these candidates can possibly be the order' },
        {
          id: 'b3',
          code: '        if pow(g, k, p) == 1:\n            return k',
          caption: 'smallest divisor exponent reaching 1 IS the order',
        },
        {
          id: 'b4',
          code: '    raise ValueError("no divisor works — input was not a valid divisor list")',
          caption: 'Lagrange guarantees one matches for genuine divisors of p − 1',
        },
        {
          id: 'b5',
          code: '    for k in range(1, p):',
          caption: 'scanning every exponent — ignores the divisor structure Lagrange gives you',
        },
      ],
    },
  ],
};
