import type { LabExercise } from '../types';

// Lesson 6.2 — Zero-Knowledge Proofs & Interactive Proof Systems.
// Solutions concatenate into valid Python (stdlib only). Schnorr over a
// multiplicative prime-order group mod p.
export const l6_2Exercise: LabExercise = {
  labSlug: 'zero-knowledge-proofs',
  title: 'Zero-Knowledge Proofs in Code',
  intro:
    'Build the Schnorr sigma protocol end to end: commitment, challenge, response, verification — then the extraction attack that reveals WHY the randomness must never repeat.',
  steps: [
    {
      id: 'l6-2-s1',
      order: 1,
      title: 'The sigma protocol transcript',
      instruction:
        'Assemble schnorr_prove — the prover commits to randomness t = gʳ, receives challenge c, and answers z = r + c·x. The response blinds the secret x behind the one-time randomness r.',
      expectedInput: 'secret x, randomness r, challenge c, group order q',
      expectedOutput: '(commitment exponent material, response z) — here just z; commitment is gʳ computed by the caller',
      blocks: [
        { id: 'b1', code: 'def schnorr_response(x, r, c, q):', caption: 'signature' },
        {
          id: 'b2',
          code: '    return (r + c * x) % q',
          caption: 'z = r + c·x — the secret appears exactly once, masked by fresh randomness',
        },
        {
          id: 'b3',
          code: '    return (r * c + x) % q',
          caption: 'wrong algebra — verification computes gᶻ = gʳ·(gˣ)ᶜ, which demands addition in the exponent',
        },
      ],
    },
    {
      id: 'l6-2-s2',
      order: 2,
      title: 'Verification',
      instruction:
        'Assemble schnorr_verify — check gᶻ ≟ t·yᶜ where y = gˣ is the public key. Exponent arithmetic: gᶻ = gʳ⁺ᶜˣ = gʳ·(gˣ)ᶜ = t·yᶜ. Equality proves knowledge of x without revealing anything about it.',
      expectedInput: 'commitment t, challenge c, response z, public key y, generator g, prime p',
      expectedOutput: 'True when the proof verifies',
      blocks: [
        { id: 'b1', code: 'def schnorr_verify(t, c, z, y, g, p):', caption: 'signature' },
        {
          id: 'b2',
          code: '    left = pow(g, z, p)',
          caption: 'gᶻ — what the response actually demonstrates',
        },
        {
          id: 'b3',
          code: '    right = (t * pow(y, c, p)) % p',
          caption: 't·yᶜ — commitment times public key to the challenge',
        },
        {
          id: 'b4',
          code: '    return left == right',
          caption: 'equality in the group IS the proof — no secrets exposed anywhere',
        },
        {
          id: 'b5',
          code: '    right = (t + pow(y, c, p)) % p',
          caption: 'adding group elements — group operation here is multiplication mod p; addition breaks the algebra',
        },
      ],
    },
    {
      id: 'l6-2-s3',
      order: 3,
      title: 'Special soundness extraction',
      instruction:
        'Assemble schnorr_extract — if a prover ever answers TWO different challenges with the SAME commitment, the two responses subtract to cancel r: z₁ − z₂ = (c₁ − c₂)·x. Solving yields the secret — the mathematical proof that reuse is fatal and that only a real knower can answer consistently.',
      expectedInput: 'two transcripts (c₁, z₁), (c₂, z₂) sharing one commitment, order q',
      expectedOutput: 'the extracted secret x',
      blocks: [
        { id: 'b1', code: 'def schnorr_extract(c1, z1, c2, z2, q):', caption: 'signature' },
        {
          id: 'b2',
          code: '    return ((z1 - z2) * pow(c1 - c2, -1, q)) % q',
          caption: 'divide the response difference by the challenge difference — r cancels, x remains',
        },
        {
          id: 'b3',
          code: '    return ((z1 + z2) * pow(c1 + c2, -1, q)) % q',
          caption: 'adding — the randomness reinforces instead of cancelling; nothing extracts',
        },
      ],
    },
  ],
};
