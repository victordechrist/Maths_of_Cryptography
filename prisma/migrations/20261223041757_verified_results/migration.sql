-- CreateTable
CREATE TABLE "VerifiedResult" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "lessonSlug" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "refId" TEXT NOT NULL,
    "correct" BOOLEAN NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VerifiedResult_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "VerifiedResult_userId_lessonSlug_idx" ON "VerifiedResult"("userId", "lessonSlug");

-- AddForeignKey
ALTER TABLE "VerifiedResult" ADD CONSTRAINT "VerifiedResult_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
