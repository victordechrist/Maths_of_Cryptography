"use client"

import React, { useState, Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

function VerifyEmailContent() {
  const searchParams = useSearchParams()
  const state = searchParams.get("state") || "pending"
  const [resendStatus, setResendStatus] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function resend() {
    setPending(true)
    setResendStatus(null)
    try {
      const res = await fetch("/api/auth/resend-verification", { method: "POST" })
      const data = await res.json().catch(() => ({}))
      setResendStatus(
        res.ok
          ? "Verification email sent — check your inbox. (In development, the link is in the server log.)"
          : typeof data.error === "string"
            ? data.error
            : "Could not resend right now.",
      )
    } catch {
      setResendStatus("Network error — please try again.")
    } finally {
      setPending(false)
    }
  }

  if (state === "success") {
    return (
      <Card>
        <CardHeader><CardTitle>Email verified</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Your account is verified. Progress and reasoning trees now sync across your devices.
          </p>
          <Button asChild><Link href="/profile">Go to your profile</Link></Button>
        </CardContent>
      </Card>
    )
  }

  if (state === "invalid") {
    return (
      <Card>
        <CardHeader><CardTitle>Link invalid or expired</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            This verification link is no longer valid. Request a fresh one below.
          </p>
          <Button onClick={resend} disabled={pending}>{pending ? "Sending…" : "Resend verification email"}</Button>
          {resendStatus && <p className="text-sm text-muted-foreground">{resendStatus}</p>}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader><CardTitle>Verify your email</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          We sent a verification link to your email address. Open it to enable cross-device sync.
          You can keep learning right away — verification is only required for sync.
        </p>
        <p className="text-xs text-muted-foreground">
          In development without an email provider, the link is printed in the server log.
        </p>
        <Button variant="outline" onClick={resend} disabled={pending}>
          {pending ? "Sending…" : "Resend verification email"}
        </Button>
        {resendStatus && <p className="text-sm text-muted-foreground">{resendStatus}</p>}
      </CardContent>
    </Card>
  )
}

export default function VerifyEmailPage() {
  return (
    <div className="container max-w-md mx-auto px-4 py-16">
      <Suspense>
        <VerifyEmailContent />
      </Suspense>
    </div>
  )
}
