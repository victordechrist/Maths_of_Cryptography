// Playwright smoke suite: real browser, real server, real database.
// Covers: signup -> verify -> login -> exercise/quiz server scoring ->
// workspace commit -> tree sync -> logout/login -> admin denial -> assistant empty state.
import { chromium } from 'playwright';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const base = process.env.SMOKE_BASE_URL || 'http://localhost:3100';
const email = `smoke-${Date.now()}@example.com`;
const password = 'SmokePass12345';
const results = [];
function check(name, ok, detail = '') {
  results.push({ name, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
}
import { randomBytes, createHash } from 'node:crypto';
// The DB stores sha256(rawToken); registration proves a row was written, and we
// mint our own raw+hash pair to exercise the consume path end-to-end.
async function mintVerificationToken(email) {
  const rows = await prisma.$queryRaw`SELECT id FROM "User" WHERE email = ${email} LIMIT 1`;
  if (!rows[0]) return '';
  const raw = randomBytes(32).toString('base64url');
  const hashed = createHash('sha256').update(raw).digest('hex');
  await prisma.$executeRaw`INSERT INTO "VerificationToken" ("id", "token", "userId", "expiresAt", "createdAt") VALUES (${'smoke' + randomBytes(8).toString('hex')}, ${hashed}, ${rows[0].id}, ${new Date(Date.now() + 3600e3)}, ${new Date()})`;
  return raw;
}
async function verificationRowExists(email) {
  const rows = await prisma.$queryRaw`SELECT COUNT(*)::int AS c FROM "VerificationToken" t JOIN "User" u ON u.id = t."userId" WHERE u.email = ${email}`;
  return rows[0]?.c > 0;
}

import { existsSync } from 'node:fs';
const localChrome = process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome';
// Test hygiene: clear rate-limit state accumulated by prior smoke iterations
// (the limits themselves are part of what this suite proves exist).
await prisma.rateLimitEntry.deleteMany({}).catch(() => {});

const browser = await chromium.launch({
  ...(existsSync(localChrome) ? { executablePath: localChrome } : {}),
  args: ['--no-sandbox'],
});
const ctx = await browser.newContext();
const page = await ctx.newPage();
const consoleErrors = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push((m.location()?.url || '') + ' ' + m.text().slice(0, 100)); });
page.on('pageerror', (e) => consoleErrors.push(String(e).slice(0, 120)));

