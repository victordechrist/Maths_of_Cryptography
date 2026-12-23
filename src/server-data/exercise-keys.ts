import 'server-only';

/**
 * Server-only exercise answer keys. Solutions and distractor flags must never
 * reach the client bundle — the check endpoint compares against these and
 * returns only pass/fail plus how many positions are correct.
 *
 * Keyed by labSlug → stepId. When adding an exercise under
 * src/lib/exercises/lessons/, add its key here in the same commit.
 */

export interface ExerciseStepKey {
  solution: string[];
  distractors: string[];
}

export const EXERCISE_KEYS: Record<string, Record<string, ExerciseStepKey>> = {
  'divisibility-euclidean-algorithm': {
    'l1-1-s1': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'], distractors: ['b9'] },
    'l1-1-s2': { solution: ['b1', 'b2', 'b3', 'b4'], distractors: ['b5'] },
    'l1-1-s3': { solution: ['b1', 'b2', 'b3'], distractors: ['b4'] },
  },
  'modular-arithmetic-congruences': {
    'l1-2-s1': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'], distractors: ['b8'] },
    'l1-2-s2': { solution: ['b1', 'b2', 'b3'], distractors: ['b4'] },
    'l1-2-s3': { solution: ['b1', 'b2', 'b3', 'b4', 'b5'], distractors: ['b6'] },
  },
  'primes-and-primality-testing': {
    'l1-3-s1': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'], distractors: ['b8'] },
    'l1-3-s2': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'], distractors: ['b8'] },
    'l1-3-s3': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'], distractors: ['b8'] },
  },
  'chinese-remainder-theorem': {
    'l1-4-s1': { solution: ['b1', 'b2', 'b3', 'b4', 'b5'], distractors: ['b6'] },
    'l1-4-s2': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'], distractors: ['b9'] },
    'l1-4-s3': { solution: ['b1', 'b2', 'b3', 'b4', 'b5'], distractors: ['b6'] },
  },
  'group-theory-cyclic-groups': {
    'l2-1-s1': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'], distractors: ['b7'] },
    'l2-1-s2': { solution: ['b1', 'b2'], distractors: ['b3'] },
    'l2-1-s3': { solution: ['b1', 'b2', 'b3', 'b4'], distractors: ['b5'] },
  },
  'ring-theory-polynomials': {
    'l2-2-s1': { solution: ['b1', 'b2', 'b3', 'b4'], distractors: ['b5'] },
    'l2-2-s2': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'], distractors: ['b7'] },
    'l2-2-s3': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'], distractors: ['b8'] },
  },
  'finite-fields-galois-fields': {
    'l2-3-s1': { solution: ['b1', 'b2'], distractors: ['b3'] },
    'l2-3-s2': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9'], distractors: ['b10'] },
    'l2-3-s3': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9'], distractors: ['b10'] },
  },
  'classical-ciphers-cryptanalysis': {
    'l3-1-s1': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'], distractors: ['b8'] },
    'l3-1-s2': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'], distractors: ['b8'] },
    'l3-1-s3': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'], distractors: ['b7'] },
  },
  'stream-ciphers-lfsr': {
    'l3-2-s1': { solution: ['b1', 'b2'], distractors: ['b3'] },
    'l3-2-s2': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'], distractors: ['b8'] },
    'l3-2-s3': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'], distractors: ['b7'] },
  },
  'block-ciphers-aes-math': {
    'l3-3-s1': { solution: ['b1', 'b2'], distractors: ['b3'] },
    'l3-3-s2': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'], distractors: ['b8'] },
    'l3-3-s3': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9', 'b10'], distractors: ['b11'] },
  },
  'hash-functions-mac': {
    'l3-4-s1': { solution: ['b1', 'b2', 'b3', 'b4', 'b5'], distractors: ['b6'] },
    'l3-4-s2': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'], distractors: ['b7'] },
    'l3-4-s3': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'], distractors: ['b7'] },
  },
  'rsa-cryptosystem-factorization': {
    'l4-1-s1': { solution: ['b1', 'b2', 'b3', 'b4', 'b5'], distractors: ['b6'] },
    'l4-1-s2': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'], distractors: ['b7'] },
    'l4-1-s3': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'], distractors: ['b9'] },
  },
  'diffie-hellman-discrete-log': {
    'l4-2-s1': { solution: ['b1', 'b2'], distractors: ['b3'] },
    'l4-2-s2': { solution: ['b1', 'b2'], distractors: ['b3'] },
    'l4-2-s3': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'], distractors: ['b7'] },
  },
  'elgamal-digital-signatures': {
    'l4-3-s1': { solution: ['b1', 'b2', 'b3', 'b4', 'b5'], distractors: ['b6'] },
    'l4-3-s2': { solution: ['b1', 'b2', 'b3'], distractors: ['b4'] },
    'l4-3-s3': { solution: ['b1', 'b2'], distractors: ['b3'] },
  },
  'elliptic-curves-real-finite-fields': {
    'l5-1-s1': { solution: ['b1', 'b2', 'b3', 'b4'], distractors: ['b5'] },
    'l5-1-s2': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'], distractors: ['b9'] },
    'l5-1-s3': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'], distractors: ['b9'] },
  },
  'ecdh-ecdsa-protocols': {
    'l5-2-s1': { solution: ['b1', 'b2', 'b3'], distractors: ['b4'] },
    'l5-2-s2': { solution: ['b1', 'b2', 'b3', 'b4'], distractors: ['b5'] },
    'l5-2-s3': { solution: ['b1', 'b2', 'b3', 'b4'], distractors: ['b5'] },
  },
  'pairing-based-cryptography': {
    'l5-3-s1': { solution: ['b1', 'b2', 'b3', 'b4'], distractors: ['b5'] },
    'l5-3-s2': { solution: ['b1', 'b2', 'b3', 'b4'], distractors: ['b5'] },
    'l5-3-s3': { solution: ['b1', 'b2', 'b3', 'b4'], distractors: ['b5'] },
  },
  'lattice-based-cryptography-lwe': {
    'l6-1-s1': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'], distractors: ['b7'] },
    'l6-1-s2': { solution: ['b1', 'b2', 'b3', 'b4', 'b5'], distractors: ['b6'] },
    'l6-1-s3': { solution: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'], distractors: ['b8'] },
  },
  'zero-knowledge-proofs': {
    'l6-2-s1': { solution: ['b1', 'b2'], distractors: ['b3'] },
    'l6-2-s2': { solution: ['b1', 'b2', 'b3', 'b4'], distractors: ['b5'] },
    'l6-2-s3': { solution: ['b1', 'b2'], distractors: ['b3'] },
  },
  'homomorphic-encryption-mpc': {
    'l6-3-s1': { solution: ['b1', 'b2', 'b3', 'b4', 'b5'], distractors: ['b6'] },
    'l6-3-s2': { solution: ['b1', 'b2', 'b3'], distractors: ['b4'] },
    'l6-3-s3': { solution: ['b1', 'b2'], distractors: ['b3'] },
  },
};

export function getExerciseStepKey(labSlug: string, stepId: string): ExerciseStepKey | undefined {
  return EXERCISE_KEYS[labSlug]?.[stepId];
}
