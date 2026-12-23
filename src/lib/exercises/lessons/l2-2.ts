import type { LabExercise } from '../types';

// Lesson 2.2 — Ring Theory & Polynomial Rings.
// Solutions concatenate into valid Python (stdlib only). Polynomials are
// coefficient lists, highest degree first: x² + 2x + 1 = [1, 2, 1].
export const l2_2Exercise: LabExercise = {
  labSlug: 'ring-theory-polynomials',
  title: 'Polynomial Rings in Code',
  intro:
    'Build the polynomial arithmetic AES runs on: addition and multiplication of polynomials over a prime field, then division with remainder — the operation that defines every quotient ring.',
  steps: [
    {
      id: 'l2-2-s1',
      order: 1,
      title: 'Polynomial addition over 𝔽_p',
      instruction:
        'Assemble poly_add — align coefficients by degree and reduce mod p. Padding the SHORTER polynomial with leading zeros keeps positions honest: index 0 is always the highest degree.',
      expectedInput: 'two polynomials as coefficient lists (highest degree first), prime p',
      expectedOutput: 'their sum over 𝔽_p[x]',
      blocks: [
        { id: 'b1', code: 'def poly_add(f, g, p):', caption: 'signature' },
        {
          id: 'b2',
          code: '    n = max(len(f), len(g))',
          caption: 'result length is the longer degree count',
        },
        {
          id: 'b3',
          code: '    f = [0] * (n - len(f)) + f\n    g = [0] * (n - len(g)) + g',
          caption: 'LEFT-pad with zeros — leading zeros do not change the polynomial',
        },
        {
          id: 'b4',
          code: '    return [(a + b) % p for a, b in zip(f, g)]',
          caption: 'coefficient-wise addition reduced mod p',
        },
        {
          id: 'b5',
          code: '    f = f + [0] * (n - len(f))\n    g = g + [0] * (n - len(g))',
          caption: 'RIGHT-padding — shifts every coefficient to the wrong degree',
        },
      ],
    },
    {
      id: 'l2-2-s2',
      order: 2,
      title: 'Polynomial multiplication over 𝔽_p',
      instruction:
        'Assemble poly_mul — the convolution: coefficient k of the product sums every aᵢbⱼ with i + j positioned correctly. Track degrees by position, not by value.',
      expectedInput: 'two polynomials (highest degree first), prime p',
      expectedOutput: 'their product over 𝔽_p[x]',
      blocks: [
        { id: 'b1', code: 'def poly_mul(f, g, p):', caption: 'signature' },
        {
          id: 'b2',
          code: '    result = [0] * (len(f) + len(g) - 1)',
          caption: 'degrees add: product length is len f + len g − 1',
        },
        { id: 'b3', code: '    for i, a in enumerate(f):', caption: 'each coefficient of f…' },
        { id: 'b4', code: '        for j, b in enumerate(g):', caption: '…meets each of g' },
        {
          id: 'b5',
          code: '            result[i + j] = (result[i + j] + a * b) % p',
          caption: 'position i + j collects the convolution, reduced mod p',
        },
        { id: 'b6', code: '    return result', caption: 'the product polynomial' },
        {
          id: 'b7',
          code: '            result[i * j] = (result[i * j] + a * b) % p',
          caption: 'multiplying positions — degree adds, it never multiplies',
        },
      ],
    },
    {
      id: 'l2-2-s3',
      order: 3,
      title: 'Division with remainder',
      instruction:
        'Assemble poly_div — long division: cancel the leading term of the running remainder by subtracting the right multiple of the divisor. The inverse of the divisor’s leading coefficient is what makes each cancellation exact over 𝔽_p.',
      expectedInput: 'dividend f, divisor g (both over 𝔽_p), prime p',
      expectedOutput: '(quotient, remainder) with deg remainder < deg g',
      blocks: [
        { id: 'b1', code: 'def poly_div(f, g, p):', caption: 'signature' },
        {
          id: 'b2',
          code: '    rem = f[:]\n    deg_diff = len(f) - len(g)\n    quotient = [0] * (deg_diff + 1)',
          caption: 'remainder starts as the dividend; quotient sized by degree gap',
        },
        { id: 'b3', code: '    for i in range(deg_diff + 1):', caption: 'one cancellation per quotient position' },
        {
          id: 'b4',
          code: '        factor = rem[i] * pow(g[0], -1, p) % p',
          caption: 'scale so the leading terms cancel — needs the inverse of g’s lead',
        },
        { id: 'b5', code: '        quotient[i] = factor', caption: 'record this quotient term' },
        {
          id: 'b6',
          code: '        for j in range(len(g)):\n            rem[i + j] = (rem[i + j] - factor * g[j]) % p',
          caption: 'subtract factor·g shifted into position — leading term dies',
        },
        {
          id: 'b7',
          code: '    return quotient, rem[deg_diff + 1:]',
          caption: 'remainder is what survives below the division depth',
        },
        {
          id: 'b8',
          code: '        factor = rem[i] * g[0] % p',
          caption: 'multiplying by the lead instead of its inverse — cancellation almost never happens',
        },
      ],
    },
  ],
};
