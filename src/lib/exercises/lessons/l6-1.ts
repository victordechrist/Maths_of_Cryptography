import type { LabExercise } from '../types';

// Lesson 6.1 — Lattice-Based Cryptography & LWE.
// Solutions concatenate into valid Python (stdlib only). Vectors are lists,
// matrices are lists of rows, arithmetic mod q.
export const l6_1Exercise: LabExercise = {
  labSlug: 'lattice-based-cryptography-lwe',
  title: 'Learning With Errors in Code',
  intro:
    'Build the core of post-quantum encryption: the LWE public key as a noisy linear system, Regev-style bit encryption, and the Gaussian-elimination attack that the noise exists to defeat.',
  steps: [
    {
      id: 'l6-1-s1',
      order: 1,
      title: 'LWE public key',
      instruction:
        'Assemble lwe_keygen — the public key is a matrix A together with b = A·s + e mod q, where s is the secret vector and e a small noise vector. Without the noise this is a trivial linear system; the noise is the entire security.',
      expectedInput: 'matrix A (m×n), secret vector s (n), noise vector e (m), modulus q',
      expectedOutput: 'public vector b = A·s + e mod q',
      blocks: [
        { id: 'b1', code: 'def lwe_keygen(A, s, e, q):', caption: 'signature' },
        { id: 'b2', code: '    b = []', caption: 'one output entry per row' },
        { id: 'b3', code: '    for i, row in enumerate(A):', caption: 'each row is one noisy equation' },
        {
          id: 'b4',
          code: '        value = sum(row[j] * s[j] for j in range(len(s)))',
          caption: 'the inner product ⟨row, s⟩ — a linear combination',
        },
        {
          id: 'b5',
          code: '        b.append((value + e[i]) % q)',
          caption: 'add THIS row’s noise and reduce — small noise, exact arithmetic otherwise',
        },
        { id: 'b6', code: '    return b', caption: 'the noisy public vector' },
        {
          id: 'b7',
          code: '        b.append((value + sum(e)) % q)',
          caption: 'adding the TOTAL noise to every row — destroys the per-equation structure decryption relies on',
        },
      ],
    },
    {
      id: 'l6-1-s2',
      order: 2,
      title: 'Regev bit encryption',
      instruction:
        'Assemble lwe_encrypt — to encrypt one bit m: pick random binary vector r, set u = rᵀ·A and v = rᵀ·b + m·⌊q/2⌋. Decryption subtracts u·s from v; the noise stays small while the message bit dominates the rounding.',
      expectedInput: 'public key (A, b), bit m, random binary vector r, modulus q',
      expectedOutput: 'ciphertext pair (u, v)',
      blocks: [
        { id: 'b1', code: 'def lwe_encrypt(A, b, bit, r, q):', caption: 'signature' },
        {
          id: 'b2',
          code: '    n = len(A[0])\n    u = [0] * n',
          caption: 'u lives in the column dimension of A',
        },
        {
          id: 'b3',
          code: '    for j in range(n):\n        u[j] = sum(r[i] * A[i][j] for i in range(len(A))) % q',
          caption: 'u = rᵀA — random subset-sum of the ROWS of A',
        },
        {
          id: 'b4',
          code: '    v = (sum(r[i] * b[i] for i in range(len(b))) + bit * (q // 2)) % q',
          caption: 'v = rᵀb plus the bit pushed to the FAR half of the ring — half the modulus away from zero',
        },
        { id: 'b5', code: '    return u, v', caption: 'the ciphertext pair' },
        {
          id: 'b6',
          code: '    v = (sum(r[i] * b[i] for i in range(len(b))) + bit) % q',
          caption: 'adding the raw bit — indistinguishable from noise; decryption rounding cannot recover it',
        },
      ],
    },
    {
      id: 'l6-1-s3',
      order: 3,
      title: 'The noiseless-system attack',
      instruction:
        'Assemble solve_noiseless — if noise were omitted, b = A·s exactly, and plain Gaussian elimination mod q recovers the secret. Implement forward elimination over the prime field: pivot row by row, eliminating the variable below.',
      expectedInput: 'square invertible matrix A, vector b, prime modulus q',
      expectedOutput: 'solution vector s with A·s ≡ b (mod q)',
      blocks: [
        { id: 'b1', code: 'def solve_noiseless(A, b, q):', caption: 'signature' },
        {
          id: 'b2',
          code: '    n = len(A)\n    M = [row[:] + [b[i]] for i, row in enumerate(A)]',
          caption: 'augmented matrix [A | b] — row operations hit both sides',
        },
        { id: 'b3', code: '    for col in range(n):', caption: 'eliminate variable by variable' },
        {
          id: 'b4',
          code: '        pivot = next(r for r in range(col, n) if M[r][col] % q != 0)\n        M[col], M[pivot] = M[pivot], M[col]',
          caption: 'bring a nonzero pivot to the diagonal row',
        },
        {
          id: 'b5',
          code: '        inv = pow(M[col][col], -1, q)',
          caption: 'division in a prime field is multiplication by the inverse',
        },
        {
          id: 'b6',
          code: '        for r in range(n):\n            if r != col and M[r][col] % q != 0:\n                factor = M[r][col] * inv % q\n                M[r] = [(M[r][c] - factor * M[col][c]) % q for c in range(n + 1)]',
          caption: 'eliminate the column in every other row — Gauss-Jordan in one pass',
        },
        {
          id: 'b7',
          code: '    return [(M[i][n] * pow(M[i][i], -1, q)) % q for i in range(n)]',
          caption: 'read off the solution from the reduced rows',
        },
        {
          id: 'b8',
          code: '        inv = 1 / M[col][col]',
          caption: 'real-number division — modular fields have no fractions; the result is noise',
        },
      ],
    },
  ],
};
