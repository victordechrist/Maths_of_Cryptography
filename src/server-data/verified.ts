import 'server-only';

import { prisma } from '@/lib/db';

/**
 * Server-verified assessment results. These rows are the only trustworthy
 * completion signal in the platform: they are written exclusively by
 * scoring endpoints after server-side checking, never from client-asserted
 * state. Synced localStorage backups carry no grading authority.
 */
export async function recordVerifiedResult(opts: {
  userId: string;
  lessonSlug: string;
  kind: 'exercise' | 'quiz' | 'challenge';
  refId: string;
  correct: boolean;
}): Promise<void> {
  try {
    await prisma.verifiedResult.create({
      data: {
        userId: opts.userId,
        lessonSlug: opts.lessonSlug,
        kind: opts.kind,
        refId: opts.refId,
        correct: opts.correct,
      },
    });
  } catch (error) {
    // Scoring feedback must never fail because the audit write did.
    console.error('[verified] failed to record result', error);
  }
}
