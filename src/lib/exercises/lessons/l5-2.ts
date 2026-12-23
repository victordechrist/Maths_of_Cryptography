import type { LabExercise } from '../types';

// Lesson 5.2 — ECDH & ECDSA Protocols.
// Solutions concatenate into valid Python (stdlib only). Steps assume
// point_add/point_mul style arithmetic as implemented in 5.1; here the
// arithmetic functions are threaded through as parameters.
export const l5_2Exercise: LabExercise = {
  labSlug: 'ecdh-ecdsa-protocols',
  title: 'ECDH & ECDSA in Code',
  intro:
    'Build the two protocols that dominate modern elliptic curve deployment: the ECDH shared secret, the ECDSA sign/verify pair, and the nonce-reuse attack that emptied real wallets.',
  steps: [
    {
      id: 'l5-2-s1',
      order: 1,
      title: 'ECDH shared secret',
      instruction:
        'Assemble ecdh_shared — each side multiplies THEIR public point by its own private scalar. Because dₐ·(d_b·G) = d_b·(dₐ·G), both arrive at the same point; its x-coordinate becomes the shared key.',
      expectedInput: 'their public point, your private scalar, scalar-multiply function mul, curve order irrelevant here',
      expectedOutput: 'x-coordinate of the shared point',
      blocks: [
        { id: 'b1', code: 'def ecdh_shared(their_public_point, my_private_scalar, mul):', caption: 'signature' },
        {
          id: 'b2',
          code: '    shared_point = mul(their_public_point, my_private_scalar)',
          caption: 'scalar-multiply THEIR point by YOUR secret — scalars commute, points agree',
        },
        {
          id: 'b3',
          code: '    return shared_point[0]',
          caption: 'the x-coordinate is the shared secret material',
        },
        {
          id: 'b4',
          code: '    return their_public_point[0] * my_private_scalar',
          caption: 'multiplying raw coordinates — the group law is point multiplication, not coordinate multiplication',
        },
      ],
    },
    {
      id: 'l5-2-s2',
      order: 2,
      title: 'ECDSA signing',
      instruction:
        'Assemble ecdsa_sign — pick a random k, set r to the x-coordinate of k·G, then s = k⁻¹(z + r·d) mod n. The private key d enters only inside s, masked by the ephemeral inverse.',
      expectedInput: 'message hash z, private key d, ephemeral k, generator G, order n, mul function',
      expectedOutput: 'signature pair (r, s)',
      blocks: [
        { id: 'b1', code: 'def ecdsa_sign(z, d, k, G, n, mul):', caption: 'signature' },
        {
          id: 'b2',
          code: '    R = mul(G, k)\n    r = R[0] % n',
          caption: 'commit to the ephemeral key by publishing only x(k·G)',
        },
        {
          id: 'b3',
          code: '    s = (pow(k, -1, n) * (z + r * d)) % n',
          caption: 'the signature equation — k⁻¹ ties r and d together inside the field of order n',
        },
        { id: 'b4', code: '    return r, s', caption: 'the pair a verifier can check without d' },
        {
          id: 'b5',
          code: '    s = (pow(k, -1, n) * (z + d)) % n',
          caption: 'dropping r·d down to d — verification algebra no longer closes; signatures will not verify',
        },
      ],
    },
    {
      id: 'l5-2-s3',
      order: 3,
      title: 'Nonce reuse key theft',
      instruction:
        'Assemble ecdsa_crack_nonce_reuse — two signatures over different messages with the SAME k share r. Subtracting the s-values cancels d partially; solving the resulting linear equation recovers first k, then the private key itself.',
      expectedInput: 'two signatures (r, s₁), (r, s₂) over hashes z₁, z₂ sharing one nonce, order n',
      expectedOutput: '(k, d) — the ephemeral nonce and the private key',
      blocks: [
        { id: 'b1', code: 'def ecdsa_crack_nonce_reuse(r, s1, z1, s2, z2, n):', caption: 'signature' },
        {
          id: 'b2',
          code: '    k = ((z1 - z2) * pow(s1 - s2, -1, n)) % n',
          caption: 's₁ − s₂ = k⁻¹(z₁ − z₂), so k = (z₁ − z₂)/(s₁ − s₂) — pure linear algebra',
        },
        {
          id: 'b3',
          code: '    d = ((s1 * k - z1) * pow(r, -1, n)) % n',
          caption: 'rearranging s·k = z + r·d exposes the private key completely',
        },
        { id: 'b4', code: '    return k, d', caption: 'one reused nonce, total key compromise' },
        {
          id: 'b5',
          code: '    k = ((z1 + z2) * pow(s1 + s2, -1, n)) % n',
          caption: 'adding instead of subtracting — the shared terms reinforce instead of cancelling',
        },
      ],
    },
  ],
};
