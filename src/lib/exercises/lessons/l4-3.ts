import type { LabExercise } from '../types';

// Lesson 4.3 — ElGamal Cryptosystem & Digital Signatures.
// Solutions concatenate into valid Python (stdlib only).
export const l4_3Exercise: LabExercise = {
  labSlug: 'elgamal-digital-signatures',
  title: 'ElGamal & Signatures in Code',
  intro:
    'Build ElGamal encryption with its ephemeral-key randomness, the signature scheme’s sign/verify pair, and the catastrophic nonce-reuse attack that random ephemeral keys exist to prevent.',
  steps: [
    {
      id: 'l4-3-s1',
      order: 1,
      title: 'ElGamal encryption',
      instruction:
        'Assemble elgamal_encrypt — pick a fresh ephemeral k, send c₁ = gᵏ alongside c₂ = m·yᵏ where y is the recipient’s public key. Decryption divides out yᵏ as (c₁)ˣ using the private key. The randomness is why identical messages encrypt differently every time.',
      expectedInput: 'message m, public key y, generator g, prime p, ephemeral k',
      expectedOutput: 'ciphertext pair (c₁, c₂)',
      blocks: [
        { id: 'b1', code: 'def elgamal_encrypt(m, y, g, p, k):', caption: 'signature' },
        { id: 'b2', code: '    c1 = pow(g, k, p)', caption: 'the ephemeral public key — randomizes every ciphertext' },
        {
          id: 'b3',
          code: '    shared = pow(y, k, p)',
          caption: 'yᵏ = gˣᵏ — a one-time Diffie-Hellman secret with the recipient',
        },
        {
          id: 'b4',
          code: '    c2 = (m * shared) % p',
          caption: 'mask the message with the shared secret',
        },
        { id: 'b5', code: '    return c1, c2', caption: 'the pair travels together' },
        {
          id: 'b6',
          code: '    shared = pow(g, k, p)',
          caption: 'using gᵏ as the mask — the recipient cannot remove it, since it IS public',
        },
      ],
    },
    {
      id: 'l4-3-s2',
      order: 2,
      title: 'ElGamal decryption',
      instruction:
        'Assemble elgamal_decrypt — the receiver computes (c₁)ˣ = gᵏˣ = yᵏ, the same mask, and removes it by multiplying with its modular inverse. The private key never leaves the receiver.',
      expectedInput: 'ciphertext pair (c₁, c₂), private key x, prime p',
      expectedOutput: 'recovered message m',
      blocks: [
        { id: 'b1', code: 'def elgamal_decrypt(c1, c2, x, p):', caption: 'signature' },
        {
          id: 'b2',
          code: '    shared = pow(c1, x, p)',
          caption: 'recompute the mask: (gᵏ)ˣ = gᵏˣ — same value, other side',
        },
        {
          id: 'b3',
          code: '    return (c2 * pow(shared, -1, p)) % p',
          caption: 'divide out the mask via its modular inverse',
        },
        {
          id: 'b4',
          code: '    return (c2 - shared) % p',
          caption: 'subtracting the mask — the masking operation is multiplication, not addition',
        },
      ],
    },
    {
      id: 'l4-3-s3',
      order: 3,
      title: 'Nonce-reuse catastrophe',
      instruction:
        'Assemble extract_mask — if the sender ever reuses an ephemeral k, two ciphertexts share one mask. Dividing c₂ of one message by the other cancels the mask entirely and leaks the ratio of plaintexts. This is why k must NEVER repeat.',
      expectedInput: 'two ciphertext pairs (c₁, c₂) and (c₁′, c₂′) encrypted with the same k',
      expectedOutput: 'm₁·m₂⁻¹ mod p — plaintext information leaked with zero keys',
      blocks: [
        { id: 'b1', code: 'def extract_plaintext_ratio(c2_first, c2_second, p):', caption: 'signature' },
        {
          id: 'b2',
          code: '    return (c2_first * pow(c2_second, -1, p)) % p',
          caption: 'the shared mask divides out — what remains is pure plaintext ratio',
        },
        {
          id: 'b3',
          code: '    return (c2_first - c2_second) % p',
          caption: 'subtraction — the mask is multiplicative; only division cancels it',
        },
      ],
    },
  ],
};
