import { NextResponse } from 'next/server';
import { isEvalConfigured } from '@/lib/consensus/evalProviders';

// Feature detection for LLM-dependent UI. The client must never guess from
// build-time env vars — it asks this endpoint instead.
export function GET() {
  const evalEnabled = isEvalConfigured();
  const assistantEnabled =
    evalEnabled && process.env.MOC_ASSISTANT_ENABLED !== 'false';
  return NextResponse.json({ evalEnabled, assistantEnabled });
}
