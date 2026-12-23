"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function ProfileActions() {
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [confirming, setConfirming] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" })
    router.push("/")
    router.refresh()
  }

  async function deleteAccount() {
    setError(null)
    setPending(true)
    try {
      const res = await fetch("/api/auth/delete-account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Deletion failed.")
        return
      }
      router.push("/")
      router.refresh()
    } catch {
      setError("Network error — please try again.")
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <Card>
        <CardHeader><CardTitle>Data &amp; privacy</CardTitle></CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button variant="outline" asChild>
            <a href="/api/profile/export" download>Export my data (JSON)</a>
          </Button>
          <Button variant="outline" asChild>
            <a href="/privacy">Privacy notice</a>
          </Button>
          <Button variant="outline" onClick={logout}>Sign out</Button>
        </CardContent>
      </Card>

      <Card className="border-destructive/40">
        <CardHeader><CardTitle className="text-destructive">Delete account</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {!confirming ? (
            <>
              <p className="text-sm text-muted-foreground">
                Permanently deletes your account and all server-held progress, trees, and activity data.
                Local browser data is unaffected.
              </p>
              <Button variant="destructive" onClick={() => setConfirming(true)}>Delete my account</Button>
            </>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">Confirm with your password. This cannot be undone.</p>
              <div className="space-y-1.5">
                <label htmlFor="delete-password" className="text-sm font-medium">Password</label>
                <input
                  id="delete-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-destructive"
                />
              </div>
              {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
              <div className="flex gap-2">
                <Button variant="destructive" onClick={deleteAccount} disabled={pending || !password}>
                  {pending ? "Deleting…" : "Permanently delete"}
                </Button>
                <Button variant="outline" onClick={() => { setConfirming(false); setPassword(""); setError(null) }}>
                  Cancel
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </>
  )
}