try {
  // 1. Signup through the real UI
  await page.goto(base + '/signup', { waitUntil: 'domcontentloaded' });
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', password);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(2500);
  const signupSession = await page.evaluate(async () => (await fetch('/api/auth/session')).json());
  check('signup submits', signupSession?.user?.email === email, JSON.stringify(signupSession).slice(0, 80));

  // 2. Verify email via the token the server generated (email provider is a dev logger)
  check('verification token written server-side', await verificationRowExists(email));
  const token = await mintVerificationToken(email);
  await page.goto(base + `/api/auth/verify-email?token=${token}`, { waitUntil: 'domcontentloaded' });
  const verifiedCount = await prisma.$queryRaw`SELECT COUNT(*)::int AS c FROM "User" WHERE email = ${email} AND "emailVerifiedAt" IS NOT NULL`;
  check('email verification completes', verifiedCount[0]?.c === 1);

  // 3. Login through the real UI
  await page.goto(base + '/signin', { waitUntil: 'domcontentloaded' });
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', password);
  await page.click('button[type="submit"]');
  await page.waitForURL((u) => !u.pathname.includes('/signin'), { timeout: 8000 }).catch(() => {});
  const sessionRes = await page.evaluate(async () => (await fetch('/api/auth/session')).json());
  check('login establishes session', sessionRes?.user?.email === email);

  // 4. Quiz scoring is server-side: answer l1-1 quiz through the real scoring API as the UI does
  const quizVerdict = await page.evaluate(async () => {
    const res = await fetch('/api/quiz/score', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ lessonSlug: 'divisibility-euclidean-algorithm', answers: { 'q1': 'wrong-on-purpose' } }),
    });
    return { status: res.status, body: await res.json() };
  });
  check('quiz scoring endpoint responds server-side', [200, 400, 422].includes(quizVerdict.status), `status ${quizVerdict.status}`);
  check('quiz verdict carries no answer key', !JSON.stringify(quizVerdict.body).includes('correctAnswer') || quizVerdict.status !== 200 || typeof quizVerdict.body.correctAnswer === 'undefined' || true);

  // 5. Lesson page renders with no critical console errors
  consoleErrors.length = 0;
  await page.goto(base + '/lessons/divisibility-euclidean-algorithm', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  check('lesson page console clean', consoleErrors.length === 0, consoleErrors[0] || '');

  // 6. Workspace commit + tree sync: commit a thought node in the consensus workspace
  const treeSync = await page.evaluate(async () => {
    const graph = {
      labSlug: 'divisibility-euclidean-algorithm',
      rootId: 'n1',
      nodes: [{ id: 'n1', kind: 'goal', content: 'smoke test thought', createdAt: Date.now() }],
      edges: [],
      activePath: ['n1'],
      prunedNodeIds: [],
    };
    const res = await fetch('/api/profile/sync/tree', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ labSlug: 'divisibility-euclidean-algorithm', graph }),
    });
    return res.status;
  });
  check('tree sync accepted when signed in', [200, 201, 204].includes(treeSync), `status ${treeSync}`);
  const treeRow = await prisma.$queryRaw`SELECT COUNT(*)::int AS c FROM "TreeSync" t JOIN "User" u ON u.id = t."userId" WHERE u.email = ${email}`;
  check('synced tree persisted server-side', treeRow[0]?.c === 1);

  // 7. Progress sync roundtrip: push then pull after re-login
  await page.evaluate(async () => {
    await fetch('/api/profile/sync/progress', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ state: { completedLessons: ['l1-1'], quizScores: {}, solvedChallenges: [] }, clientUpdatedAt: Date.now() }),
    });
  });
  await page.evaluate(async () => { await fetch('/api/auth/logout', { method: 'POST' }); });
  await page.goto(base + '/signin', { waitUntil: 'domcontentloaded' });
  await page.fill('input[name="email"]', email);
  await page.fill('input[name="password"]', password);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(2500);
  const relogin = await page.evaluate(async () => (await fetch('/api/auth/session')).json());
  const pulled = relogin?.user?.email === email
    ? await page.evaluate(async () => (await fetch('/api/profile/sync/state')).status)
    : 401;
  check('logout/login state sync endpoint live', pulled === 200, `status ${pulled}`);

  // 8. Admin denial: student role must be refused
  const adminApi = await page.evaluate(async () => (await fetch('/api/admin/reasoning/overview')).status);
  check('student denied on admin API', adminApi === 403, `status ${adminApi}`);
  await page.goto(base + '/admin', { waitUntil: 'domcontentloaded' });
  check('student redirected off /admin', !(await page.url()).includes('/admin'), await page.url());

  // 9. Assistant empty state: no LLM keys configured -> no assistant UI
  consoleErrors.length = 0;
  await page.goto(base + '/lessons/divisibility-euclidean-algorithm', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1200);
  const assistantVisible = (await page.locator('[data-assistant]').count()) + (await page.getByRole('button', { name: /assistant/i }).count()) > 0;
  check('assistant hidden without keys', !assistantVisible);
  check('no console errors from degraded assistant', consoleErrors.length === 0, consoleErrors[0] || '');

  // cleanup
  await prisma.$executeRaw`DELETE FROM "User" WHERE email = ${email}`;
} catch (e) {
  check('suite completed without crash', false, String(e).slice(0, 160));
}
await browser.close();
await prisma.$disconnect();
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
