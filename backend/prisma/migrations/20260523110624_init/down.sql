ALTER TABLE "book_donations" DROP CONSTRAINT IF EXISTS "book_donations_donatedById_fkey";
ALTER TABLE "course_reviews" DROP CONSTRAINT IF EXISTS "course_reviews_userId_fkey";
ALTER TABLE "teacher_reviews" DROP CONSTRAINT IF EXISTS "teacher_reviews_userId_fkey";

DROP TABLE IF EXISTS "book_donations";
DROP TABLE IF EXISTS "course_reviews";
DROP TABLE IF EXISTS "teacher_reviews";
DROP TABLE IF EXISTS "mentors";
DROP TABLE IF EXISTS "users";

DROP TYPE IF EXISTS "TakeAgain";
