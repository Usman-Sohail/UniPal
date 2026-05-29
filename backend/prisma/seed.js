const bcrypt = require('bcrypt');
const prisma = require('../lib/prisma');

async function main() {
  const reviewCount = await prisma.teacherReview.count();
  if (reviewCount > 0) {
    console.log('Database already fully seeded , skipping.');
    return;
  }

  const hash = (pw) => bcrypt.hash(pw, 10);

  // ── Users , upsert so re-runs are safe ────────────────────────────────────
  const [ali, sara, usman] = await Promise.all([
    prisma.user.upsert({
      where: { email: 'ali@student.unipal.dev' },
      update: {},
      create: {
        name: 'Ali Raza',
        email: 'ali@student.unipal.dev',
        password: await hash('password123'),
      },
    }),
    prisma.user.upsert({
      where: { email: 'sara@student.unipal.dev' },
      update: {},
      create: {
        name: 'Sara Khan',
        email: 'sara@student.unipal.dev',
        password: await hash('password123'),
      },
    }),
    prisma.user.upsert({
      where: { email: 'usman@student.unipal.dev' },
      update: {},
      create: {
        name: 'Usman Tariq',
        email: 'usman@student.unipal.dev',
        password: await hash('password123'),
      },
    }),
  ]);

  console.log('Seeded users:', [ali.email, sara.email, usman.email]);

  // ── Mentors , upsert so re-runs are safe ──────────────────────────────────
  await Promise.all([
    prisma.mentor.upsert({
      where: { email: 'fatima@mentor.unipal.dev' },
      update: {},
      create: {
        name: 'Fatima Malik',
        email: 'fatima@mentor.unipal.dev',
        password: await hash('password123'),
        position: 'Senior Software Engineer',
        company: 'Systems Limited',
        location: 'Lahore, Pakistan',
        rating: 4.8,
        reviewCount: 24,
        skills: ['React', 'Node.js', 'PostgreSQL', 'System Design'],
        about:
          'SWE with 6 years in fintech and enterprise software. I help students break into the industry with practical interview prep and portfolio reviews.',
        mentorshipDescription:
          '4-week structured mentorship with weekly 1:1 sessions and code reviews.',
        mentorshipBenefits: [
          'Resume and LinkedIn review',
          'Mock technical interviews',
          'Project portfolio feedback',
          'Referrals to open roles',
        ],
        contactLinkedin: 'https://linkedin.com/in/fatima-malik-dev',
        isActive: true,
        responseTime: '12 hours',
        availableSpots: 2,
      },
    }),
    prisma.mentor.upsert({
      where: { email: 'bilal@mentor.unipal.dev' },
      update: {},
      create: {
        name: 'Bilal Ahmed',
        email: 'bilal@mentor.unipal.dev',
        password: await hash('password123'),
        position: 'ML Engineer',
        company: 'Arbisoft',
        location: 'Islamabad, Pakistan',
        rating: 4.5,
        reviewCount: 17,
        skills: ['Python', 'PyTorch', 'MLOps', 'Data Engineering'],
        about:
          'Building ML pipelines in production for 4 years. Focused on helping students transition from academic projects to real-world ML systems.',
        mentorshipDescription:
          'Guided learning path through ML fundamentals to deployment.',
        mentorshipBenefits: [
          'Project scoping and review',
          'ML system design walkthroughs',
          'Career path guidance',
        ],
        contactLinkedin: 'https://linkedin.com/in/bilal-ahmed-ml',
        contactWebsite: 'https://bilalahmed.dev',
        isActive: true,
        responseTime: '24 hours',
        availableSpots: 3,
      },
    }),
    prisma.mentor.upsert({
      where: { email: 'hina@mentor.unipal.dev' },
      update: {},
      create: {
        name: 'Hina Javed',
        email: 'hina@mentor.unipal.dev',
        password: await hash('password123'),
        position: 'Product Manager',
        company: 'Careem',
        location: 'Karachi, Pakistan',
        rating: 4.9,
        reviewCount: 31,
        skills: ['Product Strategy', 'Agile', 'User Research', 'SQL'],
        about:
          'PM at Careem for 5 years, previously at a Series B startup. I mentor students who want to move into product roles from engineering or business backgrounds.',
        mentorshipDescription:
          'Hands-on PM mentorship with real case studies and mock PM interviews.',
        mentorshipBenefits: [
          'PM interview preparation',
          'Case study walkthroughs',
          'Product roadmap exercises',
          'Network introductions',
        ],
        contactLinkedin: 'https://linkedin.com/in/hina-javed-pm',
        isActive: true,
        responseTime: '48 hours',
        availableSpots: 1,
      },
    }),
  ]);

  console.log('Seeded 3 mentors');

  // ── Teacher Reviews ────────────────────────────────────────────────────────
  const teacherReviews = await prisma.teacherReview.createMany({
    data: [
      // Dr. Ammar Waheed , 3 reviews
      {
        userId: ali.id,
        teacherName: 'Dr. Ammar Waheed',
        markingStyle: 4,
        gradingAspect: 4,
        teachingMethodology: 5,
        studentEngagement: 5,
        clarityOfExplanation: 5,
        timelinessOfFeedback: 3,
        classroomEnvironment: 4,
        overallRating: 4.3,
        generalRemarks:
          'One of the best lecturers in the CS department. Explains concepts from first principles instead of just reading slides.',
        selectedTags: ['Engaging', 'Clear Explanations', 'Tough Grader'],
        takeAgain: 'yes',
      },
      {
        userId: sara.id,
        teacherName: 'Dr. Ammar Waheed',
        markingStyle: 3,
        gradingAspect: 3,
        teachingMethodology: 5,
        studentEngagement: 4,
        clarityOfExplanation: 5,
        timelinessOfFeedback: 2,
        classroomEnvironment: 4,
        overallRating: 3.7,
        generalRemarks:
          'Great teacher but marking can be inconsistent. Mid-terms took 3 weeks to return.',
        selectedTags: ['Clear Explanations', 'Slow Feedback'],
        takeAgain: 'yes',
      },
      {
        userId: usman.id,
        teacherName: 'Dr. Ammar Waheed',
        markingStyle: 5,
        gradingAspect: 4,
        teachingMethodology: 5,
        studentEngagement: 5,
        clarityOfExplanation: 4,
        timelinessOfFeedback: 3,
        classroomEnvironment: 5,
        overallRating: 4.5,
        generalRemarks:
          'Sets a high bar but it is worth it. You actually learn how to think in this class.',
        selectedTags: ['Engaging', 'Challenging', 'Fair'],
        takeAgain: 'yes',
      },

      // Prof. Nadia Hussain , 2 reviews
      {
        userId: ali.id,
        teacherName: 'Prof. Nadia Hussain',
        markingStyle: 2,
        gradingAspect: 2,
        teachingMethodology: 3,
        studentEngagement: 2,
        clarityOfExplanation: 3,
        timelinessOfFeedback: 4,
        classroomEnvironment: 3,
        overallRating: 2.7,
        generalRemarks:
          'Mostly reads from slides. Assignments are fair but lectures add little over the textbook.',
        selectedTags: ['Slide Reader', 'Fast Feedback'],
        takeAgain: 'no',
      },
      {
        userId: usman.id,
        teacherName: 'Prof. Nadia Hussain',
        markingStyle: 3,
        gradingAspect: 3,
        teachingMethodology: 2,
        studentEngagement: 2,
        clarityOfExplanation: 2,
        timelinessOfFeedback: 5,
        classroomEnvironment: 3,
        overallRating: 2.8,
        generalRemarks:
          'Returns grades fast which is appreciated. Content delivery needs work.',
        selectedTags: ['Fast Feedback'],
        takeAgain: 'no',
      },

      // Dr. Zubair Khan , 2 reviews
      {
        userId: sara.id,
        teacherName: 'Dr. Zubair Khan',
        markingStyle: 5,
        gradingAspect: 5,
        teachingMethodology: 4,
        studentEngagement: 4,
        clarityOfExplanation: 4,
        timelinessOfFeedback: 4,
        classroomEnvironment: 5,
        overallRating: 4.5,
        generalRemarks:
          'Very fair marker, rubrics are detailed and he sticks to them. Research-oriented teaching style.',
        selectedTags: ['Fair', 'Tough Grader', 'Research-Focused'],
        takeAgain: 'yes',
      },
      {
        userId: usman.id,
        teacherName: 'Dr. Zubair Khan',
        markingStyle: 4,
        gradingAspect: 5,
        teachingMethodology: 4,
        studentEngagement: 3,
        clarityOfExplanation: 4,
        timelinessOfFeedback: 4,
        classroomEnvironment: 4,
        overallRating: 4.0,
        generalRemarks:
          'Solid course overall. Heavy on papers but you come out knowing the field.',
        selectedTags: ['Research-Focused', 'Challenging'],
        takeAgain: 'yes',
      },
    ],
  });

  console.log(`Seeded ${teacherReviews.count} teacher reviews`);

  // ── Course Reviews ─────────────────────────────────────────────────────────
  const courseReviews = await prisma.courseReview.createMany({
    data: [
      // Data Structures , 2 reviews
      {
        userId: ali.id,
        courseName: 'Data Structures',
        courseCategory: 'Computer Science',
        difficultyRating: 4,
        lengthRating: 3,
        materialsRating: 5,
        overallRating: 4,
        practicalApplications: true,
        realLifeRelevance: true,
        recommendation: true,
        generalReview:
          'Foundational course that every CS student needs. The assignments are well-designed , you actually implement the structures, not just study them.',
        pros: ['Excellent assignments', 'Strong theory foundation', 'Directly interview-relevant'],
        cons: ['Midterm weighting is too high', 'Labs need updated tooling'],
        semesterOffered: 'Fall',
        creditHours: 3,
        prerequisites: ['Programming Fundamentals'],
        program: 'BSCS',
        tags: ['Core', 'DSA', 'Algorithms'],
      },
      {
        userId: sara.id,
        courseName: 'Data Structures',
        courseCategory: 'Computer Science',
        difficultyRating: 5,
        lengthRating: 4,
        materialsRating: 4,
        overallRating: 4,
        practicalApplications: true,
        realLifeRelevance: true,
        recommendation: true,
        generalReview:
          'Challenging but rewarding. The tree and graph sections are dense. Start assignments early.',
        pros: ['Builds strong problem-solving habits', 'Relevant to every software job'],
        cons: ['Very fast paced', 'Assumes strong math background'],
        semesterOffered: 'Fall',
        creditHours: 3,
        prerequisites: ['Programming Fundamentals', 'Discrete Mathematics'],
        program: 'BSCS',
        tags: ['Core', 'DSA'],
      },

      // Database Systems , 2 reviews
      {
        userId: usman.id,
        courseName: 'Database Systems',
        courseCategory: 'Computer Science',
        difficultyRating: 3,
        lengthRating: 3,
        materialsRating: 4,
        overallRating: 4,
        practicalApplications: true,
        realLifeRelevance: true,
        recommendation: true,
        generalReview:
          'The SQL sections are practical and immediately usable. ER modeling section is theory-heavy but worth it.',
        pros: ['Hands-on SQL labs', 'Project-based assessment', 'Industry-relevant'],
        cons: ['Normalization lectures need more examples'],
        semesterOffered: 'Spring',
        creditHours: 3,
        prerequisites: ['Data Structures'],
        program: 'BSCS',
        tags: ['Core', 'SQL', 'Backend'],
      },
      {
        userId: ali.id,
        courseName: 'Database Systems',
        courseCategory: 'Computer Science',
        difficultyRating: 3,
        lengthRating: 2,
        materialsRating: 5,
        overallRating: 5,
        practicalApplications: true,
        realLifeRelevance: true,
        recommendation: true,
        generalReview:
          'Best structured course in the program. The final project (build a full schema + query workload) is excellent.',
        pros: ['Great final project', 'Clear grading rubric', 'Useful theory-to-practice balance'],
        cons: ['Slides could be updated , some examples use deprecated syntax'],
        semesterOffered: 'Spring',
        creditHours: 3,
        prerequisites: ['Data Structures'],
        program: 'BSCS',
        tags: ['Core', 'SQL'],
      },

      // Software Engineering , 1 review
      {
        userId: sara.id,
        courseName: 'Software Engineering',
        courseCategory: 'Computer Science',
        difficultyRating: 2,
        lengthRating: 4,
        materialsRating: 3,
        overallRating: 3,
        practicalApplications: true,
        realLifeRelevance: false,
        recommendation: false,
        generalReview:
          'More about writing documents than building software. The theory is outdated , Waterfall is not how anyone works. Agile section is surface level.',
        pros: ['Group project teaches coordination', 'Light workload'],
        cons: ['Outdated curriculum', 'Heavy on UML diagrams', 'Minimal coding'],
        semesterOffered: 'Spring',
        creditHours: 3,
        prerequisites: ['Object Oriented Programming'],
        program: 'BSCS',
        tags: ['Core', 'Project Management'],
      },
    ],
  });

  console.log(`Seeded ${courseReviews.count} course reviews`);

  // ── Book Donations ─────────────────────────────────────────────────────────
  const donations = await prisma.bookDonation.createMany({
    data: [
      {
        title: 'Introduction to Algorithms (CLRS)',
        author: 'Cormen, Leiserson, Rivest, Stein',
        condition: 'Good',
        availability: 'Available',
        emailAddress: ali.email,
        phoneNumber: '0300-1234567',
        preferredContactMethod: 'Email',
        donatedById: ali.id,
      },
      {
        title: 'Database System Concepts',
        author: 'Silberschatz, Korth, Sudarshan',
        condition: 'Fair',
        availability: 'Available',
        emailAddress: sara.email,
        phoneNumber: '0312-9876543',
        preferredContactMethod: 'Phone',
        donatedById: sara.id,
      },
      {
        title: 'Clean Code',
        author: 'Robert C. Martin',
        condition: 'Like New',
        availability: 'Available',
        emailAddress: usman.email,
        phoneNumber: '0321-5556789',
        preferredContactMethod: 'Email',
        donatedById: usman.id,
      },
      {
        title: 'Computer Networks',
        author: 'Andrew Tanenbaum',
        condition: 'Good',
        availability: 'Donated',
        emailAddress: ali.email,
        phoneNumber: '0300-1234567',
        preferredContactMethod: 'Email',
        donatedById: ali.id,
      },
      {
        title: 'Operating System Concepts',
        author: 'Silberschatz, Galvin, Gagne',
        condition: 'Fair',
        availability: 'Available',
        emailAddress: sara.email,
        phoneNumber: '0312-9876543',
        preferredContactMethod: 'Phone',
        donatedById: sara.id,
      },
    ],
  });

  console.log(`Seeded ${donations.count} book donations`);

  // ── Mentorship Requests ───────────────────────────────────────────────────
  const [fatima, bilal, hina] = await Promise.all([
    prisma.mentor.findUnique({ where: { email: 'fatima@mentor.unipal.dev' } }),
    prisma.mentor.findUnique({ where: { email: 'bilal@mentor.unipal.dev' } }),
    prisma.mentor.findUnique({ where: { email: 'hina@mentor.unipal.dev' } }),
  ]);

  const mentorshipRequests = await prisma.mentorshipRequest.createMany({
    skipDuplicates: true,
    data: [
      {
        studentId: ali.id,
        mentorId: fatima.id,
        status: 'accepted',
        message: "Hi Fatima, I'm preparing for SWE interviews and would love guidance on system design and DSA. I have a semester left and want to make the most of it.",
      },
      {
        studentId: sara.id,
        mentorId: bilal.id,
        status: 'pending',
        message: "Hey Bilal, I'm working on an ML project for my FYP and struggling with getting the model to generalize. Would really appreciate your input.",
      },
      {
        studentId: usman.id,
        mentorId: hina.id,
        status: 'pending',
        message: "I'm interested in transitioning to product management after graduation. Would love to understand what the day-to-day looks like and how to prepare.",
      },
      {
        studentId: usman.id,
        mentorId: fatima.id,
        status: 'rejected',
        message: 'Looking for guidance on full-stack development and how to land my first job.',
      },
    ],
  });

  console.log(`Seeded ${mentorshipRequests.count} mentorship requests`);
  console.log('\nSeed complete.');
  console.log('Login credentials (password: password123):');
  console.log('  Students:', [ali.email, sara.email, usman.email].join(', '));
  console.log('  Mentors:  fatima@mentor.unipal.dev, bilal@mentor.unipal.dev, hina@mentor.unipal.dev');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
