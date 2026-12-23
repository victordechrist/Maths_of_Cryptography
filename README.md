# Mathematics of Cryptography — Open Courseware

An open-source, interactive web course for **Mathematics of Cryptography**, designed for computer scientists, cybersecurity engineers, and mathematicians.

Mirroring the design language and component structure of modern open courseware platforms, this project provides rigorous mathematical foundations alongside live, client-side interactive cryptography labs.

---

## 🚀 Quickstart & Local Setup

### Prerequisites
- **Node.js**: v18.x or v20.x+
- **npm**: v9.x+

### Setup Commands
```bash
# 1. Clone the repository
git clone https://github.com/victordechrist/Maths_of_Cryptography.git
cd Maths_of_Cryptography

# 2. Install dependencies
npm install

# 3. Configure environment (see Environment below)
cp .env.example .env

# 4. Apply database migrations
npm run db:migrate

# 5. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment & Database

Accounts, sync, and instructor tooling require a Postgres database. Copy `.env.example` to `.env` and set:

- `DATABASE_URL` — Postgres connection string (local dev example: `postgresql://postgres:postgres@localhost:5432/moc`)
- `AUTH_SECRET` — session signing secret, at least 32 random chars (`openssl rand -hex 32`)
- `RESEND_API_KEY` (optional) — transactional email provider; without it, verification/reset links are printed to the server log in development
- `MOC_EVAL_PROVIDER` / `GEMINI_API_KEY` / `GROQ_API_KEY` (optional) — enable LLM evaluation of consensus thoughts

Useful scripts:

- `npm run db:migrate` — apply migrations to a dev database (`prisma migrate dev`)
- `npm run db:deploy` — apply migrations in production (`prisma migrate deploy`); run this as the release step on deploys that include schema changes

