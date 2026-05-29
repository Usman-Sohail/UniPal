const express = require('express');
const prisma = require('../lib/prisma');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// GET /getAllreviews , aggregate stats per teacher across all reviews
router.get('/getAllreviews', async (req, res) => {
  try {
    const [grouped, takeAgainCounts] = await Promise.all([
      prisma.teacherReview.groupBy({
        by: ['teacherName'],
        _count: { id: true },
        _avg: { overallRating: true },
      }),
      prisma.teacherReview.groupBy({
        by: ['teacherName'],
        where: { takeAgain: 'yes' },
        _count: { id: true },
      }),
    ]);

    const takeAgainMap = {};
    for (const row of takeAgainCounts) {
      takeAgainMap[row.teacherName] = row._count.id;
    }

    const teacherStats = grouped.map(row => {
      const totalReviews = row._count.id;
      const recommendCount = takeAgainMap[row.teacherName] || 0;
      return {
        teacherName: row.teacherName,
        totalReviews,
        recommendationPercentage: ((recommendCount / totalReviews) * 100).toFixed(2),
        overallRating: (row._avg.overallRating ?? 0).toFixed(2),
      };
    });

    res.status(200).json({ teacherStats });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// GET /getTeacherDetails/:teacherName , most recent review for a teacher
router.get('/getTeacherDetails/:teacherName', async (req, res) => {
  try {
    const { teacherName } = req.params;

    const review = await prisma.teacherReview.findFirst({
      where: { teacherName },
      orderBy: { createdAt: 'desc' },
    });

    if (!review) {
      return res.status(404).json({ error: 'Teacher not found' });
    }

    res.status(200).json({
      name: review.teacherName,
      overallRating: review.overallRating,
      ratingDistribution: {
        markingStyle: review.markingStyle,
        gradingAspect: review.gradingAspect,
        teachingMethodology: review.teachingMethodology,
        studentEngagement: review.studentEngagement,
        clarityOfExplanation: review.clarityOfExplanation,
        timelinessOfFeedback: review.timelinessOfFeedback,
        classroomEnvironment: review.classroomEnvironment,
      },
      tags: review.selectedTags,
      takeAgain: review.takeAgain,
      generalRemarks: review.generalRemarks,
    });
  } catch (error) {
    console.error('Error fetching teacher details:', error.message);
    res.status(500).json({ error: 'Failed to fetch teacher details' });
  }
});

// POST /submit-review , submit a teacher review (auth required)
router.post('/submit-review', authenticateToken, async (req, res) => {
  const { teacherName, ratings, overallRating, generalRemarks, selectedTags, takeAgain } = req.body;
  const { id: userId } = req.user;

  try {
    const review = await prisma.teacherReview.create({
      data: {
        userId,
        teacherName,
        markingStyle: ratings.markingStyle,
        gradingAspect: ratings.gradingAspect,
        teachingMethodology: ratings.teachingMethodology,
        studentEngagement: ratings.studentEngagement,
        clarityOfExplanation: ratings.clarityOfExplanation,
        timelinessOfFeedback: ratings.timelinessOfFeedback,
        classroomEnvironment: ratings.classroomEnvironment,
        overallRating,
        generalRemarks,
        selectedTags: selectedTags || [],
        takeAgain,
      },
    });

    res.status(200).json({ message: 'Review submitted successfully!', review });
  } catch (error) {
    console.error('Error submitting review:', error);
    res.status(500).json({ error: 'Failed to submit review.' });
  }
});

module.exports = router;
