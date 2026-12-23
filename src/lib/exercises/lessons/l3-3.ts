import type { LabExercise } from '../types';

// Lesson 3.3 — Block Ciphers & Modern AES Mathematics.
// Solutions concatenate into valid Python (stdlib only). The AES state is a
// flat list of 16 bytes in column-major order: state[row + 4*col].
export const l3_3Exercise: LabExercise = {
  labSlug: 'block-ciphers-aes-math',
  title: 'AES Round Operations in Code',
  intro:
    'Build the three transformations that give AES its strength: SubBytes confusion through the S-box, ShiftRows diffusion across columns, and MixColumns finite-field matrix multiplication.',
  steps: [
    {
      id: 'l3-3-s1',
      order: 1,
      title: 'SubBytes substitution',
      instruction:
        'Assemble sub_bytes — every byte of the state is replaced by its S-box image. The S-box is a fixed nonlinear permutation of GF(2⁸); this lookup is the ONLY nonlinear step in AES.',
      expectedInput: 'state as 16 bytes, the 256-entry S-box table',
      expectedOutput: 'state with each byte substituted',
      blocks: [
        { id: 'b1', code: 'def sub_bytes(state, sbox):', caption: 'signature' },
        {
          id: 'b2',
          code: '    return bytes(sbox[b] for b in state)',
          caption: 'each byte indexes the box — value in, substitution out',
        },
        {
          id: 'b3',
          code: '    return bytes((b + 1) % 256 for b in state)',
          caption: 'incrementing bytes — linear, invertible at a glance, no confusion at all',
        },
      ],
    },
    {
      id: 'l3-3-s2',
      order: 2,
      title: 'ShiftRows permutation',
      instruction:
        'Assemble shift_rows — in the column-major state, row r rotates LEFT by r positions across the four columns. Row 0 stays put; row 3 travels furthest. Pure permutation: no byte values change, only positions.',
      expectedInput: 'state as flat 16-byte list, column-major: index = row + 4·col',
      expectedOutput: 'state with rows rotated',
      blocks: [
        { id: 'b1', code: 'def shift_rows(state):', caption: 'signature' },
        { id: 'b2', code: '    result = list(state)', caption: 'copy — we permute, never mutate' },
        { id: 'b3', code: '    for row in range(4):', caption: 'each row rotates differently' },
        { id: 'b4', code: '        for col in range(4):', caption: 'read each column position' },
        {
          id: 'b5',
          code: '            source_col = (col + row) % 4',
          caption: 'left rotation by row: byte at target col came from col + row',
        },
        {
          id: 'b6',
          code: '            result[row + 4 * col] = state[row + 4 * source_col]',
          caption: 'column-major indexing: row + 4·column',
        },
        { id: 'b7', code: '    return bytes(result)', caption: 'the permuted state' },
        {
          id: 'b8',
          code: '            result[col + 4 * row] = state[col + 4 * source_col]',
          caption: 'row-major indexing — scrambles the wrong positions entirely',
        },
      ],
    },
    {
      id: 'l3-3-s3',
      order: 3,
      title: 'MixColumns matrix multiplication',
      instruction:
        'Assemble mix_columns — each column is multiplied by a fixed matrix over GF(2⁸). Multiplication by 2 is xtime (shift + conditional reduce by 0x1b); multiplication by 3 is xtime XOR the original. Every output byte depends on all four input bytes: full diffusion.',
      expectedInput: 'state as flat 16-byte list, column-major',
      expectedOutput: 'state after the GF(2⁸) matrix multiplication',
      blocks: [
        { id: 'b1', code: 'def mix_columns(state):', caption: 'signature' },
        {
          id: 'b2',
          code: '    def xtime(a):\n        a = (a << 1) ^ (0x1B if a & 0x80 else 0)\n        return a & 0xFF',
          caption: 'multiplication by 2 in the AES field — reduce on overflow',
        },
        { id: 'b3', code: '    result = list(state)', caption: 'copy before mixing' },
        { id: 'b4', code: '    for col in range(4):', caption: 'columns transform independently' },
        {
          id: 'b5',
          code: '        s = state[4 * col: 4 * col + 4]',
          caption: 'the four bytes of this column',
        },
        {
          id: 'b6',
          code: '        result[4 * col] = xtime(s[0]) ^ (xtime(s[1]) ^ s[1]) ^ s[2] ^ s[3]',
          caption: 'row 0 of the matrix: 2·s₀ ⊕ 3·s₁ ⊕ s₂ ⊕ s₃ — GF addition is XOR',
        },
        {
          id: 'b7',
          code: '        result[4 * col + 1] = s[0] ^ xtime(s[1]) ^ (xtime(s[2]) ^ s[2]) ^ s[3]',
          caption: 'row 1: s₀ ⊕ 2·s₁ ⊕ 3·s₂ ⊕ s₃',
        },
        {
          id: 'b8',
          code: '        result[4 * col + 2] = s[0] ^ s[1] ^ xtime(s[2]) ^ (xtime(s[3]) ^ s[3])',
          caption: 'row 2: s₀ ⊕ s₁ ⊕ 2·s₂ ⊕ 3·s₃',
        },
        {
          id: 'b9',
          code: '        result[4 * col + 3] = (xtime(s[0]) ^ s[0]) ^ s[1] ^ s[2] ^ xtime(s[3])',
          caption: 'row 3: 3·s₀ ⊕ s₁ ⊕ s₂ ⊕ 2·s₃',
        },
        { id: 'b10', code: '    return bytes(result)', caption: 'the mixed state' },
        {
          id: 'b11',
          code: '        result[4 * col] = xtime(s[0]) + (xtime(s[1]) ^ s[1]) ^ s[2] ^ s[3]',
          caption: 'integer + instead of XOR — field addition forbids carries',
        },
      ],
    },
  ],
};
