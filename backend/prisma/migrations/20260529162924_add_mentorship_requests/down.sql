ALTER TABLE "mentorship_requests" DROP CONSTRAINT IF EXISTS "mentorship_requests_studentId_fkey";
ALTER TABLE "mentorship_requests" DROP CONSTRAINT IF EXISTS "mentorship_requests_mentorId_fkey";

DROP TABLE IF EXISTS "mentorship_requests";

DROP TYPE IF EXISTS "RequestStatus";
