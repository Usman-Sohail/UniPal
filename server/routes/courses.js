const express = require('express');
const prisma = require('../lib/prisma');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// GET /getAllCourseReviews — aggregate stats per course
router.get('/getAllCourseReviews', async (req, res) => {
  try {
    const [grouped, recommendedCounts] = await Promise.all([
      prisma.courseReview.groupBy({
        by: ['courseName'],
        _count: { id: true },
        _avg: { overallRating: true },
      }),
      prisma.courseReview.groupBy({
        by: ['courseName'],
        where: { recommendation: true },
        _count: { id: true },
      }),
    ]);

    const recMap = {};
    for (const row of recommendedCounts) {
      recMap[row.courseName] = row._count.id;
    }

    const courses = grouped.map(row => ({
      courseName: row.courseName,
      overallRating: (row._avg.overallRating ?? 0).toFixed(2),
      recommendedBy: recMap[row.courseName] || 0,
      totalRatings: row._count.id,
    }));

    res.status(200).json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching course reviews', error: err.message });
  }
});

// POST /submit-review — submit a course review (auth required)
router.post('/submit-review', authenticateToken, async (req, res) => {
  try {
    const { id: userId } = req.user;
    const {
      courseName, courseCategory, ratings,
      practicalApplications, realLifeRelevance, recommendation,
      generalReview, pros, cons, semesterOffered, creditHours,
      prerequisites, program, tags,
    } = req.body;

    const review = await prisma.courseReview.create({
      data: {
        userId,
        courseName,
        courseCategory,
        difficultyRating: ratings.difficulty,
        lengthRating: ratings.length,
        materialsRating: ratings.materials,
        overallRating: ratings.overall,
        practicalApplications,
        realLifeRelevance,
        recommendation,
        generalReview,
        pros: pros || [],
        cons: cons || [],
        semesterOffered,
        creditHours,
        prerequisites: prerequisites || [],
        program,
        tags: tags || [],
      },
    });

    res.status(201).json(review);
  } catch (err) {
    res.status(400).json({ message: 'Error saving course review', error: err.message });
  }
});

// GET /getCourse/:coursename — detail for a single course (case-insensitive)
router.get('/getCourse/:coursename', async (req, res) => {
  try {
    const courseName = req.params.coursename.trim();

    const course = await prisma.courseReview.findFirst({
      where: { courseName: { equals: courseName, mode: 'insensitive' } },
    });

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.status(200).json({
      courseName: course.courseName,
      courseCategory: course.courseCategory,
      overallRating: course.overallRating.toFixed(2),
      difficultyRating: course.difficultyRating.toFixed(2),
      materialAvailability: course.materialsRating.toFixed(2),
      lengthRating: course.lengthRating.toFixed(2),
      recommended: course.recommendation,
      generalReview: course.generalReview,
      practicalApplications: course.practicalApplications,
      realLifeRelevance: course.realLifeRelevance,
      pros: course.pros,
      cons: course.cons,
      semesterOffered: course.semesterOffered,
      creditHours: course.creditHours,
      prerequisites: course.prerequisites,
      program: course.program,
      tags: course.tags,
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching course details', error: err.message });
  }
});

module.exports = router;
