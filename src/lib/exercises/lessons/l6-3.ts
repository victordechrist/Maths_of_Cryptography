import type { LabExercise } from '../types';

// Lesson 6.3 — Homomorphic Encryption & Secure Multiparty Computation.
// Solutions concatenate into valid Python (stdlib only).
export const l6_3Exercise: LabExercise = {
  labSlug: 'homomorphic-encryption-mpc',
  title: 'HE & MPC in Code',
  intro:
    'Build the two pillars of computation on hidden data: additive secret sharing for multiparty computation, and the Paillier homomorphism that adds plaintexts by multiplying ciphertexts.',
  steps: [
    {
      id: 'l6-3-s1',
      order: 1,
      title: 'Additive secret sharing',
      instruction:
        'Assemble share_secret and reconstruct — split x into n shares where n−1 are pure random and the last is x minus the rest, all mod q. Any proper subset of shares reveals NOTHING; all together rebuild x by simple addition.',
      expectedInput: 'secret x, random shares list of length n−1, modulus q',
      expectedOutput: 'full share list of length n; reconstruction sums to x',
      blocks: [
        { id: 'b1', code: 'def share_secret(x, random_shares, q):', caption: 'signature — random_shares are the first n−1 pieces' },
        {
          id: 'b2',
          code: '    final = (x - sum(random_shares)) % q',
          caption: 'the last share absorbs exactly what the random ones miss',
        },
        { id: 'b3', code: '    return random_shares + [final]', caption: 'the complete sharing' },
        { id: 'b4', code: 'def reconstruct(shares, q):', caption: 'reassembly' },
        {
          id: 'b5',
          code: '    return sum(shares) % q',
          caption: 'addition alone reconstructs — no keys, no lattice, just the ring',
        },
        {
          id: 'b6',
          code: '    final = (x + sum(random_shares)) % q',
          caption: 'adding instead of subtracting — reconstruction overshoots by twice the random sum',
        },
      ],
    },
    {
      id: 'l6-3-s2',
      order: 2,
      title: 'Paillier encryption',
      instruction:
        'Assemble paillier_encrypt — ciphertext c = gᵐ·rⁿ mod n². The rⁿ factor randomizes; the gᵐ carries the message in the exponent of the group mod n². Encryption needs only the public key.',
      expectedInput: 'message m, randomness r coprime to n, public key (n, g)',
      expectedOutput: 'ciphertext c mod n²',
      blocks: [
        { id: 'b1', code: 'def paillier_encrypt(m, r, n, g):', caption: 'signature' },
        { id: 'b2', code: '    n2 = n * n', caption: 'arithmetic lives mod n², not mod n — the extra factor is where messages hide' },
        {
          id: 'b3',
          code: '    return (pow(g, m, n2) * pow(r, n, n2)) % n2',
          caption: 'gᵐ times rⁿ — message in the exponent, randomness in the nth power',
        },
        {
          id: 'b4',
          code: '    return (pow(g, m, n2) + pow(r, n, n2)) % n2',
          caption: 'adding the factors — group operation is multiplication; addition garbles both pieces',
        },
      ],
    },
    {
      id: 'l6-3-s3',
      order: 3,
      title: 'Homomorphic addition',
      instruction:
        'Assemble paillier_add — multiplying two ciphertexts adds their plaintexts: c₁·c₂ = gᵐ¹⁺ᵐ²·(r₁r₂)ⁿ. One multiplication mod n² performs addition on hidden data — no decryption anywhere in the pipeline.',
      expectedInput: 'two ciphertexts c₁, c₂ under the same key, modulus n',
      expectedOutput: 'ciphertext encrypting m₁ + m₂',
      blocks: [
        { id: 'b1', code: 'def paillier_add(c1, c2, n):', caption: 'signature' },
        {
          id: 'b2',
          code: '    return (c1 * c2) % (n * n)',
          caption: 'ciphertext multiplication IS plaintext addition — the homomorphism in one line',
        },
        {
          id: 'b3',
          code: '    return (c1 + c2) % (n * n)',
          caption: 'adding ciphertexts — ciphertexts multiply so that the exponents can add; this adds nothing meaningful',
        },
      ],
    },
  ],
};
