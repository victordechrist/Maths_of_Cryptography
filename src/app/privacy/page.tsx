import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy notice — Mathematics of Cryptography",
  description: "What data the Mathematics of Cryptography platform collects, why, and how to export or delete it.",
}

export default function PrivacyPage() {
  return (
    <div className="container max-w-3xl mx-auto px-4 py-12 space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Privacy notice</h1>
      <p className="text-muted-foreground text-sm">Last updated: December 2026</p>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">What is stored in your browser only</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Lesson completion, quiz scores, exercise progress, and consensus reasoning trees are stored first in your
          browser&apos;s localStorage. Without an account, nothing of this leaves your device. Interactive cryptography
          demos run entirely client-side.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">What is collected when you create an account</h2>
        <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1 leading-relaxed">
          <li>Account data: email address, optional name, password (stored only as a bcrypt hash), role, verification status.</li>
          <li>Learning records you choose to sync: course progress, quiz scores, challenge completions, exercise state.</li>
          <li>Reasoning trees: the thought nodes and edges you commit in consensus workspaces, synced as a backup once your email is verified.</li>
          <li>Security telemetry: rate-limit entries keyed by IP address or account, used solely to prevent abuse.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">What is never collected</h2>
        <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1 leading-relaxed">
          <li>Passwords in plaintext — only bcrypt hashes are stored.</li>
          <li>Behavioral advertising profiles, tracking cookies, or third-party analytics identifiers.</li>
          <li>Keystroke-level activity outside the platform&apos;s own learning interactions.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">AI processing</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          When enabled by the course operator, thoughts you commit in consensus workspaces may be sent to a large
          language model provider (Google Gemini or Groq) for advisory evaluation. This sends only the thought content
          and its surrounding task context — never your email, name, or account identifiers. When the feature is
          disabled, nothing is sent.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Retention</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Account and synced learning records are kept while your account exists. Verification and password-reset
          tokens expire within 24 hours and 1 hour respectively. Rate-limit telemetry is retained at most 24 hours.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Your controls</h2>
        <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1 leading-relaxed">
          <li><strong>Export:</strong> download every server-held record as JSON from your profile page.</li>
          <li><strong>Delete:</strong> permanently delete your account and all server-held data from your profile page.</li>
          <li><strong>Local data:</strong> clear your browser&apos;s localStorage to remove device-local progress at any time.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Instructor visibility</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Where instructor tooling is enabled, course staff can view enrolled students&apos; progress, scores, and
          synced reasoning trees for teaching and assessment purposes. Staff access is role-restricted and audited.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Contact</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Questions about this notice or your data can be raised through the course repository or with the course
          instructor directly.
        </p>
      </section>
    </div>
  )
}
