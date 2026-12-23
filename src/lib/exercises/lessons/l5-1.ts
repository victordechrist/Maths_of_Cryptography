import type { LabExercise } from '../types';

// Lesson 5.1 — Elliptic Curves over Real & Finite Fields.
// Solutions concatenate into valid Python (stdlib only). Points are
// (x, y) tuples or None for the point at infinity. Curve: y² = x³ + ax + b (mod p).
export const l5_1Exercise: LabExercise = {
  labSlug: 'elliptic-curves-real-finite-fields',
  title: 'Elliptic Curve Arithmetic in Code',
  intro:
    'Build the group law of elliptic curve cryptography: membership testing, point addition through the tangent-and-chord geometry, and scalar multiplication — the one-way function of ECC.',
  steps: [
    {
      id: 'l5-1-s1',
      order: 1,
      title: 'On-curve membership',
      instruction:
        'Assemble is_on_curve — a point lies on the curve exactly when y² ≡ x³ + ax + b (mod p). The point at infinity (None) is on every curve: it is the group identity.',
      expectedInput: 'point or None, curve parameters a, b, prime p',
      expectedOutput: 'True when the point satisfies the curve equation',
      blocks: [
        { id: 'b1', code: 'def is_on_curve(point, a, b, p):', caption: 'signature' },
        { id: 'b2', code: '    if point is None:\n        return True', caption: 'infinity is the identity — always a member' },
        { id: 'b3', code: '    x, y = point', caption: 'unpack coordinates' },
        {
          id: 'b4',
          code: '    return (y * y - (x * x * x + a * x + b)) % p == 0',
          caption: 'the curve equation, reduced mod p',
        },
        {
          id: 'b5',
          code: '    return y * y == x * x * x + a * x + b',
          caption: 'no modular reduction — over a finite field, equality lives mod p, not in the integers',
        },
      ],
    },
    {
      id: 'l5-1-s2',
      order: 2,
      title: 'Point addition',
      instruction:
        'Assemble point_add — the chord-and-tangent rule. Distinct points: the slope of the line through them. Doubling: the tangent slope (3x² + a)/(2y), needing the modular inverse of 2y. The x-coordinate of the sum is slope² − x₁ − x₂.',
      expectedInput: 'two points P, Q on the curve, parameters a, p',
      expectedOutput: 'their sum P + Q on the curve, or None when P = −Q',
      blocks: [
        { id: 'b1', code: 'def point_add(P, Q, a, p):', caption: 'signature' },
        {
          id: 'b2',
          code: '    if P is None:\n        return Q\n    if Q is None:\n        return P',
          caption: 'infinity is the identity — adding it changes nothing',
        },
        { id: 'b3', code: '    x1, y1 = P\n    x2, y2 = Q', caption: 'unpack' },
        {
          id: 'b4',
          code: '    if x1 == x2 and (y1 + y2) % p == 0:\n        return None',
          caption: 'vertical line: P = −Q, the sum falls off to infinity',
        },
        {
          id: 'b5',
          code: '    if P == Q:\n        slope = (3 * x1 * x1 + a) * pow(2 * y1, -1, p) % p',
          caption: 'doubling: tangent slope needs the inverse of 2y',
        },
        {
          id: 'b6',
          code: '    else:\n        slope = (y2 - y1) * pow(x2 - x1, -1, p) % p',
          caption: 'distinct points: chord slope, all division by modular inverse',
        },
        {
          id: 'b7',
          code: '    x3 = (slope * slope - x1 - x2) % p\n    y3 = (slope * (x1 - x3) - y1) % p',
          caption: 'reflect the third intersection across the x-axis',
        },
        { id: 'b8', code: '    return x3, y3', caption: 'the sum is on the curve by construction' },
        {
          id: 'b9',
          code: '        slope = (y2 - y1) // (x2 - x1)',
          caption: 'integer division — finite fields have no fractions; only modular inversion divides',
        },
      ],
    },
    {
      id: 'l5-1-s3',
      order: 3,
      title: 'Scalar multiplication',
      instruction:
        'Assemble point_mul — double-and-add over the bits of k. This is ECC’s one-way function: computing k·P is fast, recovering k from k·P is the elliptic curve discrete logarithm problem.',
      expectedInput: 'point P, scalar k, parameters a, p',
      expectedOutput: 'the point k·P',
      blocks: [
        { id: 'b1', code: 'def point_mul(P, k, a, p):', caption: 'signature' },
        { id: 'b2', code: '    result = None', caption: 'start at the identity — zero times P' },
        { id: 'b3', code: '    addend = P', caption: 'the doubling accumulator' },
        { id: 'b4', code: '    while k > 0:', caption: 'one round per scalar bit' },
        {
          id: 'b5',
          code: '        if k % 2 == 1:\n            result = point_add(result, addend, a, p)',
          caption: 'set bit → fold the current power into the result',
        },
        {
          id: 'b6',
          code: '        addend = point_add(addend, addend, a, p)',
          caption: 'square the accumulator: P, 2P, 4P, 8P…',
        },
        { id: 'b7', code: '        k //= 2', caption: 'consume one bit' },
        { id: 'b8', code: '    return result', caption: 'log k additions instead of k — the efficiency gap ECC exploits' },
        {
          id: 'b9',
          code: '        addend = point_add(addend, P, a, p)',
          caption: 'adding P each round — linear, not logarithmic; and the result drifts off correct',
        },
      ],
    },
  ],
};
