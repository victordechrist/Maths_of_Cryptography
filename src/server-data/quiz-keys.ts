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
  },
  "primes-and-primality-testing": {
    "q1": {
      "type": "numeric",
      "explanation": "$851 = 23 \\times 37$ — trial division finds 23 after testing 2, 3, 5, 7, 11, 13, 17, 19.",
      "correctAnswer": "23"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "For odd composite $n$, at least 3/4 of bases in $(1, n-1)$ are witnesses. Independent rounds multiply failure probabilities: $k$ rounds push the error below $(1/4)^k$ — 40 rounds is below $2^{-80}$.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "The factor is 1/4 per round, not 1/2 — and it compounds multiplicatively, not linearly.",
        "b": "Correct! Witness abundance plus independence is what makes repetition powerful.",
        "c": "It never becomes deterministic — but the error becomes far smaller than hardware failure rates.",
        "d": "Liar bases exist for every composite; only repetition suppresses them statistically."
      }
    }
  },
  "chinese-remainder-theorem": {
    "q1": {
      "type": "numeric",
      "explanation": "$x = 8$: $8 \\bmod 3 = 2$ and $8 \\bmod 5 = 3$. CRT guarantees a unique solution mod 15.",
      "correctAnswer": "8"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "$M_i$ is the product of all moduli except $m_i$; pairwise coprimality forces $\\gcd(M_i, m_i) = 1$, and Bézout then supplies the inverse via the extended Euclidean algorithm.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "The $m_i$ need not be prime — coprimality is the requirement, not primality.",
        "b": "Correct! Coprimality propagates to the products — the exact condition extended Euclid needs.",
        "c": "Size is irrelevant to invertibility.",
        "d": "The inverse depends only on $M_i$ and $m_i$, never on the residues $a_i$."
      }
    }
  },
  "group-theory-cyclic-groups": {
    "q1": {
      "type": "numeric",
      "explanation": "$2^1{=}2, 2^2{=}4, \\dots, 2^{10}{=}1 \\pmod{11}$ and no smaller positive power reaches 1 — order 10, so 2 is a generator.",
      "correctAnswer": "10"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "Restricting candidates to divisors of $p-1$ makes order computation efficient — and conversely, the factorization of $p-1$ dictates subgroup structure, which Pohlig–Hellman attacks exploit.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "Only elements of full order $p-1$ generate the group.",
        "b": "Correct! Divisor structure cuts both ways: efficiency for defenders, attack surface when factors are small.",
        "c": "$p-1$ is always even and composite for $p > 3$.",
        "d": "Exponentiation cost is independent of Lagrange."
      }
    }
  },
  "ring-theory-polynomials": {
    "q1": {
      "type": "numeric",
      "explanation": "The leading terms multiply to a nonzero term of degree $3 + 4 = 7$ — in a field there are no zero divisors to cancel it.",
      "correctAnswer": "7"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "Each division step subtracts a scaled copy of the divisor to kill the leading term — the scaling requires dividing by the leading coefficient, possible exactly because coefficients form a field.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "Coefficients are field elements, not integers — and over mere rings division can fail.",
        "b": "Correct! Coefficient invertibility is the entire reason the algorithm never gets stuck.",
        "c": "Finiteness of degree bounds the length but does not enable the cancellation step.",
        "d": "The size of the field is irrelevant — the argument works over any field."
      }
    }
  },
  "finite-fields-galois-fields": {
    "q1": {
      "type": "numeric",
      "explanation": "$0x53 \\oplus 0xCA = 0x99 = 153$. Coefficient-wise addition mod 2 is exactly bitwise XOR.",
      "correctAnswer": "153"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "If $m(x) = u(x)v(x)$, then $u$ is nonzero mod $m$ but $u \\cdot v \\equiv 0$ — a zero divisor, which can never be inverted. Invertibility of all nonzero elements fails exactly when irreducibility does.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "Speed is unaffected — irreducibility is an algebraic requirement, not a performance one.",
        "b": "Correct! Zero divisors are the precise obstruction — the same logic as why RSA moduli are not fields.",
        "c": "Degree determines size, not reducibility.",
        "d": "Addition is always XOR regardless of the modulus."
      }
    }
  },
  "classical-ciphers-cryptanalysis": {
    "q1": {
      "type": "numeric",
      "explanation": "Shifts 1–25: the entire keyspace fits in one small loop — brute force is guaranteed and instant.",
      "correctAnswer": "25"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "The frequency distribution is a fingerprint: the most common ciphertext letter is probably 'e' and so on. The permutation is inverted statistically — no enumeration of the keyspace is even needed.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "Key reuse is irrelevant — even a single-use substitution key leaks statistics.",
        "b": "Correct! The histogram shape survives substitution intact — that is the leak.",
        "c": "Alphabet size does not matter; language redundancy at every level is the vulnerability.",
        "d": "That restates the cipher type rather than the attack mechanism."
      }
    }
  },
  "stream-ciphers-lfsr": {
    "q1": {
      "type": "numeric",
      "explanation": "A maximal $n$-bit LFSR cycles through all $2^n - 1$ nonzero states: $2^8 - 1 = 255$.",
      "correctAnswer": "255"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "$c_1 \\oplus c_2 = (m_1 \\oplus k) \\oplus (m_2 \\oplus k) = m_1 \\oplus m_2$ — plaintext structure in the clear. This is why keystream reuse is catastrophic, from WEP to reused OTPs.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "The keystream cancels algebraically — protection vanishes entirely.",
        "b": "Correct! Self-cancellation of XOR is exact — this is the two-time pad failure.",
        "c": "The key itself is not revealed, but plaintext relationships leak completely.",
        "d": "Far more leaks: the full XOR of the plaintexts, byte by byte."
      }
    }
  },
  "block-ciphers-aes-math": {
    "q1": {
      "type": "numeric",
      "explanation": "$4 \\times 4 = 16$ bytes = 128 bits — the AES block size.",
      "correctAnswer": "16"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "The S-box (inversion in GF($2^8$) plus affine mask) is the sole nonlinear step. ShiftRows and MixColumns are linear; AddRoundKey is XOR. Remove SubBytes and AES collapses into solvable linear algebra.",
      "correctOptionId": "c",
      "optionExplanations": {
        "a": "ShiftRows is a pure permutation — positions change, values do not; fully linear.",
        "b": "MixColumns is linear by design — it diffuses but does not confuse.",
        "c": "Correct! One operation carries the entire nonlinear security of the cipher.",
        "d": "XOR with the key is linear — it introduces the key but no nonlinearity."
      }
    }
  },
  "hash-functions-mac": {
    "q1": {
      "type": "numeric",
      "explanation": "Birthday attacks find collisions in about $2^{n/2}$ work — a 256-bit hash gives 128 bits of collision security.",
      "correctAnswer": "128"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "Merkle–Damgård hashes expose their final state as output, so anyone can extend $H(K \\| m)$ with more blocks — forging MACs without the key. The outer keyed hash hides the inner state completely.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "Speed is the cost, not the benefit — HMAC is twice the work for a reason.",
        "b": "Correct! Nesting is precisely the structural countermeasure to extension.",
        "c": "Compression is irrelevant to the MAC security argument.",
        "d": "Collision resistance is a separate property — the flaw is extension, not collisions."
      }
    }
  },
  "elgamal-digital-signatures": {
    "q1": {
      "type": "numeric",
      "explanation": "$c_2 = 5 \\cdot 64 \\bmod 11 = 320 \\bmod 11 = 1$. (And $c_1 = g^k = 4$.)",
      "correctAnswer": "1"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "Equal $k$ means equal $r$; subtracting the two $s$-values eliminates the randomness and a single inversion exposes the private key. This is how the PS3 was jailbroken.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "DLOG hardness is irrelevant once the algebra leaks — no discrete log needs solving.",
        "b": "Correct! Two equations, two unknowns — linear algebra, total compromise.",
        "c": "Both signatures are perfectly valid — validity is what makes the attack invisible.",
        "d": "Both are compromised, and worse: the long-term private key itself falls."
      }
    }
  },
  "elliptic-curves-real-finite-fields": {
    "q1": {
      "type": "numeric",
      "explanation": "Counting affine points gives 18, plus the point at infinity: 19 total. (This is the classic teaching curve with generator $(5,1)$ of order 19.)",
      "correctAnswer": "19"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "When $P = -Q$ the connecting line is vertical and meets the curve 'at infinity' — that point is defined as the identity element, completing the group. Scalar multiples cycle through it: $nP = \\mathcal{O}$ at the order.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "Far from irrelevant — it is the zero of the group, central to every computation.",
        "b": "Correct! Identity, closure of vertical sums, and the result of $n \\cdot P$ at the order.",
        "c": "$(0,0)$ is generally not even on the curve.",
        "d": "It is a legitimate group element, not an error."
      }
    }
  },
  "ecdh-ecdsa-protocols": {
    "q1": {
      "type": "numeric",
      "explanation": "Generic attacks (Pollard-rho) cost $\\sqrt{n}$ — a 256-bit order yields ~128-bit security, matching AES-128 with keys a tenth the size of equivalent RSA.",
      "correctAnswer": "128"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "With $u_1 = z/s$ and $u_2 = r/s$: $u_1 G + u_2 P = ((z + rd)/s)G = kG$ when the signature is genuine — the very point $r$ was derived from. The check confirms the signer controlled both $k$ and $d$.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "Signatures are not encryption — nothing decrypts.",
        "b": "Correct! The whole verification rearrangement exists to rebuild $kG$ publicly.",
        "c": "No new keys are involved — the same key pair is under test.",
        "d": "The message hash enters once, inside $u_1$."
      }
    }
  },
  "pairing-based-cryptography": {
    "q1": {
      "type": "numeric",
      "explanation": "Two pairings: $e(\\sigma, g)$ and $e(H(m), y)$, compared for equality. (Aggregation reuses this structure at scale.)",
      "correctAnswer": "2"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "Ordinary groups only add exponents (multiply elements). The pairing multiplies exponents once — enabling BLS verification, signature aggregation, identity-based encryption, all impossible with plain group operations.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "Pairings are expensive, not fast — orders of magnitude slower than scalar multiplication.",
        "b": "Correct! Testable products of hidden exponents — the entire leverage of pairing crypto.",
        "c": "Pairing-friendly curves need LARGER parameters for equivalent security.",
        "d": "Pairings are as vulnerable to Shor's algorithm as ordinary ECC."
      }
    }
  },
  "lattice-based-cryptography-lwe": {
    "q1": {
      "type": "numeric",
      "explanation": "$\\lfloor 97/2 \\rfloor = 48$ — half the modulus separates 0 and 1 by the maximum distance, so noise cannot bridge them.",
      "correctAnswer": "48"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "Noiseless: $b = As$ is a linear system any undergraduate can solve. With noise, exactness dies — elimination amplifies errors — and the best known attacks reduce to hard lattice problems, even for quantum computers.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "Noise inflates rather than shrinks anything — size is unrelated.",
        "b": "Correct! Noise is the entire security mechanism — the inversion of normal design intuition.",
        "c": "The random oracle model plays no role in LWE.",
        "d": "The noise protects against the attacker, not the sender."
      }
    }
  },
  "zero-knowledge-proofs": {
    "q1": {
      "type": "numeric",
      "explanation": "$z = (5 + 3 \\cdot 7) \\bmod 11 = 26 \\bmod 11 = 4$.",
      "correctAnswer": "4"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "The simulator picks random $z$ and $c$, then computes the commitment backwards as $t = g^z y^{-c}$. Since fake and real transcripts are identically distributed, real transcripts leak nothing — that IS the definition of zero-knowledge.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "Transcripts are public — encryption is not part of the protocol.",
        "b": "Correct! Indistinguishable simulation means zero information transfer.",
        "c": "DLOG hardness gives soundness, not zero-knowledge — they are separate arguments.",
        "d": "Hashing is the Fiat–Shamir transform for non-interactivity, not the ZK argument."
      }
    }
  },
  "homomorphic-encryption-mpc": {
    "q1": {
      "type": "numeric",
      "explanation": "$s_3 = (30 - 45 - 17) \\bmod 100 = -32 \\bmod 100 = 68$. Check: $45 + 17 + 68 = 130 \\equiv 30 \\pmod{100}$.",
      "correctAnswer": "68"
    },
    "q2": {
      "type": "multiple-choice",
      "explanation": "The homomorphism means untrusted infrastructure can process data it cannot read: encrypted databases, private analytics, sealed-bid auctions. The server learns nothing; the client decrypts only the final result.",
      "correctOptionId": "b",
      "optionExplanations": {
        "a": "Decryption cost is unchanged — the value is privacy, not speed.",
        "b": "Correct! Blind computation is the entire point of homomorphic encryption.",
        "c": "Ciphertexts do not shrink — if anything they expand.",
        "d": "Replay protection is unrelated to homomorphism."
      }
    }
  }
}

export function getQuizKey(lessonSlug: string): Record<string, QuizQuestionKey> | undefined {
  return QUIZ_KEYS[lessonSlug];
}
