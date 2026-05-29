/* UniPal mock data , realistic FAST-NUCES content for the prototype. */

const TEACHERS = [
  { id: 1, name: "Dr. Ayesha Khan",   dept: "Computer Science",  rating: 4.6, reviews: 48, recommend: 86, takeAgain: 90,
    tags: ["Tough but fair", "Clear lectures", "Helpful"], remark: "Explains hard concepts patiently. Quizzes are frequent but fair." },
  { id: 2, name: "Dr. Bilal Ahmed",   dept: "Electrical Engineering", rating: 3.9, reviews: 31, recommend: 64, takeAgain: 58,
    tags: ["Heavy workload", "Knows his stuff"], remark: "Brilliant but moves fast. Keep up with the readings." },
  { id: 3, name: "Sir Usman Tariq",   dept: "Computer Science",  rating: 4.8, reviews: 72, recommend: 94, takeAgain: 96,
    tags: ["Inspiring", "Fair grader", "Engaging"], remark: "Best instructor I've had at FAST. Makes OOP genuinely fun." },
  { id: 4, name: "Dr. Sana Riaz",     dept: "Mathematics",       rating: 4.2, reviews: 40, recommend: 78, takeAgain: 75,
    tags: ["Caring", "Detailed feedback"], remark: "Office hours are gold. Exams are doable if you practice." },
  { id: 5, name: "Ms. Hira Saeed",    dept: "Computer Science",  rating: 4.4, reviews: 27, recommend: 81, takeAgain: 83,
    tags: ["Approachable", "Practical"], remark: "Lots of hands-on labs. You actually leave knowing how to build things." },
  { id: 6, name: "Dr. Kamran Malik",  dept: "Computer Science",  rating: 3.4, reviews: 19, recommend: 47, takeAgain: 41,
    tags: ["Strict marking", "Disorganised"], remark: "Content is good but grading is harsh and unpredictable." },
];

const COURSES = [
  { id: 1, name: "Data Structures & Algorithms", code: "CS201", program: "BS Computer Science", rating: 4.3, reviews: 64, recommend: 88,
    difficulty: 4.2, length: 3.6, materials: 4.5, credits: 4, tags: ["Core", "Heavy coding"] },
  { id: 2, name: "Operating Systems", code: "CS330", program: "BS Computer Science", rating: 3.8, reviews: 41, recommend: 71,
    difficulty: 4.6, length: 4.0, materials: 3.9, credits: 3, tags: ["Conceptual", "Tough exams"] },
  { id: 3, name: "Database Systems", code: "CS307", program: "BS Computer Science", rating: 4.5, reviews: 53, recommend: 91,
    difficulty: 3.2, length: 3.0, materials: 4.6, credits: 3, tags: ["Practical", "Project-based"] },
  { id: 4, name: "Computer Networks", code: "CS342", program: "BS Computer Science", rating: 3.6, reviews: 29, recommend: 62,
    difficulty: 4.1, length: 3.8, materials: 3.4, credits: 3, tags: ["Theory-heavy"] },
  { id: 5, name: "Object Oriented Programming", code: "CS217", program: "BS Computer Science", rating: 4.7, reviews: 80, recommend: 95,
    difficulty: 2.9, length: 2.8, materials: 4.8, credits: 4, tags: ["Beginner-friendly", "Fun"] },
  { id: 6, name: "Linear Algebra", code: "MT224", program: "BS Computer Science", rating: 4.0, reviews: 38, recommend: 74,
    difficulty: 3.7, length: 3.3, materials: 4.0, credits: 3, tags: ["Math-heavy"] },
];

const MENTORS = [
  { id: 1, name: "Zainab Qureshi", position: "Software Engineer", company: "Systems Ltd", rating: 4.9, reviews: 23, spots: 2, top: true,
    location: "Lahore", responds: "within a day", website: "zainab.dev",
    skills: ["Career Growth", "Interview Prep", "Frontend", "React"],
    about: "FAST '21 grad now building web apps at Systems. I mentor juniors on breaking into software and surviving the first job.",
    plan: "Two free 30-min calls a month, resume reviews, and a mock technical interview before your applications.",
    benefits: ["Resume + LinkedIn review", "1 mock technical interview", "Referral guidance"] },
  { id: 2, name: "Hassan Raza", position: "Product Manager", company: "Careem", rating: 4.7, reviews: 17, spots: 1, top: true,
    location: "Karachi", responds: "within 2 days", website: "hassanraza.pk",
    skills: ["Product Management", "Career Growth", "Startup"],
    about: "Switched from CS to product. I help students figure out non-coding tech paths and build a portfolio that stands out.",
    plan: "Monthly career-mapping call plus async feedback on your product case studies.",
    benefits: ["Career-path mapping", "Portfolio feedback", "Intro to PM community"] },
  { id: 3, name: "Maria Iqbal", position: "Data Scientist", company: "Afiniti", rating: 4.8, reviews: 14, spots: 3, top: false,
    location: "Lahore", responds: "within a day", website: "",
    skills: ["Data Science", "Python", "Career Growth"],
    about: "I work on ML systems and love helping students get past the 'where do I even start' phase with data.",
    plan: "Structured 8-week roadmap with weekly check-ins and a capstone project review.",
    benefits: ["8-week DS roadmap", "Weekly check-ins", "Capstone review"] },
  { id: 4, name: "Ahmed Sheikh", position: "Senior Developer", company: "10Pearls", rating: 4.5, reviews: 9, spots: 0, top: false,
    location: "Islamabad", responds: "within 3 days", website: "",
    skills: ["Backend", "System Design", "Leadership"],
    about: "Ten years in. I focus on system design and helping mid-level engineers grow into leads.",
    plan: "Deep-dive system design sessions, by request.",
    benefits: ["System design practice", "Code review", "Leadership advice"] },
];

const REVIEWS_FOR_MENTOR = [
  { name: "Faisal A.", when: "2 weeks ago", rating: 5, text: "Zainab's mock interview was the reason I cleared my first round. Direct, kind, actually useful feedback." },
  { name: "Noor S.", when: "1 month ago", rating: 5, text: "Helped me rewrite my whole resume. Got two interview calls the week after." },
];

const FILTER_SKILLS = ["Career Growth", "Interview Prep", "Product Management", "Data Science", "Frontend", "Backend", "Startup", "Leadership"];

Object.assign(window, { TEACHERS, COURSES, MENTORS, REVIEWS_FOR_MENTOR, FILTER_SKILLS });
