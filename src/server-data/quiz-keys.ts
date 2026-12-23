import 'server-only';

/**
 * Server-only quiz answer keys, generated from the canonical quiz content.
 * Correctness and explanations must never ship to the browser — the scoring
 * endpoint reveals explanations only after an answer is submitted.
 *
 * Keyed by lessonSlug → questionId.
 */

export interface QuizQuestionKey {
  type: 'multiple-choice' | 'numeric';
  correctOptionId?: string | null;
  correctAnswer?: string | number;
  explanation: string;
  optionExplanations?: Record<string, string>;
}

export const QUIZ_KEYS: Record<string, Record<string, QuizQuestionKey>> = {
  "divisibility-euclidean-algorithm": {
    "q1": {
      "type": "multiple-choice",
      "explanation": "Using the Euclidean algorithm: $252 = 2(105) + 42 \\implies 105 = 2(42) + 21 \\implies 42 = 2(21) + 0$. Thus $\\gcd(252, 105) = 21$.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "7 divides both, but it is not the greatest.",
        "b": "Correct! $252 = 2 \\times 105 + 42$, $105 = 2 \\times 42 + 21$, $42 = 2 \\times 21 + 0$. So $\\gcd = 21$.",
        "c": "42 does not divide 105.",
        "d": "105 does not divide 252."
      }
    },
    "q2": {
      "type": "numeric",
      "explanation": "$35(1) + 15(-2) = 35 - 30 = 5$. Thus $x = 1$.",
      "correctAnswer": "1"
    }
  },
  "modular-arithmetic-congruences": {
    "q1": {
      "type": "numeric",
      "explanation": "$7 \\times 8 = 56 = 5 \\times 11 + 1 \\equiv 1 \\pmod{11}$. So $7^{-1} \\bmod 11 = 8$.",
      "correctAnswer": "8"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "By Bézout's identity, $ax + my = 1$ has integer solutions if and only if $\\gcd(a, m) = 1$.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "Incorrect; e.g., $2^{-1} \\pmod 4$ does not exist.",
        "b": "Correct! $a$ and $m$ must be coprime for $ax \\equiv 1 \\pmod m$ to have a solution.",
        "c": "Modulus parity is irrelevant.",
        "d": "Value relative size does not dictate invertibility."
      }
    }
  },
  "rsa-cryptosystem": {
    "q1": {
      "type": "numeric",
      "explanation": "$\\phi(n) = (p-1)(q-1) = (60)(52) = 3120$.",
      "correctAnswer": "3120"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "By design, $d$ is chosen as $e^{-1} \\pmod{\\phi(n)}$, meaning $ed \\equiv 1 \\pmod{\\phi(n)}$.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct! By Euler's Totient Theorem, $m^{\\phi(n)} \\equiv 1 \\pmod n$, so $m^{ed} = m^{k\\phi(n) + 1} \\equiv m \\pmod n$.",
        "b": "Sum of exponents is not related.",
        "c": "$ed$ must be congruent to 1 modulo $\\phi(n)$.",
        "d": "This is incorrect."
      }
    }
  },
  "diffie-hellman-key-exchange": {
    "q1": {
      "type": "numeric",
      "explanation": "$S = 19^6 \\bmod 23$. $19 \\equiv -4 \\pmod{23}$, so $19^6 \\equiv (-4)^6 = 4096 \\pmod{23}$. $4096 = 178 \\times 23 + 2 \\equiv 2 \\pmod{23}$.",
      "correctAnswer": "2"
    }
  },
  "test-1": {
    "q1": {
      "type": "multiple-choice",
      "explanation": "Repeated division shrinks the pair until the remainder is zero; the last nonzero remainder is gcd(a, b).",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — the last nonzero remainder is the GCD.",
        "b": "LCM comes from the GCD afterwards: lcm = a·b/gcd.",
        "c": "The inverse needs the Extended algorithm's back-substitution.",
        "d": "It finds the GCD, not the factors."
      }
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "ax + my = 1 means ax ≡ 1 (mod m), so x is the multiplicative inverse.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — the coefficient x is the inverse.",
        "b": "Only coprimality is needed, not primality.",
        "c": "Coprime elements always have inverses.",
        "d": "The Extended algorithm finds the actual coefficient."
      }
    },
    "q3": {
      "type": "multiple-choice",
      "explanation": "a⁻¹ mod m exists iff gcd(a, m) = 1; then a/b mod m = a·b⁻¹ mod m.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — division is defined via the inverse.",
        "b": "Modular division is multiplication by the inverse.",
        "c": "It is defined whenever the inverse exists.",
        "d": "Zero never has an inverse."
      }
    },
    "q4": {
      "type": "multiple-choice",
      "explanation": "Fermat: a^(p-1) ≡ 1 (mod p) — the foundation of the compositeness test.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — the base raised to p-1 is 1 mod p.",
        "b": "a^p ≡ a (mod p); the exponent is p-1 for 1.",
        "c": "The result is 1, not 0.",
        "d": "It divides a^(p-1) - 1."
      }
    },
    "q5": {
      "type": "multiple-choice",
      "explanation": "Each Miller-Rabin round with a different base reduces the error probability; k rounds make it negligible.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — each round cuts pseudoprime probability ≥ 4x.",
        "b": "Speed is similar; strength comes from repetition.",
        "c": "It is probabilistic — certainty only for small deterministic bounds.",
        "d": "Trial division does that; Miller-Rabin uses modular exponentiation."
      }
    },
    "q6": {
      "type": "multiple-choice",
      "explanation": "CRT: for pairwise coprime m₁..mₖ, residues combine into a unique x mod (m₁·…·mₖ).",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — coprimality guarantees existence and uniqueness.",
        "b": "They must be pairwise coprime, not equal.",
        "c": "Any pairwise-coprime moduli work.",
        "d": "Order does not matter."
      }
    },
    "q7": {
      "type": "multiple-choice",
      "explanation": "Lagrange: ord(g) divides |G| — a constraint exploited throughout cryptographic group theory.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — ord(g) | |G|.",
        "b": "Only generators of cyclic groups do.",
        "c": "ord(g) divides |G|, not equals.",
        "d": "Finite groups have a well-defined order."
      }
    },
    "q8": {
      "type": "multiple-choice",
      "explanation": "A field closes under +, −, ×, ÷ (nonzero) — the algebraic home of AES and ECC arithmetic.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — fields support full arithmetic.",
        "b": "That is a weaker property; fields give inverses.",
        "c": "GF(p) is; GF(p^n) uses irreducible polynomials.",
        "d": "Field arithmetic is efficient; the hardness comes from DLP."
      }
    },
    "q9": {
      "type": "multiple-choice",
      "explanation": "Cyclic: G = ⟨g⟩ = {g^k} — the structure that makes discrete-log constructions possible.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — one generator cycles through all elements.",
        "b": "Commutativity defines abelian, not cyclic.",
        "c": "Orders vary; the group order is the key fact.",
        "d": "Cyclic groups here are finite."
      }
    }
  },
  "test-2": {
    "q1": {
      "type": "multiple-choice",
      "explanation": "Confusion hides how the key affects the ciphertext; diffusion ensures one plaintext bit affects many ciphertext bits.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — substitution provides confusion, permutation provides diffusion.",
        "b": "They are security properties, not performance ones.",
        "c": "They predate AES by decades.",
        "d": "Both describe cipher design, not primitives."
      }
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "Finding the period collapses Vigenère into independent Caesar ciphers, each broken by frequency analysis.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — periodicity leaks through repeated n-grams.",
        "b": "The structural periodicity is the flaw, regardless of key.",
        "c": "Multiple encryption was not the issue.",
        "d": "It works per position once the period is known."
      }
    },
    "q3": {
      "type": "multiple-choice",
      "explanation": "A cipher is secure even if everything except the key is known — obscurity is not security.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — the algorithm is assumed public.",
        "b": "The opposite: the key is the only secret.",
        "c": "It is about where the secret lives.",
        "d": "Key secrecy is the principle."
      }
    },
    "q4": {
      "type": "multiple-choice",
      "explanation": "ciphertext = plaintext XOR keystream; XOR is reversible, so the keystream's secrecy IS the security.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — a predictable keystream breaks everything.",
        "b": "Stream ciphers have no blocks.",
        "c": "Rounds apply to block ciphers.",
        "d": "Key length matters but keystream quality is decisive."
      }
    },
    "q5": {
      "type": "multiple-choice",
      "explanation": "ECB encrypts each block independently — repetition in plaintext becomes repetition in ciphertext.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — the penguin problem.",
        "b": "Speed is not the issue; pattern leakage is.",
        "c": "Padding handles that.",
        "d": "ECB uses no IV at all."
      }
    },
    "q6": {
      "type": "multiple-choice",
      "explanation": "CTR keystream = E(nonce||counter); CBC with fixed IV similarly repeats — reuse leaks XOR of plaintexts.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — keystream reuse destroys confidentiality.",
        "b": "It breaks the security proof completely.",
        "c": "The keystream itself is compromised.",
        "d": "Never reuse a nonce with the same key."
      }
    },
    "q7": {
      "type": "multiple-choice",
      "explanation": "Avalanche ensures tiny input changes produce completely different digests — hiding any input structure.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — outputs look random w.r.t. inputs.",
        "b": "Avalanche is about output sensitivity.",
        "c": "Collision resistance is separate.",
        "d": "Digest length is fixed."
      }
    },
    "q8": {
      "type": "multiple-choice",
      "explanation": "A public hash function gives anyone the same digest — only a keyed MAC binds the tag to an authorized origin.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — integrity ≠ authenticity.",
        "b": "Speed is irrelevant to the flaw.",
        "c": "Irreversibility does not prove origin.",
        "d": "The key, not speed, provides authentication."
      }
    },
    "q9": {
      "type": "multiple-choice",
      "explanation": "Collision resistance forbids m₁ ≠ m₂ with H(m₁) = H(m₂) — birthday attacks cost ~2^(n/2).",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — 2^128 work for a 256-bit hash.",
        "b": "That is preimage resistance.",
        "c": "Compression is separate from collision resistance.",
        "d": "Digests compare trivially; finding collisions is hard."
      }
    },
    "q10": {
      "type": "multiple-choice",
      "explanation": "The public key reveals n and e; recovering d requires φ(n), which requires the factorization of n.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — factoring is believed classically hard.",
        "b": "Square roots are easy with the private key; factoring is the barrier.",
        "c": "That is Diffie-Hellman/ElGamal territory.",
        "d": "RSA is nonlinear by design."
      }
    },
    "q11": {
      "type": "multiple-choice",
      "explanation": "Alice sends g^a, Bob sends g^b; Alice computes (g^b)^a = g^(ab) = (g^a)^b = Bob's value.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — shared secret without transmission.",
        "b": "DH needs no prior shared key.",
        "c": "There is no server in DH.",
        "d": "No passwords are involved."
      }
    },
    "q12": {
      "type": "multiple-choice",
      "explanation": "ElGamal: c₁ = g^r, c₂ = m·y^r mod p — decrypting needs the private key to remove the mask.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — c₁ = g^a, c₂ = m·g^(ab) mod p.",
        "b": "ElGamal encryption is probabilistic and separate from signatures.",
        "c": "No hashing is involved.",
        "d": "ElGamal encrypts with a recipient's public key directly."
      }
    }
  },
  "test-3": {
    "q1": {
      "type": "multiple-choice",
      "explanation": "Curve points plus O form an abelian group under the chord-tangent addition rule.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — O is the identity element.",
        "b": "(0,0) is only on the curve if b = 0; O is the identity.",
        "c": "The chord-tangent rule defines the group law.",
        "d": "Every group needs an identity; O plays that role."
      }
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "Given P and kP on a large curve, finding k is believed infeasible classically and quantumly (unlike RSA).",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — it is the foundation of ECC security.",
        "b": "Large curves have ~2^256 points.",
        "c": "Point addition is efficient; inversion is hard.",
        "d": "ECDLP has no known reduction to factoring."
      }
    },
    "q3": {
      "type": "multiple-choice",
      "explanation": "ECC's security-per-bit is far higher, so mobile and embedded devices prefer it.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — ECC is much more efficient per bit of security.",
        "b": "They are dramatically shorter.",
        "c": "ECC is faster at equivalent security.",
        "d": "The advantage is precisely why ECC dominates modern TLS."
      }
    },
    "q4": {
      "type": "multiple-choice",
      "explanation": "Alice computes b(aP) = abP; Bob computes a(bP) = abP — same point, eavesdroppers face ECDLP.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — mirrors Diffie-Hellman on curves.",
        "b": "Private keys never leave their owners.",
        "c": "ECDH is peer-to-peer.",
        "d": "Signing is ECDSA, not ECDH."
      }
    },
    "q5": {
      "type": "multiple-choice",
      "explanation": "s = k⁻¹(h + r·d); two equations with the same k solve for d directly.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — the nonce must be unique per signature.",
        "b": "Length is irrelevant to the flaw.",
        "c": "The key itself leaks.",
        "d": "Reuse is one of the most famous ECC failures (PS3)."
      }
    },
    "q6": {
      "type": "multiple-choice",
      "explanation": "ECDSA signs with the private key; anyone verifies with the public key — authenticity without shared secrets.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — signing vs key agreement are different primitives.",
        "b": "ECDSA does not encrypt.",
        "c": "Signing schemes don't provide that property.",
        "d": "That is ECDH's role."
      }
    },
    "q7": {
      "type": "multiple-choice",
      "explanation": "Bilinearity lets you move exponentiation across the pairing — enabling BLS signatures and the MOV reduction.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — that identity powers everything pairing-based.",
        "b": "Linearity alone is weaker; bilinearity is the key.",
        "c": "The output lives in GT, a different group.",
        "d": "Some pairings are asymmetric (G1 ≠ G2)."
      }
    },
    "q8": {
      "type": "multiple-choice",
      "explanation": "MOV maps ECDLP to DLP in GT; secure curves are chosen so GT's DLP stays hard.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — it can weaken ECC if the target group is small.",
        "b": "Pairings are expensive; they are a cryptanalytic tool here.",
        "c": "MOV is an attack/reduction, not encryption.",
        "d": "It analyzes hardness, not generation."
      }
    },
    "q9": {
      "type": "multiple-choice",
      "explanation": "Bilinearity lets e(Σpkᵢ, H(mᵢ)) checks collapse — one pairing verifies many signatures.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — pairing verification supports aggregation.",
        "b": "Aggregation is the point, not single-signature speed.",
        "c": "BLS still requires private keys.",
        "d": "BLS is defined on pairing-friendly curves."
      }
    },
    "q10": {
      "type": "multiple-choice",
      "explanation": "Shor's period-finding kills RSA/DH; ECDLP on standard curves remains quantum-hard — but NIST still standardizes PQC.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — ECC survives quantum better than RSA/DH.",
        "b": "It breaks public-key schemes based on factoring/DL.",
        "c": "Key length is irrelevant to the algorithmic gap.",
        "d": "The threat is asymptotic; migration is precautionary."
      }
    },
    "q11": {
      "type": "multiple-choice",
      "explanation": "LWE hides secrets in noise; no quantum algorithm solves it efficiently — the basis of NIST's PQC standards.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — lattices resist Shor.",
        "b": "Key size is not the security argument.",
        "c": "Kyber/Dilithium are public-key schemes.",
        "d": "Hash-based signatures exist separately."
      }
    },
    "q12": {
      "type": "multiple-choice",
      "explanation": "ZK protocols prove validity without transfer of knowledge — used in identity proofs and zk-rollups.",
      "correctOptionId": "a",
      "optionExplanations": {
        "a": "Correct — completeness, soundness, and zero-knowledge.",
        "b": "The prover knows the witness; the verifier learns nothing.",
        "c": "The statement is public; the witness is hidden.",
        "d": "ZK is about knowledge, not confidentiality of the statement."
      }
    }
  }
};

export function getQuizKey(lessonSlug: string): Record<string, QuizQuestionKey> | undefined {
  return QUIZ_KEYS[lessonSlug];
}
