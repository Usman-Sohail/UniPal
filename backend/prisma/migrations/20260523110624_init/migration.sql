-- CreateEnum
CREATE TYPE "TakeAgain" AS ENUM ('yes', 'no');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "avatar" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mentors" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "position" TEXT,
    "company" TEXT,
    "profileImage" TEXT NOT NULL DEFAULT 'default-profile.png',
    "location" TEXT,
    "rating" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "reviewCount" INTEGER NOT NULL DEFAULT 0,
    "skills" TEXT[],
    "about" TEXT,
    "mentorshipDescription" TEXT,
    "mentorshipBenefits" TEXT[],
    "contactWebsite" TEXT,
    "contactLinkedin" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "responseTime" TEXT NOT NULL DEFAULT '24 hours',
    "availableSpots" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "mentors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "teacher_reviews" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "teacherName" TEXT NOT NULL,
    "markingStyle" INTEGER NOT NULL,
    "gradingAspect" INTEGER NOT NULL,
    "teachingMethodology" INTEGER NOT NULL,
    "studentEngagement" INTEGER NOT NULL,
    "clarityOfExplanation" INTEGER NOT NULL,
    "timelinessOfFeedback" INTEGER NOT NULL,
    "classroomEnvironment" INTEGER NOT NULL,
    "overallRating" DOUBLE PRECISION NOT NULL,
    "generalRemarks" TEXT,
    "selectedTags" TEXT[],
    "takeAgain" "TakeAgain" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "teacher_reviews_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "course_reviews" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "courseName" TEXT NOT NULL,
    "courseCategory" TEXT NOT NULL,
    "difficultyRating" INTEGER NOT NULL,
    "lengthRating" INTEGER NOT NULL,
    "materialsRating" INTEGER NOT NULL,
    "overallRating" INTEGER NOT NULL,
    "practicalApplications" BOOLEAN NOT NULL,
    "realLifeRelevance" BOOLEAN NOT NULL,
    "recommendation" BOOLEAN NOT NULL,
    "generalReview" TEXT NOT NULL,
    "pros" TEXT[],
    "cons" TEXT[],
    "semesterOffered" TEXT NOT NULL,
    "creditHours" INTEGER NOT NULL,
    "prerequisites" TEXT[],
    "program" TEXT NOT NULL,
    "tags" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "course_reviews_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "book_donations" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "condition" TEXT NOT NULL,
    "availability" TEXT NOT NULL,
    "emailAddress" TEXT NOT NULL,
    "phoneNumber" TEXT NOT NULL,
    "preferredContactMethod" TEXT NOT NULL,
    "donatedById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "book_donations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "mentors_email_key" ON "mentors"("email");

-- CreateIndex
CREATE INDEX "mentors_isActive_idx" ON "mentors"("isActive");

-- CreateIndex
CREATE INDEX "teacher_reviews_teacherName_idx" ON "teacher_reviews"("teacherName");

-- CreateIndex
CREATE INDEX "teacher_reviews_userId_idx" ON "teacher_reviews"("userId");

-- CreateIndex
CREATE INDEX "course_reviews_courseName_idx" ON "course_reviews"("courseName");

-- CreateIndex
CREATE INDEX "course_reviews_userId_idx" ON "course_reviews"("userId");

-- CreateIndex
CREATE INDEX "book_donations_donatedById_idx" ON "book_donations"("donatedById");

-- CreateIndex
CREATE INDEX "book_donations_title_author_idx" ON "book_donations"("title", "author");

-- AddForeignKey
ALTER TABLE "teacher_reviews" ADD CONSTRAINT "teacher_reviews_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "course_reviews" ADD CONSTRAINT "course_reviews_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "book_donations" ADD CONSTRAINT "book_donations_donatedById_fkey" FOREIGN KEY ("donatedById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
