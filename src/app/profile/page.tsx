import { redirect } from "next/navigation"
import { prisma } from "@/lib/db"
import { getSession } from "@/lib/auth/session"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ProfileActions } from "./profile-actions"

export const dynamic = "force-dynamic"

export default async function ProfilePage() {
  const session = await getSession()
  if (!session) redirect("/signin?callbackUrl=/profile")

  const [user, progressRecords, treeSyncs] = await Promise.all([
    prisma.user.findUnique({
      where: { id: session.sub },
      select: { email: true, name: true, role: true, emailVerifiedAt: true, createdAt: true },
    }),
    prisma.progressRecord.findMany({ where: { userId: session.sub }, orderBy: { updatedAt: "desc" } }),
    prisma.treeSync.findMany({ where: { userId: session.sub }, orderBy: { syncedAt: "desc" } }),
  ])

  if (!user) redirect("/signin")

  return (
    <div className="container max-w-3xl mx-auto px-4 py-12 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Your profile</h1>

      <Card>
        <CardHeader><CardTitle>Account</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between gap-4 flex-wrap">
            <span className="text-muted-foreground">Email</span>
            <span className="font-medium">{user.email}</span>
          </div>
          {user.name && (
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Name</span>
              <span className="font-medium">{user.name}</span>
            </div>
          )}
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Role</span>
            <Badge variant={user.role === "ADMIN" ? "default" : "secondary"}>{user.role.toLowerCase()}</Badge>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Email status</span>
            {user.emailVerifiedAt ? (
              <Badge variant="default">verified</Badge>
            ) : (
              <span className="flex items-center gap-2">
                <Badge variant="destructive">unverified</Badge>
                <a href="/verify-email" className="text-primary underline underline-offset-2">verify now</a>
              </span>
            )}
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted-foreground">Member since</span>
            <span className="font-medium">{user.createdAt.toLocaleDateString()}</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Synced progress</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm">
          {progressRecords.length === 0 && treeSyncs.length === 0 ? (
            <p className="text-muted-foreground">
              Nothing synced yet. Complete exercises, quizzes, or workspace thoughts while verified and they appear here.
            </p>
          ) : (
            <>
              {progressRecords.map((r) => (
                <div key={r.id} className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Course progress ({r.kind})</span>
                  <span>updated {r.updatedAt.toLocaleString()}</span>
                </div>
              ))}
              {treeSyncs.map((t) => (
                <div key={t.id} className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Reasoning tree: {t.lessonSlug}</span>
                  <span>synced {t.syncedAt.toLocaleString()}</span>
                </div>
              ))}
            </>
          )}
        </CardContent>
      </Card>

      <ProfileActions />
    </div>
  )
}
