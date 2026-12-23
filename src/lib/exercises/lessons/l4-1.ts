import type { LabExercise } from '../types';

// Lesson 4.1 — RSA Cryptosystem & Integer Factorization.
// Solutions concatenate into valid Python (stdlib only).
export const l4_1Exercise: LabExercise = {
  labSlug: 'rsa-cryptosystem-factorization',
  title: 'RSA in Code',
  intro:
    'Build RSA end to end: key generation through the modular inverse, the encrypt/decrypt round trip powered by Euler’s theorem, and the factorization attack that reveals why small primes are fatal.',
  steps: [
    {
      id: 'l4-1-s1',
      order: 1,
      title: 'Key generation',
      instruction:
        'Assemble rsa_keygen — n = pq, φ(n) = (p−1)(q−1), and the private exponent d is the inverse of e mod φ(n). The inverse is the entire trapdoor: easy with the factors, hopeless without them.',
      expectedInput: 'distinct primes p, q and public exponent e coprime to φ(n)',
      expectedOutput: '((n, e), (n, d)) — public and private key pairs',
      blocks: [
        { id: 'b1', code: 'def rsa_keygen(p, q, e):', caption: 'signature' },
        { id: 'b2', code: '    n = p * q', caption: 'the public modulus' },
        {
          id: 'b3',
          code: '    phi = (p - 1) * (q - 1)',
          caption: 'Euler’s totient — counting units mod n REQUIRES the factors',
        },
        {
          id: 'b4',
          code: '    d = pow(e, -1, phi)',
          caption: 'the trapdoor: ed ≡ 1 (mod φ(n)) — one inversion, secretly easy',
        },
        { id: 'b5', code: '    return (n, e), (n, d)', caption: 'public pair, private pair' },
        {
          id: 'b6',
          code: '    phi = p * q - 1',
          caption: 'wrong totient — φ(pq) is a product of decremented primes, not a decrement of the product',
        },
      ],
    },
    {
      id: 'l4-1-s2',
      order: 2,
      title: 'Textbook RSA round trip',
      instruction:
        'Assemble rsa_encrypt and rsa_decrypt — exponentiation mod n in both directions. Because ed ≡ 1 (mod φ(n)), Euler’s theorem guarantees (mᵉ)ᵈ ≡ m. Textbook RSA only: real systems need padding.',
      expectedInput: 'message integer m < n, key pair (n, exponent)',
      expectedOutput: 'ciphertext c = mᵉ mod n; decryption recovers m exactly',
      blocks: [
        { id: 'b1', code: 'def rsa_encrypt(m, public_key):', caption: 'signature' },
        { id: 'b2', code: '    n, e = public_key', caption: 'unpack' },
        {
          id: 'b3',
          code: '    return pow(m, e, n)',
          caption: 'modular exponentiation — fast even for huge exponents',
        },
        { id: 'b4', code: 'def rsa_decrypt(c, private_key):', caption: 'the inverse operation' },
        { id: 'b5', code: '    n, d = private_key', caption: 'unpack' },
        {
          id: 'b6',
          code: '    return pow(c, d, n)',
          caption: '(mᵉ)ᵈ = mᵉᵈ ≡ m¹ — Euler’s theorem does the work',
        },
        {
          id: 'b7',
          code: '    return pow(m * e, 1, n)',
          caption: 'multiplying instead of exponentiating — no security, wrong mathematics',
        },
      ],
    },
    {
      id: 'l4-1-s3',
      order: 3,
      title: 'The factorization attack',
      instruction:
        'Assemble crack_rsa_trial — given only the public key, factor n by trial division up to √n, recompute φ(n), and derive the private exponent. RSA’s security IS the hardness of this loop — which is why moduli must be enormous.',
      expectedInput: 'public key (n, e) with small n',
      expectedOutput: 'recovered private exponent d',
      blocks: [
        { id: 'b1', code: 'def crack_rsa_trial(public_key):', caption: 'signature' },
        { id: 'b2', code: '    n, e = public_key', caption: 'everything the attacker legitimately knows' },
        { id: 'b3', code: '    p = None', caption: 'the factor we are hunting' },
        { id: 'b4', code: '    for candidate in range(2, int(n ** 0.5) + 1):', caption: 'factors come in pairs — stop at √n' },
        {
          id: 'b5',
          code: '        if n % candidate == 0:\n            p = candidate\n            break',
          caption: 'first divisor found is a prime factor',
        },
        { id: 'b6', code: '    q = n // p', caption: 'the cofactor' },
        {
          id: 'b7',
          code: '    phi = (p - 1) * (q - 1)',
          caption: 'with factors in hand, the totient is trivial — the trapdoor inverts',
        },
        { id: 'b8', code: '    return pow(e, -1, phi)', caption: 'the private exponent, stolen' },
        {
          id: 'b9',
          code: '    for candidate in range(2, n):',
          caption: 'scanning to n — correct but needlessly slow; √n suffices',
        },
      ],
    },
  ],
};
