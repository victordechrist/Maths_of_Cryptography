import type { LabExercise } from '../types';

// Lesson 5.3 — Pairing-Based Cryptography & Advanced Curves.
// Solutions concatenate into valid Python (stdlib only). At cryptographic
// sizes pairings come from curve geometry (Weil/Tate); here the group is
// small enough to compute the bilinear map directly by discrete log — the
// algebra being demonstrated is identical.
export const l5_3Exercise: LabExercise = {
  labSlug: 'pairing-based-cryptography',
  title: 'Pairing-Based Constructions in Code',
  intro:
    'Build the applications that only bilinear pairings make possible: the pairing itself as a black-box bilinear map, BLS signature verification as a pairing equality, and signature aggregation — many signatures compressed into one.',
  steps: [
    {
      id: 'l5-3-s1',
      order: 1,
      title: 'A bilinear pairing',
      instruction:
        'Assemble pairing — e(gᵃ, gᵇ) must equal e(g, g)ᵃᵇ. In small groups we can recover the exponents by discrete log and multiply them directly. The defining test: e(Pᵏ, Q) = e(P, Q)ᵏ for any scalar k.',
      expectedInput: 'two group elements P, Q, generator g, prime p',
      expectedOutput: 'the pairing value in the target group',
      blocks: [
        { id: 'b1', code: 'def pairing(P, Q, g, p):', caption: 'signature' },
        {
          id: 'b2',
          code: '    a = next(x for x in range(p - 1) if pow(g, x, p) == P)',
          caption: 'small groups allow recovering exponent a by search — at scale this is impossible, which is the point',
        },
        {
          id: 'b3',
          code: '    b = next(x for x in range(p - 1) if pow(g, x, p) == Q)',
          caption: 'recover exponent b likewise',
        },
        {
          id: 'b4',
          code: '    return pow(g, (a * b) % (p - 1), p)',
          caption: 'e(gᵃ, gᵇ) = gᵃᵇ — the exponents MULTIPLY inside the target group',
        },
        {
          id: 'b5',
          code: '    return pow(g, (a + b) % (p - 1), p)',
          caption: 'adding exponents — that is ordinary group multiplication, not a pairing; no new capabilities',
        },
      ],
    },
    {
      id: 'l5-3-s2',
      order: 2,
      title: 'BLS signature verification',
      instruction:
        'Assemble bls_verify — a BLS signature on message m is σ = H(m)ˣ. Verification checks ONE pairing equality: e(σ, g) = e(H(m), y) where y = gˣ is the public key. Both sides equal e(H(m), g)ˣ — and no one but the key holder could produce σ.',
      expectedInput: 'signature sigma, message hash point hm, public key y, generator g, prime p, pairing function e',
      expectedOutput: 'True when the signature is valid',
      blocks: [
        { id: 'b1', code: 'def bls_verify(sigma, hm, y, g, p, e):', caption: 'signature' },
        {
          id: 'b2',
          code: '    left = e(sigma, g, g, p)',
          caption: 'pair the signature with the generator: e(H(m)ˣ, g)',
        },
        {
          id: 'b3',
          code: '    right = e(hm, y, g, p)',
          caption: 'pair the message hash with the public key: e(H(m), gˣ)',
        },
        {
          id: 'b4',
          code: '    return left == right',
          caption: 'bilinearity forces both sides to e(H(m), g)ˣ — equality IS validity',
        },
        {
          id: 'b5',
          code: '    left = e(sigma, y, g, p)',
          caption: 'pairing sigma with the public key — wrong slot; valid signatures now fail and forgeries can pass',
        },
      ],
    },
    {
      id: 'l5-3-s3',
      order: 3,
      title: 'Signature aggregation',
      instruction:
        'Assemble bls_aggregate_verify — signatures on the SAME message from many signers multiply into one: σ = σ₁·σ₂·…·σₙ. Verification pairs the product against the product of public keys. One equality verifies n signers at once.',
      expectedInput: 'list of signatures, message hash point hm, list of public keys, generator g, prime p, pairing e',
      expectedOutput: 'True when every component signature is valid',
      blocks: [
        { id: 'b1', code: 'def bls_aggregate_verify(signatures, hm, public_keys, g, p, e):', caption: 'signature' },
        {
          id: 'b2',
          code: '    agg_sig = 1\n    for sigma in signatures:\n        agg_sig = (agg_sig * sigma) % p',
          caption: 'multiply the signatures — exponents add underneath: H(m)^(x₁+x₂+…)',
        },
        {
          id: 'b3',
          code: '    agg_key = 1\n    for y in public_keys:\n        agg_key = (agg_key * y) % p',
          caption: 'multiply the public keys likewise: g^(x₁+x₂+…)',
        },
        {
          id: 'b4',
          code: '    return e(agg_sig, g, g, p) == e(hm, agg_key, g, p)',
          caption: 'a single pairing equality verifies the whole set — aggregation magic',
        },
        {
          id: 'b5',
          code: '    return all(e(s, g, g, p) == e(hm, public_keys[0], g, p) for s in signatures)',
          caption: 'checking every signature against the FIRST key — aggregation exists to avoid exactly this',
        },
      ],
    },
  ],
};
