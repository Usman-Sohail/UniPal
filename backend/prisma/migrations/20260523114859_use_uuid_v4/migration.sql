ALTER TABLE "book_donations" DROP CONSTRAINT "book_donations_donatedById_fkey";
ALTER TABLE "course_reviews" DROP CONSTRAINT "course_reviews_userId_fkey";
ALTER TABLE "teacher_reviews" DROP CONSTRAINT "teacher_reviews_userId_fkey";

ALTER TABLE "book_donations"
    DROP CONSTRAINT "book_donations_pkey",
    DROP COLUMN "id",
    ADD COLUMN "id" UUID NOT NULL,
    DROP COLUMN "donatedById",
    ADD COLUMN "donatedById" UUID NOT NULL,
    ADD CONSTRAINT "book_donations_pkey" PRIMARY KEY ("id");

ALTER TABLE "course_reviews"
    DROP CONSTRAINT "course_reviews_pkey",
    DROP COLUMN "id",
    ADD COLUMN "id" UUID NOT NULL,
    DROP COLUMN "userId",
    ADD COLUMN "userId" UUID NOT NULL,
    ADD CONSTRAINT "course_reviews_pkey" PRIMARY KEY ("id");

ALTER TABLE "mentors"
    DROP CONSTRAINT "mentors_pkey",
    DROP COLUMN "id",
    ADD COLUMN "id" UUID NOT NULL,
    ADD CONSTRAINT "mentors_pkey" PRIMARY KEY ("id");

ALTER TABLE "teacher_reviews"
    DROP CONSTRAINT "teacher_reviews_pkey",
    DROP COLUMN "id",
    ADD COLUMN "id" UUID NOT NULL,
    DROP COLUMN "userId",
    ADD COLUMN "userId" UUID NOT NULL,
    ADD CONSTRAINT "teacher_reviews_pkey" PRIMARY KEY ("id");

ALTER TABLE "users"
    DROP CONSTRAINT "users_pkey",
    DROP COLUMN "id",
    ADD COLUMN "id" UUID NOT NULL,
    ADD CONSTRAINT "users_pkey" PRIMARY KEY ("id");

CREATE INDEX "book_donations_donatedById_idx" ON "book_donations"("donatedById");
CREATE INDEX "course_reviews_userId_idx" ON "course_reviews"("userId");
CREATE INDEX "teacher_reviews_userId_idx" ON "teacher_reviews"("userId");

ALTER TABLE "teacher_reviews" ADD CONSTRAINT "teacher_reviews_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "course_reviews" ADD CONSTRAINT "course_reviews_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "book_donations" ADD CONSTRAINT "book_donations_donatedById_fkey"
    FOREIGN KEY ("donatedById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
