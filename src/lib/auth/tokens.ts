import 'server-only';

import { randomBytes, createHash } from 'crypto';
import { prisma } from '@/lib/db';

const VERIFY_TTL_MS = 1000 * 60 * 60 * 24; // 24h
const RESET_TTL_MS = 1000 * 60 * 60; // 1h

function generateToken(): { raw: string; hashed: string } {
  const raw = randomBytes(32).toString('base64url');
  return { raw, hashed: createHash('sha256').update(raw).digest('hex') };
}

export async function issueVerificationToken(userId: string): Promise<string> {
  const { raw, hashed } = generateToken();
  await prisma.verificationToken.create({
    data: { token: hashed, userId, expiresAt: new Date(Date.now() + VERIFY_TTL_MS) },
  });
  return raw;
}

export async function consumeVerificationToken(raw: string): Promise<string | null> {
  const hashed = createHash('sha256').update(raw).digest('hex');
  const record = await prisma.verificationToken.findUnique({ where: { token: hashed } });
  if (!record || record.expiresAt < new Date()) return null;
  await prisma.verificationToken.deleteMany({ where: { userId: record.userId } });
  return record.userId;
}

export async function issuePasswordResetToken(userId: string): Promise<string> {
  const { raw, hashed } = generateToken();
  await prisma.passwordResetToken.create({
    data: { token: hashed, userId, expiresAt: new Date(Date.now() + RESET_TTL_MS) },
  });
  return raw;
}

export async function consumePasswordResetToken(raw: string): Promise<string | null> {
  const hashed = createHash('sha256').update(raw).digest('hex');
  const record = await prisma.passwordResetToken.findUnique({ where: { token: hashed } });
  if (!record || record.expiresAt < new Date() || record.usedAt) return null;
  await prisma.passwordResetToken.update({ where: { id: record.id }, data: { usedAt: new Date() } });
  return record.userId;
}
