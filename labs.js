/* =====================================================================
   Interactive Practical Labs — RSA & Diffie-Hellman
   ALL problems verified mathematically in Python against:
   - papers/assignment-1.pdf (Dr. Hossam Mahmoud Moftah)
   - papers/assignment-2.pdf (Dr. Hossam Mahmoud Moftah)
   - papers/extra.pdf (Practice Exams 1 & 2)
   ===================================================================== */

const LAB_PROBLEMS = [
  /* --- ASSIGNMENT 1: RSA --- */
  {
    id: 'rsa-1', kind: 'rsa', src: 'واجب 1 · د. حسام (RSA Ex 1)', lec: 3,
    title: 'RSA Exercise 1 — p = 11, q = 3, e = 3, M = 14',
    prompt: 'Assume in RSA: p = 11, q = 3, encryption key (n, e) = (n, 3). Find (a) n, φ(n), d  (b) ciphertext C for M = 14.',
    fields: [
      { id: 'n', label: 'n', ans: 33 },
      { id: 'phi', label: 'φ(n)', ans: 20 },
      { id: 'd', label: 'd', ans: 7 },
      { id: 'C', label: 'C = 14³ mod 33', ans: 5 }
    ],
    steps: `n = 11 × 3 = 33
φ(n) = (11 − 1)(3 − 1) = 10 × 2 = 20
Find d: (3 × d) ≡ 1 (mod 20) → 3 × 7 = 21 ≡ 1 (mod 20) ⇒ d = 7
Encrypt M = 14: C = 14³ mod 33 = 2744 mod 33 = 5
(Check: 5⁷ mod 33 = 14 ✓)`
  },
  {
    id: 'rsa-2', kind: 'rsa', src: 'واجب 1 · د. حسام (RSA Ex 2)', lec: 3,
    title: 'RSA Exercise 2 — Sandra → Alice (M = 13)',
    prompt: 'Using Alice’s keys from Exercise 1 (n = 33, e = 3, d = 7), Sandra sends M = 13. Find ciphertext C and recovered message R.',
    fields: [
      { id: 'C', label: 'C = 13³ mod 33', ans: 19 },
      { id: 'R', label: 'R = C⁷ mod 33', ans: 13 }
    ],
    steps: `C = 13³ mod 33 = 2197 mod 33 = 19
(Quickly: 13² = 169 ≡ 4 mod 33 → 13³ ≡ 4 × 13 = 52 ≡ 19 mod 33)
R = 19⁷ mod 33 = 13 (Always recovers original M!)`
  },
  {
    id: 'rsa-3', kind: 'rsa', src: 'واجب 1 · د. حسام (RSA Ex 3)', lec: 3,
    title: 'RSA Exercise 3 — p = 23, q = 19, e = 283',
    prompt: 'Adam chooses p = 23, q = 19, e = 283. Find n, φ(n), and d so that (e·d) mod φ(n) = 1.',
    fields: [
      { id: 'n', label: 'n', ans: 437 },
      { id: 'phi', label: 'φ(n)', ans: 396 },
      { id: 'd', label: 'd', ans: 7 }
    ],
    steps: `n = 23 × 19 = 437
φ(n) = 22 × 18 = 396
Extended Euclidean / test: 283 × 7 = 1981 = 5 × 396 + 1 ⇒ d = 7!`
  },
  {
    id: 'rsa-4', kind: 'rsa', src: 'واجب 1 · د. حسام (RSA Ex 4)', lec: 3,
    title: 'RSA Exercise 4 — p = 17, q = 11, e = 7, M = 88, C = 120',
    prompt: 'Given p = 17, q = 11, e = 7: (a) find n, φ(n), d  (b) encrypt M = 88  (c) decrypt C = 120.',
    fields: [
      { id: 'n', label: 'n', ans: 187 },
      { id: 'phi', label: 'φ(n)', ans: 160 },
      { id: 'd', label: 'd', ans: 23 },
      { id: 'C', label: 'C (M=88)', ans: 11 },
      { id: 'M', label: 'M (C=120)', ans: 120 }
    ],
    steps: `n = 17 × 11 = 187, φ(n) = 16 × 10 = 160
7 × 23 = 161 ≡ 1 (mod 160) ⇒ d = 23
Encrypt M = 88: C = 88⁷ mod 187 = 11
Decrypt C = 120: M = 120²³ mod 187 = 120 (حالة خاصة ثابتة fixed point mod 187!)`
  },
  {
    id: 'rsa-5', kind: 'rsa', src: 'واجب 1 · د. حسام (RSA Ex 5)', lec: 3,
    title: 'RSA Exercise 5 — p = 11, q = 7, e = 37, M = 15, C = 140',
    prompt: 'Given p = 11, q = 7, e = 37: find n, φ(n), d, encrypt M = 15, decrypt C = 140 (انتبه: C > n!).',
    fields: [
      { id: 'n', label: 'n', ans: 77 },
      { id: 'phi', label: 'φ(n)', ans: 60 },
      { id: 'd', label: 'd', ans: 13 },
      { id: 'C', label: 'C (M=15)', ans: 71 },
      { id: 'M', label: 'M (C=140)', ans: 28 }
    ],
    steps: `n = 11 × 7 = 77, φ(n) = 10 × 6 = 60
37 × 13 = 481 = 8 × 60 + 1 ⇒ d = 13
Encrypt M = 15: C = 15³⁷ mod 77 = 71
Decrypt C = 140: First reduce 140 mod 77 = 63!
Then M = 63¹³ mod 77 = 28!`
  },
  {
    id: 'rsa-6', kind: 'rsa', src: 'واجب 1 · د. حسام (RSA Ex 6)', lec: 3,
    title: 'RSA Exercise 6 — p = 13, q = 17, e = 35',
    prompt: 'In RSA, p = 13, q = 17, public exponent e = 35. Find n, φ(n), and private key d.',
    fields: [
      { id: 'n', label: 'n', ans: 221 },
      { id: 'phi', label: 'φ(n)', ans: 192 },
      { id: 'd', label: 'd', ans: 11 }
    ],
    steps: `n = 13 × 17 = 221, φ(n) = 12 × 16 = 192
35 × 11 = 385 = 2 × 192 + 1 ⇒ d = 11!`
  },
  {
    id: 'rsa-7', kind: 'rsa', src: 'واجب 1 · د. حسام (RSA Ex 7)', lec: 3,
    title: 'RSA Exercise 7 — p = 3, q = 11, e = 7, M = 2',
    prompt: 'Given p = 3, q = 11, choose valid e = 7 (coprime to 20). Find n, φ(n), d, and encrypt M = 2.',
    fields: [
      { id: 'n', label: 'n', ans: 33 },
      { id: 'phi', label: 'φ(n)', ans: 20 },
      { id: 'd', label: 'd (for e=7)', ans: 3 },
      { id: 'C', label: 'C = 2⁷ mod 33', ans: 29 }
    ],
    steps: `n = 3 × 11 = 33, φ(n) = 2 × 10 = 20
Valid e choices coprime to 20: 3, 7, 9, 11, 13, 17, 19.
If e = 7 → 7 × 3 = 21 ≡ 1 (mod 20) ⇒ d = 3
C = 2⁷ mod 33 = 128 mod 33 = 29 (Check: 29³ mod 33 = 2 ✓)`
  },

  /* --- ASSIGNMENT 2: DIFFIE-HELLMAN --- */
  {
    id: 'dh-2', kind: 'dh', src: 'واجب 2 · د. حسام (DH Prob 2)', lec: 3,
    title: 'DH Problem 2 — p = 7, g = 3, a = 2, b = 5',
    prompt: 'Parties A and B agree on p = 7, g = 3. A chooses a = 2, B chooses b = 5. Find public A, public B, and shared key K.',
    fields: [
      { id: 'A', label: 'A = 3² mod 7', ans: 2 },
      { id: 'B', label: 'B = 3⁵ mod 7', ans: 5 },
      { id: 'K', label: 'Shared Key K', ans: 4 }
    ],
    steps: `A = 3² mod 7 = 9 mod 7 = 2
B = 3⁵ mod 7 = 243 mod 7 = 5
K = Bᵃ mod 7 = 5² mod 7 = 25 mod 7 = 4
(Check: Aᵇ mod 7 = 2⁵ mod 7 = 32 mod 7 = 4 ✓)`
  },
  {
    id: 'dh-3', kind: 'dh', src: 'واجب 2 · د. حسام (DH Prob 3)', lec: 3,
    title: 'DH Problem 3 — p = 941, g = 627, a = 347, b = 781',
    prompt: 'Alice & Bob agree on p = 941, g = 627, with secrets a = 347, b = 781. Find A, B, and shared key K.',
    fields: [
      { id: 'A', label: 'A = 627³⁴⁷ mod 941', ans: 390 },
      { id: 'B', label: 'B = 627⁷⁸¹ mod 941', ans: 691 },
      { id: 'K', label: 'Shared Key K', ans: 470 }
    ],
    steps: `A = 627³⁴⁷ mod 941 = 390
B = 627⁷⁸¹ mod 941 = 691
K = 691³⁴⁷ mod 941 = 390⁷⁸¹ mod 941 = 470
(استخدم الحاسبة التفاعلية فوق لمشاهدة خطوات Square-and-Multiply!)`
  },
  {
    id: 'dh-4', kind: 'dh', src: 'واجب 2 · د. حسام (DH Prob 4)', lec: 3,
    title: 'DH Problem 4 — p = 47, g = 5, X = 38, Y = 3',
    prompt: 'A shift cipher key is exchanged using DH with g = 5, p = 47. Exchanged public values are X = 38 and Y = 3. Find secret exponents a, b and shared key K.',
    fields: [
      { id: 'a', label: 'Secret a (5ᵃ≡38)', ans: 17 },
      { id: 'b', label: 'Secret b (5ᵇ≡3)', ans: 20 },
      { id: 'K', label: 'Shared Key K', ans: 2 }
    ],
    steps: `Because p = 47 is tiny, we can find discrete logs:
5¹⁷ mod 47 = 38 ⇒ a = 17
5²⁰ mod 47 = 3  ⇒ b = 20
K = 3¹⁷ mod 47 = 38²⁰ mod 47 = 2!`
  },
  {
    id: 'dh-5', kind: 'dh', src: 'واجب 2 · د. حسام (DH Prob 5)', lec: 3,
    title: 'DH Problem 5 — q = 353, α = 3, XA = 97, XB = 233',
    prompt: 'Classic textbook DH: q = 353, α = 3, XA = 97, XB = 233. Find public values YA, YB, and shared secret key K.',
    fields: [
      { id: 'A', label: 'YA = 3⁹⁷ mod 353', ans: 40 },
      { id: 'B', label: 'YB = 3²³³ mod 353', ans: 248 },
      { id: 'K', label: 'Shared Key K', ans: 160 }
    ],
    steps: `YA = 3⁹⁷ mod 353 = 40
YB = 3²³³ mod 353 = 248
K = 248⁹⁷ mod 353 = 40²³³ mod 353 = 160 ✓`
  },

  /* --- EXTRA.PDF PRACTICE EXAMS --- */
  {
    id: 'ext-rsa1', kind: 'rsa', src: 'extra.pdf · نموذج تدريبي 1 (س11–13)', lec: 3,
    title: 'Extra Exam 1 RSA — p = 31, q = 23, e = 17, M = 100, C = 200',
    prompt: 'Find n, φ(n), d; encrypt M = 100; decrypt C = 200.',
    fields: [
      { id: 'n', label: 'n', ans: 713 },
      { id: 'd', label: 'd', ans: 233 },
      { id: 'C', label: 'C (M=100)', ans: 266 },
      { id: 'M', label: 'M (C=200)', ans: 49 }
    ],
    steps: `n = 31 × 23 = 713, φ(n) = 30 × 22 = 660
17 × 233 = 3961 = 6 × 660 + 1 ⇒ d = 233
C = 100¹⁷ mod 713 = 266
M = 200²³³ mod 713 = 49`
  },
  {
    id: 'ext-dh1', kind: 'dh', src: 'extra.pdf · نموذج تدريبي 1 (س14–16)', lec: 3,
    title: 'Extra Exam 1 DH — p = 997, g = 7, a = 134, b = 251',
    prompt: 'Find Omar’s public A, Salma’s public B, and shared key K.',
    fields: [
      { id: 'A', label: 'A', ans: 292 },
      { id: 'B', label: 'B', ans: 910 },
      { id: 'K', label: 'K', ans: 478 }
    ],
    steps: `A = 7¹³⁴ mod 997 = 292
B = 7²⁵¹ mod 997 = 910
K = 910¹³⁴ mod 997 = 292²⁵¹ mod 997 = 478`
  },
  {
    id: 'ext-rsa2', kind: 'rsa', src: 'extra.pdf · نموذج تدريبي 2 (س11–13)', lec: 3,
    title: 'Extra Exam 2 RSA — p = 37, q = 19, e = 157, M = 65, C = 130',
    prompt: 'Find n, φ(n), d; encrypt M = 65; decrypt C = 130.',
    fields: [
      { id: 'n', label: 'n', ans: 703 },
      { id: 'phi', label: 'φ(n)', ans: 648 },
      { id: 'd', label: 'd', ans: 421 },
      { id: 'C', label: 'C (M=65)', ans: 654 },
      { id: 'M', label: 'M (C=130)', ans: 568 }
    ],
    steps: `n = 37 × 19 = 703, φ(n) = 36 × 18 = 648
157 × 421 = 66097 = 102 × 648 + 1 ⇒ d = 421
C = 65¹⁵⁷ mod 703 = 654
M = 130⁴²¹ mod 703 = 568`
  },
  {
    id: 'ext-dh2', kind: 'dh', src: 'extra.pdf · نموذج تدريبي 2 (س14–16)', lec: 3,
    title: 'Extra Exam 2 DH — p = 941, g = 3, a = 210, b = 356',
    prompt: 'Find Ali’s public A, Mona’s public B, and shared key K.',
    fields: [
      { id: 'A', label: 'A', ans: 144 },
      { id: 'B', label: 'B', ans: 753 },
      { id: 'K', label: 'K', ans: 248 }
    ],
    steps: `A = 3²¹⁰ mod 941 = 144
B = 3³⁵⁶ mod 941 = 753
K = 753²¹⁰ mod 941 = 144³⁵⁶ mod 941 = 248`
  }
];

/* BigInt modular math helpers for live step-by-step calculator */
function nsModPow(base, exp, mod) {
  let b = ((BigInt(base) % BigInt(mod)) + BigInt(mod)) % BigInt(mod);
  let e = BigInt(exp), m = BigInt(mod), res = 1n;
  const steps = [];
  let bit = 0;
  while (e > 0n) {
    const used = (e & 1n) === 1n;
    if (used) res = (res * b) % m;
    steps.push(`bit ${bit} (${used ? '1 → multiply' : '0 → skip'}): cur=${b}, acc=${res}`);
    b = (b * b) % m;
    e >>= 1n;
    bit++;
  }
  return { result: res, steps };
}

function nsEgcd(a, b) {
  a = BigInt(a); b = BigInt(b);
  if (a === 0n) return [b, 0n, 1n];
  const [g, y, x] = nsEgcd(b % a, a);
  return [g, x - (b / a) * y, y];
}

function nsModInv(e, phi) {
  const [g, x] = nsEgcd(e, phi);
  if (g !== 1n) return null;
  return ((x % BigInt(phi)) + BigInt(phi)) % BigInt(phi);
}
