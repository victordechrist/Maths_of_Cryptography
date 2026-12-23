// Client-safe quiz content. Correctness and explanations live server-side in
// src/server-data/quiz-keys.ts — scoring happens exclusively through
// /api/quiz/score, which returns feedback only after submission.

export interface QuizOption {
  id: string
  label: string
}

export interface Question {
  id: string
  type: "multiple-choice" | "numeric"
  prompt: string
  options?: QuizOption[]
  hint?: string
}

export interface Quiz {
  lessonSlug: string
  title: string
  description: string
  questions: Question[]
}

export const QUIZZES: Record<string, Quiz> = {
  "divisibility-euclidean-algorithm": {
    "lessonSlug": "divisibility-euclidean-algorithm",
    "title": "Check Your Understanding: Euclidean Algorithm",
    "description": "Test your knowledge on divisibility properties, greatest common divisors, and Bézout's identity.",
    "questions": [
      {
        "id": "q1",
        "type": "multiple-choice",
        "prompt": "What is the Greatest Common Divisor $\\gcd(252, 105)$?",
        "options": [
          {
            "id": "a",
            "label": "7"
          },
          {
            "id": "b",
            "label": "21"
          },
          {
            "id": "c",
            "label": "42"
          },
          {
            "id": "d",
            "label": "105"
          }
        ]
      },
      {
        "id": "q2",
        "type": "numeric",
        "prompt": "For $\\gcd(35, 15) = 5$, find the integer coefficient $x$ in Bézout's identity $35x + 15y = 5$ where $x$ is the smallest non-negative integer.",
        "hint": "Run $35 \\bmod 15$: $35 = 2(15) + 5 \\implies 5 = 1(35) - 2(15)$."
      }
    ]
  },
  "modular-arithmetic-congruences": {
    "lessonSlug": "modular-arithmetic-congruences",
    "title": "Check Your Understanding: Modular Congruences",
    "description": "Assess your understanding of congruence classes and modular inverse computation.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "Compute $7^{-1} \\bmod 11$, i.e., find the modular inverse of 7 modulo 11 in range $[0, 10]$.",
        "hint": "Test $7x \\equiv 1 \\pmod{11}$ for $x \\in \\{1, 2, \\dots, 10\\}$."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "When does a modular inverse $a^{-1} \\pmod m$ exist?",
        "options": [
          {
            "id": "a",
            "label": "Always for any non-zero $a$"
          },
          {
            "id": "b",
            "label": "If and only if $\\gcd(a, m) = 1$"
          },
          {
            "id": "c",
            "label": "Only if $m$ is even"
          },
          {
            "id": "d",
            "label": "If $a > m$"
          }
        ]
      }
    ]
  },
  "rsa-cryptosystem": {
    "lessonSlug": "rsa-cryptosystem",
    "title": "Check Your Understanding: RSA Principles",
    "description": "Verify key calculation, totient function usage, and RSA encryption exponent relations.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "Given primes $p = 61$ and $q = 53$, calculate Euler's totient $\\phi(n)$ where $n = p \\times q$."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Which equation guarantees RSA decryption $m^{ed} \\equiv m \\pmod n$?",
        "options": [
          {
            "id": "a",
            "label": "$ed \\equiv 1 \\pmod{\\phi(n)}$"
          },
          {
            "id": "b",
            "label": "$e + d = n$"
          },
          {
            "id": "c",
            "label": "$e \\times d = n$"
          },
          {
            "id": "d",
            "label": "$e^d \\equiv 1 \\pmod n$"
          }
        ]
      }
    ]
  },
  "diffie-hellman-key-exchange": {
    "lessonSlug": "diffie-hellman-key-exchange",
    "title": "Check Your Understanding: Diffie-Hellman",
    "description": "Test your calculation of shared secrets and understanding of discrete logarithms.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "Let $p = 23$, $g = 5$, Alice's secret $a = 6$, and Bob's public key $B = 19$. Compute Alice's derived shared secret $S = B^a \\bmod p$.",
        "hint": "Use modular exponentiation: $19^2 = 361 \\equiv 16 \\pmod{23}$. $16^3 = 4096 \\equiv 2 \\pmod{23}$."
      }
    ]
  },
  "test-1": {
    "lessonSlug": "test-1",
    "title": "Test 1: Number Theory & Algebra Checkpoint",
    "description": "Twelve auto-graded questions covering modules 1-2: number theory, modular arithmetic, CRT, primes, and abstract algebra.",
    "questions": [
      {
        "id": "q1",
        "type": "multiple-choice",
        "prompt": "What does the Euclidean algorithm compute?",
        "options": [
          {
            "id": "a",
            "label": "gcd(a, b) by repeated replacement of (a, b) with (b, a mod b)"
          },
          {
            "id": "b",
            "label": "The least common multiple directly"
          },
          {
            "id": "c",
            "label": "The modular inverse of a mod b"
          },
          {
            "id": "d",
            "label": "The prime factorization of a"
          }
        ],
        "hint": "Trace remainders: 1071 mod 462 = 147, 462 mod 147 = 21, 147 mod 21 = 0 → gcd 21."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Bézout's identity states that when gcd(a, m) = 1...",
        "options": [
          {
            "id": "a",
            "label": "There exist x, y with ax + my = 1, so x is a mod m's inverse"
          },
          {
            "id": "b",
            "label": "a and m must both be prime"
          },
          {
            "id": "c",
            "label": "a has no inverse mod m"
          },
          {
            "id": "d",
            "label": "x must equal m - 1"
          }
        ],
        "hint": "Solve ax + my = 1 with the Extended Euclidean Algorithm."
      },
      {
        "id": "q3",
        "type": "multiple-choice",
        "prompt": "In modular arithmetic mod m, 'division by a' means...",
        "options": [
          {
            "id": "a",
            "label": "Multiplication by a's modular inverse, which exists iff gcd(a, m) = 1"
          },
          {
            "id": "b",
            "label": "Integer division rounded down"
          },
          {
            "id": "c",
            "label": "Division is always undefined mod m"
          },
          {
            "id": "d",
            "label": "Dividing by zero mod m is allowed"
          }
        ],
        "hint": "Check gcd(a, m) = 1 first, then use the EEA."
      },
      {
        "id": "q4",
        "type": "multiple-choice",
        "prompt": "Fermat's little theorem says that for prime p and a not divisible by p...",
        "options": [
          {
            "id": "a",
            "label": "a^(p-1) ≡ 1 (mod p)"
          },
          {
            "id": "b",
            "label": "a^p ≡ 0 (mod p)"
          },
          {
            "id": "c",
            "label": "a^(p-1) ≡ 0 (mod p)"
          },
          {
            "id": "d",
            "label": "p divides a^(p-1) - 2"
          }
        ],
        "hint": "Compute a^(p-1) mod p; if not 1, p is composite."
      },
      {
        "id": "q5",
        "type": "multiple-choice",
        "prompt": "What makes Miller-Rabin stronger than a single Fermat test?",
        "options": [
          {
            "id": "a",
            "label": "It uses many bases, so a composite passing all rounds is astronomically unlikely"
          },
          {
            "id": "b",
            "label": "It is faster on small numbers"
          },
          {
            "id": "c",
            "label": "It proves primality with certainty"
          },
          {
            "id": "d",
            "label": "It tests all primes up to √n"
          }
        ],
        "hint": "Run several bases; a single failure proves compositeness."
      },
      {
        "id": "q6",
        "type": "multiple-choice",
        "prompt": "The Chinese Remainder Theorem requires the moduli to be...",
        "options": [
          {
            "id": "a",
            "label": "Pairwise coprime, giving a unique solution modulo their product"
          },
          {
            "id": "b",
            "label": "All equal"
          },
          {
            "id": "c",
            "label": "Prime powers only"
          },
          {
            "id": "d",
            "label": "In decreasing order"
          }
        ],
        "hint": "Solve each congruence and combine with the constructive CRT formula."
      },
      {
        "id": "q7",
        "type": "multiple-choice",
        "prompt": "Lagrange's theorem states that in a finite group G...",
        "options": [
          {
            "id": "a",
            "label": "The order of every element divides the order of the group"
          },
          {
            "id": "b",
            "label": "Every element generates the group"
          },
          {
            "id": "c",
            "label": "The group order equals the element order"
          },
          {
            "id": "d",
            "label": "Groups have no notion of order"
          }
        ],
        "hint": "Check ord(g) against |G|; they need not be equal."
      },
      {
        "id": "q8",
        "type": "multiple-choice",
        "prompt": "What makes a finite field GF(p^n) special for cryptography?",
        "options": [
          {
            "id": "a",
            "label": "Every nonzero element has a multiplicative inverse, enabling division everywhere"
          },
          {
            "id": "b",
            "label": "It has no zero divisors only"
          },
          {
            "id": "c",
            "label": "It is always the integers mod p"
          },
          {
            "id": "d",
            "label": "It cannot be computed efficiently"
          }
        ],
        "hint": "Irreducible polynomial modulus gives GF(p^n) from polynomial rings."
      },
      {
        "id": "q9",
        "type": "multiple-choice",
        "prompt": "A cyclic group is one where...",
        "options": [
          {
            "id": "a",
            "label": "A single generator produces every element as a power"
          },
          {
            "id": "b",
            "label": "All elements commute"
          },
          {
            "id": "c",
            "label": "Every element has order 2"
          },
          {
            "id": "d",
            "label": "It has infinitely many elements"
          }
        ],
        "hint": "Find a generator g; every element is some power of g."
      }
    ]
  },
  "test-2": {
    "lessonSlug": "test-2",
    "title": "Test 2: Cipher Suites Checkpoint",
    "description": "Twelve auto-graded questions covering modules 3-4: symmetric ciphers, hashes, RSA, Diffie-Hellman, and ElGamal.",
    "questions": [
      {
        "id": "q1",
        "type": "multiple-choice",
        "prompt": "What are Shannon's two principles of confusion and diffusion?",
        "options": [
          {
            "id": "a",
            "label": "Confusion obscures key-ciphertext relationships; diffusion spreads plaintext statistics"
          },
          {
            "id": "b",
            "label": "Confusion speeds up encryption; diffusion compresses data"
          },
          {
            "id": "c",
            "label": "They are two modes of AES"
          },
          {
            "id": "d",
            "label": "Confusion = hashing, diffusion = encryption"
          }
        ],
        "hint": "Think substitution for confusion, transposition for diffusion."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Why did Vigenère fall to Kasiski examination?",
        "options": [
          {
            "id": "a",
            "label": "Repeated ciphertext patterns reveal the key length, enabling per-position frequency analysis"
          },
          {
            "id": "b",
            "label": "It used too short keys always"
          },
          {
            "id": "c",
            "label": "It was encrypted twice"
          },
          {
            "id": "d",
            "label": "Frequency analysis cannot touch polyalphabetic ciphers"
          }
        ],
        "hint": "Look for repeated digraphs and factor the distances between them."
      },
      {
        "id": "q3",
        "type": "multiple-choice",
        "prompt": "Kerckhoffs's principle states that security must depend on...",
        "options": [
          {
            "id": "a",
            "label": "The secrecy of the key, not the secrecy of the algorithm"
          },
          {
            "id": "b",
            "label": "Keeping the algorithm secret forever"
          },
          {
            "id": "c",
            "label": "Using hardware tokens"
          },
          {
            "id": "d",
            "label": "Never reusing plaintexts"
          }
        ],
        "hint": "Design as if the attacker knows your algorithm."
      },
      {
        "id": "q4",
        "type": "multiple-choice",
        "prompt": "In a stream cipher, what determines security?",
        "options": [
          {
            "id": "a",
            "label": "The unpredictability of the keystream, which is XORed with plaintext"
          },
          {
            "id": "b",
            "label": "The block size of the cipher"
          },
          {
            "id": "c",
            "label": "The number of rounds"
          },
          {
            "id": "d",
            "label": "The key length alone"
          }
        ],
        "hint": "If you can predict the keystream, you recover the plaintext."
      },
      {
        "id": "q5",
        "type": "multiple-choice",
        "prompt": "Why is ECB mode insecure for block ciphers?",
        "options": [
          {
            "id": "a",
            "label": "Identical plaintext blocks produce identical ciphertext blocks, leaking patterns"
          },
          {
            "id": "b",
            "label": "It is too slow"
          },
          {
            "id": "c",
            "label": "It cannot encrypt the last block"
          },
          {
            "id": "d",
            "label": "It requires a secret IV"
          }
        ],
        "hint": "Picture a bitmap encrypted with ECB: the outline survives."
      },
      {
        "id": "q6",
        "type": "multiple-choice",
        "prompt": "What makes nonce reuse catastrophic in CTR or CBC mode?",
        "options": [
          {
            "id": "a",
            "label": "The same keystream XORs two plaintexts, allowing recovery of both"
          },
          {
            "id": "b",
            "label": "It only wastes bandwidth"
          },
          {
            "id": "c",
            "label": "It corrupts the IV chain"
          },
          {
            "id": "d",
            "label": "Nothing — nonces can be reused safely"
          }
        ],
        "hint": "One nonce per key, always."
      },
      {
        "id": "q7",
        "type": "multiple-choice",
        "prompt": "What does the avalanche effect of a cryptographic hash mean?",
        "options": [
          {
            "id": "a",
            "label": "Flipping one input bit changes about half the output bits"
          },
          {
            "id": "b",
            "label": "The hash gets faster with more input"
          },
          {
            "id": "c",
            "label": "Collisions become impossible"
          },
          {
            "id": "d",
            "label": "The digest length doubles"
          }
        ],
        "hint": "Compare digests of 'a' and 'b': they share no visible pattern."
      },
      {
        "id": "q8",
        "type": "multiple-choice",
        "prompt": "Why can't a plain hash authenticate a message?",
        "options": [
          {
            "id": "a",
            "label": "Anyone can compute the hash of a forged message, so origin is unproven"
          },
          {
            "id": "b",
            "label": "Hashes are too slow for authentication"
          },
          {
            "id": "c",
            "label": "Hashes are not reversible"
          },
          {
            "id": "d",
            "label": "HMAC is just a slower hash"
          }
        ],
        "hint": "HMAC(key, message) can only be produced by key holders."
      },
      {
        "id": "q9",
        "type": "multiple-choice",
        "prompt": "Collision resistance means...",
        "options": [
          {
            "id": "a",
            "label": "It is infeasible to find two different inputs with the same digest"
          },
          {
            "id": "b",
            "label": "The hash cannot be reversed"
          },
          {
            "id": "c",
            "label": "The digest is shorter than the input"
          },
          {
            "id": "d",
            "label": "Two hashes cannot be compared"
          }
        ],
        "hint": "Preimage = invert; second preimage = find another input for a given digest."
      },
      {
        "id": "q10",
        "type": "multiple-choice",
        "prompt": "What problem does RSA's security reduce to?",
        "options": [
          {
            "id": "a",
            "label": "Factoring the semiprime n = pq used in the modulus"
          },
          {
            "id": "b",
            "label": "Computing square roots mod n"
          },
          {
            "id": "c",
            "label": "Discrete logarithms in GF(p)"
          },
          {
            "id": "d",
            "label": "Solving linear equations"
          }
        ],
        "hint": "n = pq with ~2048 bits is beyond current factoring records."
      },
      {
        "id": "q11",
        "type": "multiple-choice",
        "prompt": "How does Diffie-Hellman establish a shared secret?",
        "options": [
          {
            "id": "a",
            "label": "Both parties compute g^(ab) mod p from public g^a and g^b, while eavesdroppers face the discrete log"
          },
          {
            "id": "b",
            "label": "They exchange the secret encrypted with RSA"
          },
          {
            "id": "c",
            "label": "The server generates and sends the secret"
          },
          {
            "id": "d",
            "label": "They both hash the same password"
          }
        ],
        "hint": "The eavesdropper sees g, g^a, g^b but solving for a, b is the discrete log problem."
      },
      {
        "id": "q12",
        "type": "multiple-choice",
        "prompt": "What does ElGamal encryption use the shared-secret idea for?",
        "options": [
          {
            "id": "a",
            "label": "Masking the message with a one-time-pad-like value derived from g^(ab) mod p"
          },
          {
            "id": "b",
            "label": "Signing messages with RSA keys"
          },
          {
            "id": "c",
            "label": "Hashing the message twice"
          },
          {
            "id": "d",
            "label": "Exchanging keys like Diffie-Hellman"
          }
        ],
        "hint": "The ephemeral r makes each ciphertext different for the same message."
      }
    ]
  },
  "test-3": {
    "lessonSlug": "test-3",
    "title": "Test 3: Curves & Post-Quantum Checkpoint",
    "description": "Twelve auto-graded questions covering modules 5-6: elliptic curves, ECDH/ECDSA, pairings, and post-quantum cryptography.",
    "questions": [
      {
        "id": "q1",
        "type": "multiple-choice",
        "prompt": "On an elliptic curve y² = x³ + ax + b over a finite field, the points together with...",
        "options": [
          {
            "id": "a",
            "label": "The point at infinity O as identity form a group"
          },
          {
            "id": "b",
            "label": "The origin (0,0) always"
          },
          {
            "id": "c",
            "label": "Field addition as the group law"
          },
          {
            "id": "d",
            "label": "No identity element"
          }
        ],
        "hint": "The point at infinity is the group identity, like zero for addition."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Why is the elliptic-curve discrete logarithm problem (ECDLP) hard?",
        "options": [
          {
            "id": "a",
            "label": "No known classical or quantum algorithm solves it efficiently for large curves"
          },
          {
            "id": "b",
            "label": "Curves have too few points"
          },
          {
            "id": "c",
            "label": "Point addition is impossible to compute"
          },
          {
            "id": "d",
            "label": "It reduces to factoring"
          }
        ],
        "hint": "Compare: Shor's algorithm breaks RSA/DH but not ECDLP on standard curves."
      },
      {
        "id": "q3",
        "type": "multiple-choice",
        "prompt": "What is the key-size advantage of ECC over RSA?",
        "options": [
          {
            "id": "a",
            "label": "~256-bit ECC keys give security comparable to ~3072-bit RSA keys"
          },
          {
            "id": "b",
            "label": "ECC keys are always longer"
          },
          {
            "id": "c",
            "label": "ECC is slower for the same security"
          },
          {
            "id": "d",
            "label": "There is no advantage"
          }
        ],
        "hint": "NIST: 128-bit security ≈ RSA-3072 ≈ ECC-256."
      },
      {
        "id": "q4",
        "type": "multiple-choice",
        "prompt": "How does ECDH establish a shared secret?",
        "options": [
          {
            "id": "a",
            "label": "Alice sends aP, Bob sends bP; both compute abP as the shared secret"
          },
          {
            "id": "b",
            "label": "They exchange private keys encrypted with RSA"
          },
          {
            "id": "c",
            "label": "The server computes and sends the secret"
          },
          {
            "id": "d",
            "label": "They both sign the same message"
          }
        ],
        "hint": "ECDH provides forward secrecy when ephemeral keys are used."
      },
      {
        "id": "q5",
        "type": "multiple-choice",
        "prompt": "In ECDSA, what makes a reused nonce catastrophic?",
        "options": [
          {
            "id": "a",
            "label": "Two signatures with the same k allow algebraic recovery of the private key"
          },
          {
            "id": "b",
            "label": "The signature becomes too long"
          },
          {
            "id": "c",
            "label": "It only weakens the hash"
          },
          {
            "id": "d",
            "label": "Nothing — nonces can repeat safely"
          }
        ],
        "hint": "Deterministic nonces (RFC 6979) exist to prevent this."
      },
      {
        "id": "q6",
        "type": "multiple-choice",
        "prompt": "What does ECDSA provide that ECDH does not?",
        "options": [
          {
            "id": "a",
            "label": "Digital signatures — proof of authenticity and integrity"
          },
          {
            "id": "b",
            "label": "Faster encryption"
          },
          {
            "id": "c",
            "label": "Forward secrecy"
          },
          {
            "id": "d",
            "label": "Key exchange"
          }
        ],
        "hint": "Sign: private key. Verify: public key. Never mix them up."
      },
      {
        "id": "q7",
        "type": "multiple-choice",
        "prompt": "What is the defining property of a bilinear pairing e: G1 × G2 → GT?",
        "options": [
          {
            "id": "a",
            "label": "e(aP, bQ) = e(P, Q)^{ab} — bilinear in both arguments"
          },
          {
            "id": "b",
            "label": "e(P + Q) = e(P) + e(Q) only"
          },
          {
            "id": "c",
            "label": "e(P, Q) = P · Q in the group"
          },
          {
            "id": "d",
            "label": "Pairings are symmetric always"
          }
        ],
        "hint": "e(aP, bQ) = e(P,Q)^{ab} is the single identity to remember."
      },
      {
        "id": "q8",
        "type": "multiple-choice",
        "prompt": "What does the MOV reduction use pairings for?",
        "options": [
          {
            "id": "a",
            "label": "Transferring the elliptic-curve discrete log problem into a finite-field group"
          },
          {
            "id": "b",
            "label": "Speeding up point addition"
          },
          {
            "id": "c",
            "label": "Encrypting messages on curves"
          },
          {
            "id": "d",
            "label": "Generating curve parameters"
          }
        ],
        "hint": "This is why pairing-friendly curves must be chosen carefully."
      },
      {
        "id": "q9",
        "type": "multiple-choice",
        "prompt": "What makes BLS aggregate signatures special?",
        "options": [
          {
            "id": "a",
            "label": "Multiple signatures on different messages aggregate into one short signature verifiable in aggregate"
          },
          {
            "id": "b",
            "label": "They are faster to create individually"
          },
          {
            "id": "c",
            "label": "They use no private keys"
          },
          {
            "id": "d",
            "label": "They work without curves"
          }
        ],
        "hint": "Used in blockchain consensus (Ethereum consensus layer)."
      },
      {
        "id": "q10",
        "type": "multiple-choice",
        "prompt": "Why does Shor's algorithm threaten RSA and Diffie-Hellman but not (standard) ECC?",
        "options": [
          {
            "id": "a",
            "label": "Shor solves factoring and discrete logs efficiently; ECDLP has no known quantum algorithm"
          },
          {
            "id": "b",
            "label": "Shor only works on symmetric ciphers"
          },
          {
            "id": "c",
            "label": "ECC keys are too long for quantum computers"
          },
          {
            "id": "d",
            "label": "Shor cannot run on quantum hardware yet"
          }
        ],
        "hint": "Grover halves symmetric security; AES-256 is the PQ-safe choice."
      },
      {
        "id": "q11",
        "type": "multiple-choice",
        "prompt": "What makes lattice-based cryptography (Kyber/Dilithium) post-quantum?",
        "options": [
          {
            "id": "a",
            "label": "Its hardness assumption (LWE/SIS) has no known quantum algorithm, unlike factoring"
          },
          {
            "id": "b",
            "label": "It uses larger keys only"
          },
          {
            "id": "c",
            "label": "It is symmetric cryptography"
          },
          {
            "id": "d",
            "label": "It relies on hash functions"
          }
        ],
        "hint": "Kyber = KEM (key exchange), Dilithium = signatures."
      },
      {
        "id": "q12",
        "type": "multiple-choice",
        "prompt": "What does a zero-knowledge proof guarantee?",
        "options": [
          {
            "id": "a",
            "label": "The verifier learns the statement is true without learning the witness"
          },
          {
            "id": "b",
            "label": "The prover knows nothing at all"
          },
          {
            "id": "c",
            "label": "The statement is hidden from everyone"
          },
          {
            "id": "d",
            "label": "Encryption of the proof"
          }
        ],
        "hint": "Completeness: honest prover convinces. Soundness: cheater cannot. ZK: verifier learns nothing extra."
      }
    ]
  },
  "primes-and-primality-testing": {
    "lessonSlug": "primes-and-primality-testing",
    "title": "Check Your Understanding: Primality",
    "description": "Test your knowledge on trial division bounds, the sieve, and probabilistic primality testing.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "Find the smallest prime factor of $851$.",
        "hint": "Run trial division upward: test primes $\\le \\sqrt{851} \\approx 29$."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Why does repeating the Miller–Rabin test with independent random bases make a cryptographic system safe to use the result?",
        "options": [
          {
            "id": "a",
            "label": "Each round halves the error probability"
          },
          {
            "id": "b",
            "label": "Composite numbers have at least 3/4 of bases as witnesses, so error drops as $(1/4)^k$"
          },
          {
            "id": "c",
            "label": "After enough rounds the test becomes deterministic"
          },
          {
            "id": "d",
            "label": "Random bases eliminate all liar bases permanently"
          }
        ]
      }
    ]
  },
  "chinese-remainder-theorem": {
    "lessonSlug": "chinese-remainder-theorem",
    "title": "Check Your Understanding: CRT",
    "description": "Assess your understanding of CRT existence conditions and the constructive solution.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "Find the smallest non-negative $x$ with $x \\equiv 2 \\pmod 3$ and $x \\equiv 3 \\pmod 5$.",
        "hint": "List numbers $\\equiv 3 \\pmod 5$: 3, 8, 13, … and test mod 3."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "In the CRT construction $x = \\sum a_i M_i y_i$ with $M_i = \\prod_{j \\ne i} m_j$, why does $y_i = M_i^{-1} \\bmod m_i$ always exist?",
        "options": [
          {
            "id": "a",
            "label": "Because $m_i$ is always prime"
          },
          {
            "id": "b",
            "label": "Because the moduli are pairwise coprime, so $\gcd(M_i, m_i) = 1$"
          },
          {
            "id": "c",
            "label": "Because $M_i$ is smaller than $m_i$"
          },
          {
            "id": "d",
            "label": "Because $a_i$ is non-zero"
          }
        ]
      }
    ]
  },
  "group-theory-cyclic-groups": {
    "lessonSlug": "group-theory-cyclic-groups",
    "title": "Check Your Understanding: Cyclic Groups",
    "description": "Test your knowledge of element orders, Lagrange's theorem, and generators.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "What is the multiplicative order of $2$ in $(\\mathbb{Z}/11\\mathbb{Z})^*$?",
        "hint": "Compute successive powers of 2 mod 11 until you reach 1."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Lagrange's theorem implies that in $(\\mathbb{Z}/p\\mathbb{Z})^*$ every element order divides $p-1$. Why is this cryptographically important?",
        "options": [
          {
            "id": "a",
            "label": "It makes all elements generators"
          },
          {
            "id": "b",
            "label": "It means order search only needs to test divisors of $p-1$, and small factors of $p-1$ create small-subgroup attack surface"
          },
          {
            "id": "c",
            "label": "It guarantees $p-1$ is always prime"
          },
          {
            "id": "d",
            "label": "It makes exponentiation faster"
          }
        ]
      }
    ]
  },
  "ring-theory-polynomials": {
    "lessonSlug": "ring-theory-polynomials",
    "title": "Check Your Understanding: Polynomial Rings",
    "description": "Assess polynomial arithmetic over finite fields and the role of irreducibles.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "Over $\\mathbb{F}_7[x]$, what is the degree of the product of a degree-3 polynomial and a degree-4 polynomial?",
        "hint": "Degrees add under multiplication when leading coefficients are nonzero."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Why does polynomial long division with remainder always work in $\\mathbb{F}_p[x]$?",
        "options": [
          {
            "id": "a",
            "label": "Because polynomials have integer coefficients"
          },
          {
            "id": "b",
            "label": "Because every nonzero coefficient in $\mathbb{F}_p$ has a multiplicative inverse, so leading terms can always be cancelled"
          },
          {
            "id": "c",
            "label": "Because polynomial degrees are finite"
          },
          {
            "id": "d",
            "label": "Because $\mathbb{F}_p$ is small"
          }
        ]
      }
    ]
  },
  "finite-fields-galois-fields": {
    "lessonSlug": "finite-fields-galois-fields",
    "title": "Check Your Understanding: Finite Fields",
    "description": "Test GF(2^n) arithmetic: XOR addition, reduction, and inversion.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "In GF($2^8$), compute the sum $0x53 + 0xCA$ (as a decimal integer).",
        "hint": "Addition in GF($2^n$) is bitwise XOR — no carries."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Why must the reduction polynomial in GF($2^8$) be irreducible?",
        "options": [
          {
            "id": "a",
            "label": "Irreducibility makes multiplication faster"
          },
          {
            "id": "b",
            "label": "A reducible modulus creates zero divisors — nonzero elements with no inverse, so the structure is not a field"
          },
          {
            "id": "c",
            "label": "Only irreducible polynomials fit in 8 bits"
          },
          {
            "id": "d",
            "label": "It is required for the XOR addition to work"
          }
        ]
      }
    ]
  },
  "classical-ciphers-cryptanalysis": {
    "lessonSlug": "classical-ciphers-cryptanalysis",
    "title": "Check Your Understanding: Classical Ciphers",
    "description": "Test cryptanalysis fundamentals: keyspaces and statistical attacks.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "How many distinct keys does the Caesar cipher have (excluding the zero shift)?",
        "hint": "The alphabet has 26 letters; a shift of 0 is the identity."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Why does frequency analysis defeat monoalphabetic substitution without any key search?",
        "options": [
          {
            "id": "a",
            "label": "Because substitution ciphers reuse keys"
          },
          {
            "id": "b",
            "label": "Because substitution permutes letter identities but preserves letter frequencies exactly, so the ciphertext histogram reveals the plaintext statistics"
          },
          {
            "id": "c",
            "label": "Because English has only 26 letters"
          },
          {
            "id": "d",
            "label": "Because the cipher is not polyalphabetic"
          }
        ]
      }
    ]
  },
  "stream-ciphers-lfsr": {
    "lessonSlug": "stream-ciphers-lfsr",
    "title": "Check Your Understanding: Stream Ciphers & LFSRs",
    "description": "Assess keystream security logic and LFSR structure.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "What is the maximum possible period (in output bits) of a 8-bit LFSR with well-chosen taps?",
        "hint": "The all-zero state maps to itself — it is excluded from the cycle."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Two messages are encrypted with the same keystream in a stream cipher. What does XORing the ciphertexts reveal?",
        "options": [
          {
            "id": "a",
            "label": "Nothing — the keystream still protects both"
          },
          {
            "id": "b",
            "label": "The XOR of the two plaintexts directly — the keystream cancels completely"
          },
          {
            "id": "c",
            "label": "The key"
          },
          {
            "id": "d",
            "label": "Only the lengths of the messages"
          }
        ]
      }
    ]
  },
  "block-ciphers-aes-math": {
    "lessonSlug": "block-ciphers-aes-math",
    "title": "Check Your Understanding: AES Mathematics",
    "description": "Test the round operations and their security roles.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "How many bytes does the AES state hold?",
        "hint": "The state is a 4×4 byte matrix."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Which AES operation provides the cipher's only source of nonlinearity?",
        "options": [
          {
            "id": "a",
            "label": "ShiftRows"
          },
          {
            "id": "b",
            "label": "MixColumns"
          },
          {
            "id": "c",
            "label": "SubBytes"
          },
          {
            "id": "d",
            "label": "AddRoundKey"
          }
        ]
      }
    ]
  },
  "hash-functions-mac": {
    "lessonSlug": "hash-functions-mac",
    "title": "Check Your Understanding: Hashes & MACs",
    "description": "Assess collision economics, length extension, and the HMAC fix.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "How many bits of collision resistance does a 256-bit hash function offer (birthday bound)?",
        "hint": "Collision search scales with the square root of the output space."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "Why does HMAC compute $H((K \\oplus opad) \\| H((K \\oplus ipad) \\| m))$ instead of the simpler $H(K \\| m)$?",
        "options": [
          {
            "id": "a",
            "label": "Two hashes are faster than one"
          },
          {
            "id": "b",
            "label": "The nested structure defeats length-extension attacks: the inner hash output is sealed inside a keyed outer hash whose state the attacker cannot continue"
          },
          {
            "id": "c",
            "label": "It compresses the message better"
          },
          {
            "id": "d",
            "label": "Because single hashing is not collision resistant"
          }
        ]
      }
    ]
  },
  "elgamal-digital-signatures": {
    "lessonSlug": "elgamal-digital-signatures",
    "title": "Check Your Understanding: ElGamal",
    "description": "Test ephemeral-key encryption and nonce discipline.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "With $p = 11$, $g = 2$, private key $x = 3$ (so $y = g^x = 8$), encrypt $m = 5$ with ephemeral $k = 2$: compute $c_2 = m \\cdot y^k \\bmod p$.",
        "hint": "$y^k = 8^2 = 64 \\bmod 11 = 9$."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "What happens when an ElGamal signer (or ECDSA signer) reuses the same ephemeral nonce $k$ for two different signatures?",
        "options": [
          {
            "id": "a",
            "label": "Nothing — the private key stays protected by the discrete log problem"
          },
          {
            "id": "b",
            "label": "The two signatures form a linear system from which the private key is fully recoverable"
          },
          {
            "id": "c",
            "label": "The signatures become invalid"
          },
          {
            "id": "d",
            "label": "Only the second signature is compromised"
          }
        ]
      }
    ]
  },
  "elliptic-curves-real-finite-fields": {
    "lessonSlug": "elliptic-curves-real-finite-fields",
    "title": "Check Your Understanding: Elliptic Curves",
    "description": "Test the group law and finite-field curve structure.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "How many points (including the point at infinity) does the curve $y^2 = x^3 + 2x + 2$ have over $\\mathbb{F}_{17}$?",
        "hint": "Count affine points by testing which $x$ yield quadratic residues, then add one for infinity."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "What is the point at infinity $\\mathcal{O}$ in the elliptic curve group?",
        "options": [
          {
            "id": "a",
            "label": "A point at infinite distance used only in projective geometry, irrelevant to crypto"
          },
          {
            "id": "b",
            "label": "The group identity: $P + \mathcal{O} = P$, arising as the sum of any point with its vertical mirror image"
          },
          {
            "id": "c",
            "label": "The point $(0, 0)$ on the curve"
          },
          {
            "id": "d",
            "label": "An error condition meaning the addition failed"
          }
        ]
      }
    ]
  },
  "ecdh-ecdsa-protocols": {
    "lessonSlug": "ecdh-ecdsa-protocols",
    "title": "Check Your Understanding: ECDH & ECDSA",
    "description": "Assess protocol mechanics and real-world failure modes.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "Approximately how many bits of security does a well-chosen 256-bit elliptic curve offer against the best known attacks?",
        "hint": "Generic group attacks cost the square root of the group order."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "ECDSA verification computes $u_1 G + u_2 P$ and checks its x-coordinate against $r$. Algebraically, what is this computation doing?",
        "options": [
          {
            "id": "a",
            "label": "Decrypting the signature"
          },
          {
            "id": "b",
            "label": "Reconstructing the ephemeral point $kG$ without knowing $k$ — verification is ephemeral-point recovery in disguise"
          },
          {
            "id": "c",
            "label": "Generating a new key pair"
          },
          {
            "id": "d",
            "label": "Hashing the message a second time"
          }
        ]
      }
    ]
  },
  "pairing-based-cryptography": {
    "lessonSlug": "pairing-based-cryptography",
    "title": "Check Your Understanding: Pairings",
    "description": "Test bilinearity and its applications.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "How many pairing evaluations does standard BLS signature verification require?",
        "hint": "Verification compares one pairing of the signature against one pairing of the hash and public key."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "The defining property of a cryptographic pairing is bilinearity: $e(g^a, g^b) = e(g, g)^{ab}$. What new capability does this create?",
        "options": [
          {
            "id": "a",
            "label": "Faster exponentiation"
          },
          {
            "id": "b",
            "label": "One multiplication of hidden exponents becomes publicly computable — products of secrets can be tested without revealing them"
          },
          {
            "id": "c",
            "label": "Smaller keys than ordinary ECC"
          },
          {
            "id": "d",
            "label": "Resistance to quantum computers"
          }
        ]
      }
    ]
  },
  "lattice-based-cryptography-lwe": {
    "lessonSlug": "lattice-based-cryptography-lwe",
    "title": "Check Your Understanding: LWE",
    "description": "Test the noise-as-security inversion of lattice cryptography.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "In Regev encryption with modulus $q = 97$, what value is added to $v$ to encode the bit 1?",
        "hint": "The bit is pushed to the far half of the ring: multiply by $\\lfloor q/2 \\rfloor$."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "LWE encryption deliberately adds small random noise to every equation. Why is the noise essential rather than a weakness?",
        "options": [
          {
            "id": "a",
            "label": "Noise makes the ciphertexts smaller"
          },
          {
            "id": "b",
            "label": "Without noise the system is plain linear algebra — Gaussian elimination recovers the secret in polynomial time; noise forces attackers into lattice problems with no known efficient solution"
          },
          {
            "id": "c",
            "label": "Noise is required by the random oracle model"
          },
          {
            "id": "d",
            "label": "It prevents the sender from cheating"
          }
        ]
      }
    ]
  },
  "zero-knowledge-proofs": {
    "lessonSlug": "zero-knowledge-proofs",
    "title": "Check Your Understanding: Zero-Knowledge Proofs",
    "description": "Assess sigma protocol structure and the simulation argument.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "In a Schnorr protocol mod $q = 11$: secret $x = 7$, randomness $r = 5$, challenge $c = 3$. Compute the response $z = r + c \\cdot x \\bmod q$.",
        "hint": "Compute $c \\cdot x = 21$ first, then add $r$."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "How is the zero-knowledge property of the Schnorr protocol formally established?",
        "options": [
          {
            "id": "a",
            "label": "By encrypting the transcript"
          },
          {
            "id": "b",
            "label": "By a simulator that produces transcripts indistinguishable from real ones without knowing the secret — so real transcripts carry no information about it"
          },
          {
            "id": "c",
            "label": "By the difficulty of discrete logarithms alone"
          },
          {
            "id": "d",
            "label": "By hashing the challenge"
          }
        ]
      }
    ]
  },
  "homomorphic-encryption-mpc": {
    "lessonSlug": "homomorphic-encryption-mpc",
    "title": "Check Your Understanding: HE & MPC",
    "description": "Test computation on hidden data: homomorphisms and secret sharing.",
    "questions": [
      {
        "id": "q1",
        "type": "numeric",
        "prompt": "A secret $x = 30$ is additively shared mod $q = 100$ among 3 parties with random shares $s_1 = 45$, $s_2 = 17$. Compute the final share $s_3$.",
        "hint": "The shares must sum to the secret mod $q$: $s_3 = x - s_1 - s_2$."
      },
      {
        "id": "q2",
        "type": "multiple-choice",
        "prompt": "In Paillier encryption, multiplying two ciphertexts produces a ciphertext of the SUM of the plaintexts. What makes this valuable?",
        "options": [
          {
            "id": "a",
            "label": "It makes decryption faster"
          },
          {
            "id": "b",
            "label": "A server can add encrypted values without any key — computation happens entirely in ciphertext space and only the key holder reads results"
          },
          {
            "id": "c",
            "label": "It compresses the ciphertexts"
          },
          {
            "id": "d",
            "label": "It prevents replay attacks"
          }
        ]
      }
    ]
  }
}
