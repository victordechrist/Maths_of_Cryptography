import type { LabExercise } from '../types';

// Lesson 3.1 — Classical Ciphers & Cryptanalysis.
// Solutions concatenate into valid Python (stdlib only).
export const l3_1Exercise: LabExercise = {
  labSlug: 'classical-ciphers-cryptanalysis',
  title: 'Classical Ciphers in Code',
  intro:
    'Build the classical cipher toolkit — Caesar encryption, brute-force cryptanalysis by frequency scoring, and the Vigenère cipher — and see exactly why none of them survive a determined attacker.',
  steps: [
    {
      id: 'l3-1-s1',
      order: 1,
      title: 'Caesar shift',
      instruction:
        'Assemble caesar_encrypt — every letter shifts forward by key positions in the alphabet, wrapping around modulo 26. Positions are numbers first, letters only at the end.',
      expectedInput: 'plaintext string (lowercase a-z) and integer key',
      expectedOutput: 'ciphertext with every letter shifted by key mod 26',
      blocks: [
        { id: 'b1', code: 'def caesar_encrypt(plaintext, key):', caption: 'signature' },
        { id: 'b2', code: '    result = []', caption: 'collect shifted characters' },
        { id: 'b3', code: '    for ch in plaintext:', caption: 'one character at a time' },
        { id: 'b4', code: '        position = ord(ch) - ord("a")', caption: 'letters become numbers 0–25' },
        {
          id: 'b5',
          code: '        shifted = (position + key) % 26',
          caption: 'the shift, wrapped mod 26 — the group structure of the cipher',
        },
        {
          id: 'b6',
          code: '        result.append(chr(shifted + ord("a")))',
          caption: 'numbers become letters again',
        },
        { id: 'b7', code: '    return "".join(result)', caption: 'assemble the ciphertext' },
        {
          id: 'b8',
          code: '        shifted = position + key',
          caption: 'no modular wrap — letters past z escape the alphabet entirely',
        },
      ],
    },
    {
      id: 'l3-1-s2',
      order: 2,
      title: 'Brute-force cryptanalysis',
      instruction:
        'Assemble crack_caesar — the key space is only 25, so try every shift and score each decryption by counting common English letters (e, t, a, o). The correct key wins because real language has structure; noise does not.',
      expectedInput: 'ciphertext string',
      expectedOutput: '(key, plaintext) of the most English-looking decryption',
      blocks: [
        { id: 'b1', code: 'def crack_caesar(ciphertext):', caption: 'signature' },
        { id: 'b2', code: '    best_key = 0\n    best_score = -1\n    best_text = ""', caption: 'track the leader' },
        { id: 'b3', code: '    for key in range(1, 26):', caption: 'the entire key space fits in one loop' },
        {
          id: 'b4',
          code: '        candidate = ""\n        for ch in ciphertext:\n            position = ord(ch) - ord("a")\n            candidate += chr((position - key) % 26 + ord("a"))',
          caption: 'decrypt by shifting BACKWARD — encryption went forward',
        },
        {
          id: 'b5',
          code: '        score = sum(candidate.count(letter) for letter in "etaoin")',
          caption: 'frequency of common letters is the English-ness score',
        },
        {
          id: 'b6',
          code: '        if score > best_score:\n            best_key, best_score, best_text = key, score, candidate',
          caption: 'keep the champion',
        },
        { id: 'b7', code: '    return best_key, best_text', caption: 'the most plausible decryption' },
        {
          id: 'b8',
          code: '    for key in range(1, 256):',
          caption: 'scanning byte values — the Caesar key space is alphabet size, not byte size',
        },
      ],
    },
    {
      id: 'l3-1-s3',
      order: 3,
      title: 'Vigenère cipher',
      instruction:
        'Assemble vigenere_encrypt — a polyalphabetic cipher: the key repeats over the message, and each letter shifts by its own key letter. One alphabet becomes many, which is why frequency analysis must first find the key length.',
      expectedInput: 'plaintext and keyword (both lowercase a-z)',
      expectedOutput: 'ciphertext with position-dependent shifts',
      blocks: [
        { id: 'b1', code: 'def vigenere_encrypt(plaintext, keyword):', caption: 'signature' },
        { id: 'b2', code: '    result = []', caption: 'collect ciphertext letters' },
        { id: 'b3', code: '    for i, ch in enumerate(plaintext):', caption: 'position matters — the index chooses the key letter' },
        {
          id: 'b4',
          code: '        shift = ord(keyword[i % len(keyword)]) - ord("a")',
          caption: 'the key repeats cyclically — modular indexing into the keyword',
        },
        {
          id: 'b5',
          code: '        position = ord(ch) - ord("a")\n        result.append(chr((position + shift) % 26 + ord("a")))',
          caption: 'Caesar-shift by THIS position’s key letter',
        },
        { id: 'b6', code: '    return "".join(result)', caption: 'assemble ciphertext' },
        {
          id: 'b7',
          code: '        shift = ord(keyword[0]) - ord("a")',
          caption: 'always the first key letter — that is Caesar, not Vigenère',
        },
      ],
    },
  ],
};
