import type { LabExercise } from '../types';

// Lesson 3.2 — Stream Ciphers & Pseudo-Random Generators.
// Solutions concatenate into valid Python (stdlib only). LFSR state is an
// integer; taps are bit positions (0-indexed from the low/output end).
export const l3_2Exercise: LabExercise = {
  labSlug: 'stream-ciphers-lfsr',
  title: 'Stream Ciphers & LFSRs in Code',
  intro:
    'Build the stream-cipher pipeline end to end: keystream XOR encryption, a linear feedback shift register as the pseudo-random source, and the period measurement that exposes when a register is too weak to use.',
  steps: [
    {
      id: 'l3-2-s1',
      order: 1,
      title: 'One-time pad principle',
      instruction:
        'Assemble xor_stream — encryption is bitwise XOR of plaintext with a keystream. Decryption is the SAME operation, because XOR is its own inverse. This symmetry is the heart of every stream cipher.',
      expectedInput: 'message bytes and keystream bytes (equal length)',
      expectedOutput: 'bytes of message ⊕ keystream',
      blocks: [
        { id: 'b1', code: 'def xor_stream(message, keystream):', caption: 'signature' },
        {
          id: 'b2',
          code: '    return bytes(m ^ k for m, k in zip(message, keystream))',
          caption: 'pairwise XOR — self-inverse, so encrypt and decrypt are one function',
        },
        {
          id: 'b3',
          code: '    return bytes((m + k) % 256 for m, k in zip(message, keystream))',
          caption: 'byte addition — not self-inverse, so decryption needs a different algorithm',
        },
      ],
    },
    {
      id: 'l3-2-s2',
      order: 2,
      title: 'LFSR step',
      instruction:
        'Assemble lfsr_step — shift the register right, emitting the low bit, and feed back the XOR of the tapped positions into the top. Linear feedback in GF(2) means XOR and nothing else.',
      expectedInput: 'state integer, list of tap positions, register width n',
      expectedOutput: '(output_bit, new_state)',
      blocks: [
        { id: 'b1', code: 'def lfsr_step(state, taps, n):', caption: 'signature' },
        { id: 'b2', code: '    output = state & 1', caption: 'the low bit leaves the register' },
        { id: 'b3', code: '    feedback = 0', caption: 'accumulate the feedback bit' },
        { id: 'b4', code: '    for t in taps:', caption: 'each tap contributes its bit' },
        {
          id: 'b5',
          code: '        feedback ^= (state >> t) & 1',
          caption: 'XOR-fold the tapped bits — linearity means XOR only',
        },
        {
          id: 'b6',
          code: '    state = (state >> 1) | (feedback << (n - 1))',
          caption: 'shift down, inject feedback at the TOP of an n-bit register',
        },
        { id: 'b7', code: '    return output, state', caption: 'emitted bit and advanced state' },
        {
          id: 'b8',
          code: '        feedback += (state >> t) & 1',
          caption: 'integer addition of taps — nonlinear, and wrong: feedback must live in GF(2)',
        },
      ],
    },
    {
      id: 'l3-2-s3',
      order: 3,
      title: 'Period measurement',
      instruction:
        'Assemble lfsr_period — run the register until the state returns to its seed. A maximal n-bit LFSR cycles through 2ⁿ − 1 nonzero states; anything shorter betrays structure an attacker can exploit.',
      expectedInput: 'seed state, taps, width n, iteration cap',
      expectedOutput: 'number of steps until the state repeats the seed',
      blocks: [
        { id: 'b1', code: 'def lfsr_period(seed, taps, n, cap):', caption: 'signature' },
        { id: 'b2', code: '    state = seed', caption: 'start at the seed' },
        { id: 'b3', code: '    for steps in range(1, cap + 1):', caption: 'count steps as we advance' },
        {
          id: 'b4',
          code: '        _, state = lfsr_step(state, taps, n)',
          caption: 'advance one clock — output bit is not needed here',
        },
        {
          id: 'b5',
          code: '        if state == seed:\n            return steps',
          caption: 'state repetition closes the cycle — that count IS the period',
        },
        {
          id: 'b6',
          code: '    raise ValueError("period exceeds cap — suspiciously long or stuck")',
          caption: 'no repetition within the cap means something is off',
        },
        {
          id: 'b7',
          code: '        if output == seed:',
          caption: 'comparing a single output BIT to the full state — the state is what must repeat',
        },
      ],
    },
  ],
};