Learning content, interactive demos, exercises, and consensus trees still work fully without accounts — everything is localStorage-first; accounts add verified cross-device sync.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling & Design**: [Tailwind CSS v4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/)
- **Mathematics Rendering**: [KaTeX](https://katex.org/) (rendered securely via custom `FormattedText` component)
- **Icons**: [Lucide React](https://lucide.react.dev/)
- **Theme Support**: `next-themes` (Dark Mode & Light Mode support)
- **Persistence**: `localStorage` (Client-side lesson completion, quiz scores, and challenge progress)

---

## 🔒 Local-first Learning / Optional Backend

The learning experience is **local-first**; accounts and sync are optional additions:
- **Course content needs no database**: All course metadata, syllabus structures, lesson content, and quizzes are stored in strongly typed TypeScript modules in `src/data/`. (Account/sync data uses Postgres.)
- **No Environment Variables / API Keys Required**: All interactive cryptographic tools (Caesar cipher, Frequency analysis, Modular arithmetic, Diffie-Hellman key exchange, RSA key generator, and Elliptic curve point addition) are pure client-side algorithms.
- **No Authentication Required for learning**: User progress is stored locally in the browser's `localStorage` and syncs to the server only for verified signed-in users.

---

## 📖 Single Source of Truth: The Syllabus

The course content is strictly driven by `src/data/syllabus.ts`. Every module, topic, and lesson directly corresponds to the 6 core modules:

1. **Foundations of Number Theory & Modular Arithmetic**
2. **Abstract Algebra for Cryptography**
3. **Symmetric Cryptography & Information Theory**
4. **Public-Key Cryptography & Hard Problems**
5. **Elliptic Curve Cryptography (ECC)**
6. **Advanced Topics & Modern Cryptography**

---

## ➕ How to Add or Modify a Lesson

1. **Update `src/data/syllabus.ts`**:
   Add a new `Lesson` object to the appropriate `Module` in `syllabusModules`:
   ```ts
   {
     slug: "new-cryptographic-primitive",
     title: "New Cryptographic Primitive",
     order: 4,
     description: "Overview of the new primitive...",
     estimatedTime: "2 Hours",
     keyTopics: ["Topic A", "Topic B"]
   }
   ```

2. **Add Content in `src/data/lessons/`**:
   Create or edit the relevant module file in `src/data/lessons/` (e.g., `module1.ts`):
   ```ts
   export const newLessonDetail: LessonDetail = {
     slug: "new-cryptographic-primitive",
     moduleSlug: "foundations-number-theory",
     sections: [
       {
         id: "overview",
         title: "Overview",
         content: "Mathematical description using LaTeX like $E(m) = m^e \\bmod n$...",
         callout: {
           type: "note",
           title: "Key Takeaway",
           content: "Note content here..."
         }
       }
     ],
     summaryTakeaways: ["Takeaway 1", "Takeaway 2"]
   }
   ```

3. **Export from `src/data/lessons/index.ts`**:
   Include the new `LessonDetail` in `allLessonDetails`.

4. **Static Page Generation**:
   Next.js will automatically detect the new slug during `npm run build` and generate static pages for `/lessons/[slug]` and `/modules/[moduleSlug]/[lessonSlug]`.

---

## 🧪 Build & Lint Checks

```bash
# Run ESLint checks
npm run lint

# Build production static bundle
npm run build
```

---

## 🌐 Deploying to Vercel

1. Push your changes to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Framework Preset: **Next.js**.
4. Build Command: `npm run build`.
5. Output Directory: `.next`.
6. Click **Deploy** (No environment variables required).

---

## 🧩 Guided Exercises & Reasoning Trees (`moc:v1`)

Two interactive features live alongside the lessons — both fully client-side, persisted in `localStorage` under the `moc:v1` namespace (independent of `crypto_course_progress`):

- **Exercise** — drag-and-drop guided construction: assemble the algorithm one step at a time. Sequential step locking, deterministic shuffle, checks report only "N of M in the right place", free resets, ArrowUp/ArrowDown keyboard reordering.
- **Workspace** — a consensus (reasoning) tree: narrated scenes elicit a committed thought per scene; the tree scores against a hidden gold tree (alignment %, confirmed/error/pruned counts).

### Authoring an exercise

One file per lesson at `src/lib/exercises/lessons/l<M>-<order>.ts` (e.g. `l1-1.ts` = module 1, order 1), registered in `src/lib/exercises/index.ts` keyed by the lesson slug:

```ts
export const l1_1Exercise: LabExercise = {
  labSlug: 'divisibility-euclidean-algorithm', // must match syllabus.ts
  title: 'The Extended Euclidean Algorithm',
  intro: 'One line on what the student builds and why.',
  steps: [{
    id: 'l1-1-s1', order: 1,
    title: 'Extended GCD loop',
    instruction: 'What to assemble and why the order matters.',
    expectedInput: 'a, b (a > b > 0)',
    expectedOutput: '(gcd, x, y) with a·x + b·y = gcd',
    solution: ['b1', 'b2', 'b3'],        // ordered block ids — never rendered
    blocks: [
      { id: 'b1', code: 'def extended_gcd(a, b):', caption: 'signature' },
      // ...
      { id: 'b9', code: '...', caption: 'why it tempts', isDistractor: true },
    ],
  }],
};
```

Invariants: solutions concatenate into valid Python; 1–2 `isDistractor` blocks per step encode the lesson's real misconception; `solution`/`isDistractor` stay out of rendered DOM.

### Authoring a reasoning task

One file per lesson at `src/lib/consensus/tasks/l<M>-<order>.ts`, registered in `src/lib/consensus/index.ts`:

```ts
export const l1_1Task: LabTask = {
  labSlug: 'divisibility-euclidean-algorithm',
  title: '…', brief: '…',
  scenes: [{ id, order, title, narration, goal, goldNodeIds, elicitation: 'code-cell', hints }],
  goldTree: { /* 10 nodes: goal → 3 subgoals → operator/evidence leaves, ≤2 children/node */ },
};
```

Invariants: `error` commits branch as dead-end children (never mutate the parent); repairs add a `repairs` edge and prune the target; the gold tree stays locked until ≥1 commit per scene, then is read-only; matching is token-overlap (threshold 0.4, min 2 hits) — phrasing does not need to be exact.

### Storage contract

- `moc:v1:exercise:{lessonSlug}:{stepId}` → `ExerciseStepProgress` (placed ids, attempts, completedAt)
- `moc:v1:tree:{lessonSlug}` → `ConsensusGraph`
- Bump the `v1` segment only if a persisted shape changes incompatibly.

## ⚙️ Optional: Live Process Evaluation (reasoning trees)

The consensus thought-tree can optionally show an advisory LLM rating (`sure` / `maybe` / `impossible` + short explanation) next to each committed thought. The gold-tree score remains the official metric — process ratings never affect grading. Everything is disabled by default and the site builds and runs fine without any of these variables.

| Variable | Values | Purpose |
|---|---|---|
| `NEXT_PUBLIC_MOC_PROCESS_EVAL` | `1` to enable | Client-side gate; the browser only calls the evaluation API when this is `1`. |
| `MOC_EVAL_PROVIDER` | `gemini` (default) or `groq` | Which LLM backend the server route uses. |
| `GEMINI_API_KEY` | Google AI Studio key | Required when provider is `gemini`. Free tier available (daily caps apply; free-tier prompts may be used by Google). |
| `MOC_EVAL_MODEL` | model id | Gemini model override (default `gemini-3.8-flash`). |
| `GROQ_API_KEY` | Groq console key | Required when provider is `groq`. Free tier: 30 RPM / 1,000 req/day. |
| `MOC_EVAL_MODEL_GROQ` | model id | Groq model override (default `openai/gpt-oss-120b`). |
| `NEXT_PUBLIC_MOC_PROCESS_EVAL_AUTO` | `1` to enable | Also rate auto-committed (templated) nodes — off by default. |

Create keys in [Google AI Studio](https://aistudio.google.com/) or the [Groq console](https://console.groq.com/), and set the variables in your Vercel project settings (and `.env.local` for development — never commit keys).

## 🚢 Deployment runbook

**Stack:** Next.js 16 on Vercel + Postgres (any managed provider) + optional Resend (email) + optional Gemini/Groq (AI features).

1. **Database.** Provision Postgres. Run migrations against it: `DATABASE_URL=... npx prisma migrate deploy`. Vercel: add `DATABASE_URL` in project env vars.
2. **Required env:** `DATABASE_URL`, `AUTH_SECRET` (≥32 random chars, `openssl rand -hex 32`), `NEXT_PUBLIC_SITE_URL` (canonical origin — used in email links, OG metadata, sitemap).
3. **Email (production-required).** Without `RESEND_API_KEY` verification/reset links are only logged server-side and users cannot verify. Set `RESEND_API_KEY` and `MAIL_FROM` (a verified sending domain).
4. **AI features (optional).** `MOC_EVAL_PROVIDER` + `GEMINI_API_KEY` or `GROQ_API_KEY` enable consensus evaluation and the course assistant. Unset = features hide cleanly. `MOC_ASSISTANT_ENABLED=false` is the assistant kill switch.
5. **Admin users.** Roles live in the `User.role` column (`STUDENT`/`ADMIN`). Promote with SQL: `UPDATE "User" SET role='ADMIN' WHERE email='...'`.
6. **Smoke check after deploy:** `SMOKE_BASE_URL=https://your-deployment node e2e/smoke.mjs` (needs `DATABASE_URL` pointing at the same database).

**Security posture:** CSP + frame-ancestors deny embedding, `no-store` on all `/api/*`, rate limits enforced in the database, answer keys never shipped to the client.
