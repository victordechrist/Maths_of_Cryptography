import type { LabExercise } from '../types';

// Lesson 1.4 — Chinese Remainder Theorem.
// Solutions concatenate into valid Python (stdlib only).
export const l1_4Exercise: LabExercise = {
  labSlug: 'chinese-remainder-theorem',
  title: 'The CRT in Code',
  intro:
    'Assemble the constructive half of the Chinese remainder theorem: the two-modulus solver, the inductive product form, and the coprimality guard the theorem depends on.',
  steps: [
    {
      id: 'l1-4-s1',
      order: 1,
      title: 'Two-modulus CRT',
      instruction:
        'Build crt_two — given x ≡ a₁ (mod m₁) and x ≡ a₂ (mod m₂) with coprime moduli, construct x = a₁ + m₁·t where t solves m₁·t ≡ a₂ − a₁ (mod m₂). The inverse of m₁ modulo m₂ is the key that unlocks t.',
      expectedInput: 'residues a₁, a₂ and coprime moduli m₁, m₂',
      expectedOutput: 'the unique solution x mod m₁m₂',
      blocks: [
        { id: 'b1', code: 'def crt_two(a1, m1, a2, m2):', caption: 'signature' },
        {
          id: 'b2',
          code: '    inv = pow(m1, -1, m2)',
          caption: 'm₁⁻¹ mod m₂ — exists because gcd(m₁, m₂) = 1',
        },
        {
          id: 'b3',
          code: '    t = ((a2 - a1) * inv) % m2',
          caption: 'solve m₁·t ≡ a₂ − a₁ (mod m₂) by multiplying through by the inverse',
        },
        { id: 'b4', code: '    x = a1 + m1 * t', caption: 'lift the solution back along m₁' },
        { id: 'b5', code: '    return x % (m1 * m2)', caption: 'unique modulo the product' },
        {
          id: 'b6',
          code: '    inv = pow(m1, -1, m1)',
          caption: 'inverse modulo m₁ — m₁ ≡ 0 there, so no inverse exists',
        },
      ],
    },
    {
      id: 'l1-4-s2',
      order: 2,
      title: 'Garner-style product form',
      instruction:
        'Assemble crt_product — the classical construction: x = Σ aᵢ·Mᵢ·yᵢ where Mᵢ = M/mᵢ and yᵢ = Mᵢ⁻¹ mod mᵢ. Each term satisfies one congruence and vanishes in all the others.',
      expectedInput: 'lists of residues and pairwise-coprime moduli',
      expectedOutput: 'the unique solution modulo the product M',
      blocks: [
        { id: 'b1', code: 'def crt_product(residues, moduli):', caption: 'signature' },
        {
          id: 'b2',
          code: '    M = 1\n    for m in moduli:\n        M *= m',
          caption: 'the combined modulus',
        },
        { id: 'b3', code: '    x = 0', caption: 'accumulate term by term' },
        { id: 'b4', code: '    for a, m in zip(residues, moduli):', caption: 'one term per congruence' },
        { id: 'b5', code: '        Mi = M // m', caption: 'Mᵢ = product of all OTHER moduli' },
        {
          id: 'b6',
          code: '        yi = pow(Mi, -1, m)',
          caption: 'invert Mᵢ modulo THIS modulus mᵢ',
        },
        { id: 'b7', code: '        x += a * Mi * yi', caption: 'contributes aᵢ mod mᵢ, zero elsewhere' },
        { id: 'b8', code: '    return x % M', caption: 'unique modulo M' },
        {
          id: 'b9',
          code: '        yi = pow(Mi, -1, M)',
          caption: 'inverting modulo M — Mᵢ shares factors with M, inverse missing exactly when needed',
        },
      ],
    },
    {
      id: 'l1-4-s3',
      order: 3,
      title: 'Coprimality guard',
      instruction:
        'Assemble crt_check — the theorem promises existence and uniqueness ONLY for pairwise-coprime moduli. Reject bad input before solving instead of returning nonsense.',
      expectedInput: 'list of moduli',
      expectedOutput: 'True when every pair is coprime, False otherwise',
      blocks: [
        { id: 'b1', code: 'from math import gcd\n\ndef crt_check(moduli):', caption: 'imports + signature' },
        { id: 'b2', code: '    for i in range(len(moduli)):', caption: 'first index of the pair' },
        {
          id: 'b3',
          code: '        for j in range(i + 1, len(moduli)):',
          caption: 'second index strictly after — each pair once',
        },
        {
          id: 'b4',
          code: '            if gcd(moduli[i], moduli[j]) != 1:\n                return False',
          caption: 'a shared factor breaks the CRT guarantee',
        },
        { id: 'b5', code: '    return True', caption: 'all pairs coprime' },
        {
          id: 'b6',
          code: '        for j in range(len(moduli)):',
          caption: 'pairs (i, i) included — gcd(m, m) = m wrongly rejects coprime lists',
        },
      ],
    },
  ],
};
