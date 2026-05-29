/*
  Warnings:

  - The primary key for the `book_donations` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `course_reviews` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `mentors` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `teacher_reviews` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `users` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Changed the type of `id` on the `book_donations` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `donatedById` on the `book_donations` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `id` on the `course_reviews` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `userId` on the `course_reviews` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `id` on the `mentors` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `id` on the `teacher_reviews` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `userId` on the `teacher_reviews` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `id` on the `users` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "book_donations" DROP CONSTRAINT "book_donations_donatedById_fkey";

-- DropForeignKey
ALTER TABLE "course_reviews" DROP CONSTRAINT "course_reviews_userId_fkey";

-- DropForeignKey
ALTER TABLE "teacher_reviews" DROP CONSTRAINT "teacher_reviews_userId_fkey";

-- AlterTable
ALTER TABLE "book_donations" DROP CONSTRAINT "book_donations_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
DROP COLUMN "donatedById",
ADD COLUMN     "donatedById" UUID NOT NULL,
ADD CONSTRAINT "book_donations_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "course_reviews" DROP CONSTRAINT "course_reviews_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
DROP COLUMN "userId",
ADD COLUMN     "userId" UUID NOT NULL,
ADD CONSTRAINT "course_reviews_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "mentors" DROP CONSTRAINT "mentors_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
ADD CONSTRAINT "mentors_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "teacher_reviews" DROP CONSTRAINT "teacher_reviews_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
DROP COLUMN "userId",
ADD COLUMN     "userId" UUID NOT NULL,
ADD CONSTRAINT "teacher_reviews_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "users" DROP CONSTRAINT "users_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
ADD CONSTRAINT "users_pkey" PRIMARY KEY ("id");

-- CreateIndex
CREATE INDEX "book_donations_donatedById_idx" ON "book_donations"("donatedById");

-- CreateIndex
CREATE INDEX "course_reviews_userId_idx" ON "course_reviews"("userId");

-- CreateIndex
CREATE INDEX "teacher_reviews_userId_idx" ON "teacher_reviews"("userId");

-- AddForeignKey
ALTER TABLE "teacher_reviews" ADD CONSTRAINT "teacher_reviews_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "course_reviews" ADD CONSTRAINT "course_reviews_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "book_donations" ADD CONSTRAINT "book_donations_donatedById_fkey" FOREIGN KEY ("donatedById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
