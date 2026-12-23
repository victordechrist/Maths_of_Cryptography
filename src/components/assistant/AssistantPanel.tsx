'use client';

// Floating course-assistant chat panel for lesson pages. Renders nothing
// until /api/consensus/status confirms the assistant exists — a dormant or
// unconfigured LLM must never show live-looking UI.

import { useEffect, useRef, useState } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface Status {
  evalEnabled: boolean;
  assistantEnabled: boolean;
}

export function AssistantPanel({ lessonSlug }: { lessonSlug: string }) {
  const [status, setStatus] = useState<Status | null>(null);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/api/consensus/status')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => setStatus(data))
      .catch(() => setStatus({ evalEnabled: false, assistantEnabled: false }));
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  if (!status || !status.assistantEnabled) return null;

  async function send() {
    const text = input.trim();
    if (!text || sending) return;
    setInput('');
    setError(null);
    const next = [...messages, { role: 'user' as const, content: text }];
    setMessages(next);
    setSending(true);
    try {
      const res = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonSlug,
          message: text,
          history: next.slice(-12).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      if (res.status === 429) {
        const data = await res.json().catch(() => ({}));
        setError(
          data.error === 'daily-budget-exhausted'
            ? 'Daily assistant budget reached — the assistant is unavailable until tomorrow.'
            : 'Rate limit reached — wait a moment before sending again.',
        );
        return;
      }
      if (!res.ok) {
        setError('Assistant unavailable right now — try again later.');
        return;
      }
      const data = await res.json();
      setMessages([...next, { role: 'assistant', content: data.answer }]);
      if (typeof data.remainingToday === 'number') setRemaining(data.remainingToday);
    } catch {
      setError('Network error — the assistant could not be reached.');
    } finally {
      setSending(false);
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open course assistant"
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h8M8 14h5m7-2a9 9 0 1 1-4-7.5" />
        </svg>
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Course assistant"
      className="fixed bottom-5 right-5 z-40 flex h-[28rem] w-80 flex-col rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
    >
      <div className="flex items-center justify-between border-b border-slate-200 px-3 py-2 dark:border-slate-700">
        <div className="text-sm font-semibold">Course assistant</div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close assistant"
          className="rounded p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-2 text-sm">
        {messages.length === 0 && (
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Ask about the math in this lesson. I give hints, not answers — exercises and quizzes are yours to solve.
          </p>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`my-2 flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] whitespace-pre-wrap rounded-lg px-3 py-2 ${
                m.role === 'user'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {sending && <div className="my-2 text-xs text-slate-400">Thinking…</div>}
        {error && <div className="my-2 rounded bg-amber-50 px-2 py-1 text-xs text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">{error}</div>}
        <div ref={bottomRef} />
      </div>
      <div className="border-t border-slate-200 px-3 py-2 dark:border-slate-700">
        {remaining !== null && (
          <div className="mb-1 text-right text-[10px] text-slate-400">{remaining} messages left today</div>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
          className="flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={2000}
            placeholder="Ask a question…"
            aria-label="Message the course assistant"
            className="min-w-0 flex-1 rounded border border-slate-300 bg-transparent px-2 py-1.5 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-600"
          />
          <button
            type="submit"
            disabled={sending || !input.trim()}
            className="rounded bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-40"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
