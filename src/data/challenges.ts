// Client-safe challenge content. Answers and solution explanations live
// server-side in src/server-data/challenge-keys.ts — verification happens
// exclusively through /api/challenge/verify.

export interface Challenge {
  id: string
  title: string
  level: "Beginner" | "Intermediate" | "Advanced"
  topic: string
  prompt: string
  ciphertextOrGiven: string
  hint: string
}

export const CHALLENGES: Challenge[] = [
  {
    id: "ch1",
    title: "Challenge 1: Decrypt the Caesar Shift",
    level: "Beginner",
    topic: "Classical Cryptography",
    prompt: "An intercepted encrypted message reads below. Decrypt the message using frequency or brute-force shift analysis.",
    ciphertextOrGiven: "KHOOR ZRUOG",
    hint: "Try shift $k = 3$. Reverse shift each letter by subtracting 3 positions in the alphabet.",
  },
  {
    id: "ch2",
    title: "Challenge 2: Modular Inverse Extraction",
    level: "Intermediate",
    topic: "Number Theory",
    prompt: "Compute the multiplicative inverse $x = 17^{-1} \\bmod 31$, i.e., the unique integer $x \\in [1, 30]$ satisfying $17x \\equiv 1 \\pmod{31}$.",
    ciphertextOrGiven: "17 * x ≡ 1 (mod 31)",
    hint: "Use the Extended Euclidean Algorithm on $(31, 17)$: $31 = 1(17) + 14 \\implies 17 = 1(14) + 3 \\implies 14 = 4(3) + 2 \\implies 3 = 1(2) + 1$.",
  },
  {
    id: "ch3",
    title: "Challenge 3: RSA Modulus & Totient Break",
    level: "Intermediate",
    topic: "Public-Key Infrastructure",
    prompt: "An adversary uses public key $(e = 7, n = 143)$. Factor $n$ to determine $(p, q)$, compute $\\phi(n)$, and find private exponent $d = e^{-1} \\bmod \\phi(n)$.",
    ciphertextOrGiven: "n = 143, e = 7",
    hint: "$143 = 11 \\times 13$. $\\phi(143) = (11-1)(13-1) = 120$. Find $7^{-1} \\bmod 120$.",
  },
  {
    id: "ch4",
    title: "Challenge 4: Diffie-Hellman Key Intercept",
    level: "Advanced",
    topic: "Key Exchange Protocols",
    prompt: "Public parameters are $p = 23, g = 5$. Alice sends $A = 8$, Bob sends $B = 19$. Eve discovers Alice's secret key is $a = 6$. What is the shared secret $S$?",
    ciphertextOrGiven: "p = 23, g = 5, A = 8, B = 19, a = 6",
    hint: "Eve calculates shared secret $S = B^a \\bmod p = 19^6 \\bmod 23$.",
  },
]
