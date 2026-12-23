import type { LabExercise } from '../types';

// Lesson 2.3 — Finite Fields (Galois Fields) & Field Arithmetic.
// Solutions concatenate into valid Python (stdlib only). GF(2^8) elements are
// integers 0–255 whose bits are polynomial coefficients, exactly as in AES.
export const l2_3Exercise: LabExercise = {
  labSlug: 'finite-fields-galois-fields',
  title: 'GF(2⁸) Arithmetic in Code',
  intro:
    'Build the finite-field arithmetic of the AES field GF(2⁸) with reduction polynomial x⁸ + x⁴ + x³ + x + 1: addition as XOR, multiplication with modular reduction, and inversion through exponentiation.',
  steps: [
    {
      id: 'l2-3-s1',
      order: 1,
      title: 'Addition is XOR',
      instruction:
        'Assemble gf_add — in characteristic 2, addition and subtraction are the same operation: bitwise XOR. Coefficients live mod 2, so 1 + 1 = 0 with no carry anywhere.',
      expectedInput: 'two field elements a, b as bytes',
      expectedOutput: 'a ⊕ b — their sum in GF(2⁸)',
      blocks: [
        { id: 'b1', code: 'def gf_add(a, b):', caption: 'signature' },
        { id: 'b2', code: '    return a ^ b', caption: 'coefficient-wise addition mod 2 = XOR' },
        {
          id: 'b3',
          code: '    return (a + b) % 256',
          caption: 'integer addition mod 256 — carries bits across positions, which field arithmetic forbids',
        },
      ],
    },
    {
      id: 'l2-3-s2',
      order: 2,
      title: 'Multiplication with reduction',
      instruction:
        'Assemble gf_mul — peasant multiplication over GF(2): fold the multiplier bit by bit, doubling (xtime) the multiplicand each round. Doubling past degree 7 must reduce by the field polynomial, whose low bits are 0x1b.',
      expectedInput: 'two field elements a, b',
      expectedOutput: 'their product in GF(2⁸) modulo x⁸ + x⁴ + x³ + x + 1',
      blocks: [
        { id: 'b1', code: 'def gf_mul(a, b):', caption: 'signature' },
        { id: 'b2', code: '    result = 0', caption: 'additive identity — accumulation starts empty' },
        { id: 'b3', code: '    for _ in range(8):', caption: 'one round per multiplier bit' },
        {
          id: 'b4',
          code: '        if b & 1:\n            result ^= a',
          caption: 'low bit set → fold current multiplicand in with XOR, never integer +',
        },
        {
          id: 'b5',
          code: '        carry = a & 0x80',
          caption: 'degree-7 bit: doubling pushes it OUT of the field',
        },
        { id: 'b6', code: '        a = (a << 1) & 0xFF', caption: 'xtime: multiply by x, keep 8 bits' },
        {
          id: 'b7',
          code: '        if carry:\n            a ^= 0x1B',
          caption: 'reduce overflow by the field polynomial’s low bits 0x1b',
        },
        { id: 'b8', code: '        b >>= 1', caption: 'next multiplier bit' },
        { id: 'b9', code: '    return result', caption: 'the field product' },
        {
          id: 'b10',
          code: '            result += a',
          caption: 'integer addition — the field’s addition is XOR; carries corrupt every coefficient',
        },
      ],
    },
    {
      id: 'l2-3-s3',
      order: 3,
      title: 'Inversion by exponentiation',
      instruction:
        'Assemble gf_inverse — the multiplicative group of GF(2⁸) has order 255, so a·a²⁵⁴ = a²⁵⁵ = 1 and the inverse is a²⁵⁴. Reuse gf_mul with square-and-multiply over the field.',
      expectedInput: 'nonzero field element a',
      expectedOutput: 'a⁻¹ such that gf_mul(a, a⁻¹) == 1',
      blocks: [
        { id: 'b1', code: 'def gf_inverse(a):', caption: 'signature' },
        {
          id: 'b2',
          code: '    if a == 0:\n        raise ZeroDivisionError("zero has no inverse in a field")',
          caption: 'the one element without an inverse',
        },
        { id: 'b3', code: '    result = 1', caption: 'multiplicative identity of the field' },
        { id: 'b4', code: '    exponent = 254', caption: 'a²⁵⁴ ≡ a⁻¹ because the group order is 255' },
        { id: 'b5', code: '    base = a', caption: 'square-and-multiply accumulator' },
        { id: 'b6', code: '    while exponent > 0:', caption: 'one round per exponent bit' },
        {
          id: 'b7',
          code: '        if exponent % 2 == 1:\n            result = gf_mul(result, base)',
          caption: 'set bit → fold in with FIELD multiplication',
        },
        {
          id: 'b8',
          code: '        exponent //= 2\n        base = gf_mul(base, base)',
          caption: 'halve exponent, square the base — both in field arithmetic',
        },
        { id: 'b9', code: '    return result', caption: 'a²⁵⁴ = a⁻¹' },
        {
          id: 'b10',
          code: '    exponent = 255',
          caption: 'a²⁵⁵ = 1, not a⁻¹ — off by one in the exponent defeats the purpose',
        },
      ],
    },
  ],
};
