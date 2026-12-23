import type { LabExercise } from '../types';

// Lesson 3.4 — Hash Functions & Message Authentication.
// Solutions concatenate into valid Python (stdlib only).
export const l3_4Exercise: LabExercise = {
  labSlug: 'hash-functions-mac',
  title: 'Hashing & MACs in Code',
  intro:
    'Build the iterated structure of a Merkle–Damgård hash, the padding scheme that makes it well-defined, and the HMAC construction that turns a hash into a keyed authentication code — plus the reason naive key-prefixing fails.',
  steps: [
    {
      id: 'l3-4-s1',
      order: 1,
      title: 'Merkle–Damgård iteration',
      instruction:
        'Assemble merkle_damgard — the compression function chains fixed-size blocks: each step mixes the chaining value with one message block, and the output of each round becomes the input of the next.',
      expectedInput: 'list of message blocks, compression function compress(cv, block), initial value iv',
      expectedOutput: 'final chaining value — the digest',
      blocks: [
        { id: 'b1', code: 'def merkle_damgard(blocks, compress, iv):', caption: 'signature' },
        { id: 'b2', code: '    cv = iv', caption: 'chaining starts at the fixed IV' },
        { id: 'b3', code: '    for block in blocks:', caption: 'one block at a time, in order' },
        {
          id: 'b4',
          code: '        cv = compress(cv, block)',
          caption: 'the chain: output feeds the next input — order matters',
        },
        { id: 'b5', code: '    return cv', caption: 'last chaining value is the digest' },
        {
          id: 'b6',
          code: '        cv = compress(block, cv)',
          caption: 'swapped arguments — the chaining value must dominate the chain, not the message',
        },
      ],
    },
    {
      id: 'l3-4-s2',
      order: 2,
      title: 'Padding with length encoding',
      instruction:
        'Assemble pad_message — padding must be unambiguous AND encode the message length, or length-extension and collision tricks open up. Append a 1 bit, zeros to fill, then the length as a fixed-size integer.',
      expectedInput: 'message as a bit string of 0/1 characters, block size in bits',
      expectedOutput: 'padded bit string, multiple of block size, last 8 bits = length',
      blocks: [
        { id: 'b1', code: 'def pad_message(bits, block_size):', caption: 'signature' },
        { id: 'b2', code: '    length = len(bits)', caption: 'remember the true length BEFORE padding' },
        { id: 'b3', code: '    padded = bits + "1"', caption: 'the mandatory 1 bit separates message from padding' },
        {
          id: 'b4',
          code: '    while len(padded) % block_size != block_size - 8:\n        padded += "0"',
          caption: 'zero-fill until exactly 8 bits short of a block boundary — room for the length',
        },
        {
          id: 'b5',
          code: '    padded += format(length, "08b")[-8:]',
          caption: 'append the ORIGINAL length as the final 8 bits — blocks length-extension ambiguity',
        },
        { id: 'b6', code: '    return padded', caption: 'a whole number of blocks, unambiguously decodable' },
        {
          id: 'b7',
          code: '    padded += format(len(padded), "08b")[-8:]',
          caption: 'encoding the PADDED length — circular and useless for verification',
        },
      ],
    },
    {
      id: 'l3-4-s3',
      order: 3,
      title: 'HMAC construction',
      instruction:
        'Assemble hmac_mac — HMAC sandwiches the key: H((K ⊕ opad) ∥ H((K ⊕ ipad) ∥ message)). The nested structure is what stops length-extension; a bare H(K ∥ m) does not.',
      expectedInput: 'key bytes, message bytes, hash function H, block size',
      expectedOutput: 'HMAC tag bytes',
      blocks: [
        { id: 'b1', code: 'def hmac_mac(key, message, H, block_size):', caption: 'signature' },
        {
          id: 'b2',
          code: '    if len(key) > block_size:\n        key = H(key)',
          caption: 'oversized keys are hashed down first — the key must fit one block',
        },
        {
          id: 'b3',
          code: '    key = key.ljust(block_size, b"\\x00")',
          caption: 'zero-pad the key to exactly one block',
        },
        {
          id: 'b4',
          code: '    ipad = bytes(b ^ 0x36 for b in key)\n    opad = bytes(b ^ 0x5C for b in key)',
          caption: 'two distinct pads: 0x36 inner, 0x5c outer',
        },
        {
          id: 'b5',
          code: '    inner = H(ipad + message)',
          caption: 'inner hash absorbs the message FIRST, keyed by ipad',
        },
        {
          id: 'b6',
          code: '    return H(opad + inner)',
          caption: 'outer hash seals the inner digest — the nesting is the security proof’s leverage',
        },
        {
          id: 'b7',
          code: '    return H(key + message)',
          caption: 'naive key prefix — length-extension forgery defeats it completely',
        },
      ],
    },
  ],
};
