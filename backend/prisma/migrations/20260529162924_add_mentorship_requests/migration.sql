CREATE TYPE "RequestStatus" AS ENUM ('pending', 'accepted', 'rejected');

CREATE TABLE "mentorship_requests" (
    "id" UUID NOT NULL,
    "studentId" UUID NOT NULL,
    "mentorId" UUID NOT NULL,
    "status" "RequestStatus" NOT NULL DEFAULT 'pending',
    "message" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "mentorship_requests_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "mentorship_requests_mentorId_idx" ON "mentorship_requests"("mentorId");
CREATE INDEX "mentorship_requests_studentId_idx" ON "mentorship_requests"("studentId");
CREATE UNIQUE INDEX "mentorship_requests_studentId_mentorId_key" ON "mentorship_requests"("studentId", "mentorId");

ALTER TABLE "mentorship_requests" ADD CONSTRAINT "mentorship_requests_studentId_fkey"
    FOREIGN KEY ("studentId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "mentorship_requests" ADD CONSTRAINT "mentorship_requests_mentorId_fkey"
    FOREIGN KEY ("mentorId") REFERENCES "mentors"("id") ON DELETE CASCADE ON UPDATE CASCADE;
