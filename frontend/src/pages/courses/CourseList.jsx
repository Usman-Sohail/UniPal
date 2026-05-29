import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Pagination from '../../components/Pagination';

function CourseList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [courses, setCourses] = useState([]);
  const [page, setPage]       = useState(1);
  const [perPage, setPerPage] = useState(10);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/api/courses/getAllCourseReviews`)
      .then((response) => {
        if (Array.isArray(response.data)) {
          setCourses(response.data);
        }
      })
      .catch((error) => console.error('Error fetching courses:', error));
  }, []);

  const filteredCourses = courses.filter((course) =>
    course.courseName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pagedCourses = perPage === "All"
    ? filteredCourses
    : filteredCourses.slice((page - 1) * perPage, page * perPage);

  const handleCardClick = (course) => {
    navigate('/course-details', { state: { courseName: course.courseName } });
  };

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-[1180px] mx-auto px-7 py-10">

        {/* Page header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent mb-2">
              Course reviews
            </p>
            <h1 className="font-display font-semibold text-[36px] text-ink leading-tight">
              Find the right course
            </h1>
            <p className="text-ink-2 mt-1">
              Student ratings on difficulty, materials, and real-world relevance.
            </p>
          </div>
          <Link
            to="/add-review-course"
            className="shrink-0 bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors"
          >
            Add Review
          </Link>
        </div>

        {/* Search */}
        <div className="relative max-w-[460px] mb-8">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-3" />
          <input
            type="text"
            placeholder="Search for a course..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface border border-line rounded-lg pl-9 pr-3.5 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft"
          />
        </div>

        {/* Cards */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {pagedCourses.map((course, index) => (
              <div
                key={index}
                onClick={() => handleCardClick(course)}
                className="bg-surface border border-line rounded-xl p-5 hover:border-accent-line hover:shadow transition-all cursor-pointer"
              >
                <h2 className="font-display font-semibold text-[20px] text-ink mb-3">
                  {course.courseName}
                </h2>

                {/* Rating row */}
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-display font-semibold text-[26px] text-ink leading-none">
                    {course.overallRating}
                  </span>
                  <span className="text-ink-3 text-[13px]">/ 5 overall</span>
                </div>

                {/* Rating bar */}
                <div className="h-[7px] bg-line-2 rounded-full overflow-hidden mb-4">
                  <div
                    className="h-full bg-accent rounded-full"
                    style={{ width: `${(parseFloat(course.overallRating) / 5) * 100}%` }}
                  />
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  {course.recommendedBy > 0 ? (
                    <span className="inline-flex items-center text-[12.5px] font-semibold text-success bg-success-soft px-2.5 py-1 rounded-full">
                      {course.recommendedBy} recommend
                    </span>
                  ) : (
                    <span />
                  )}
                  <span className="text-ink-3 text-[13px]">
                    {course.totalRatings} review{course.totalRatings !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-ink-2 text-[15px]">
              {searchQuery
                ? `No courses found for "${searchQuery}"`
                : 'No reviews yet.'}
            </p>
          </div>
        )}

        <Pagination
          total={filteredCourses.length}
          perPage={perPage}
          page={page}
          onPageChange={setPage}
          onPerPageChange={(v) => { setPerPage(v); setPage(1); }}
        />
      </div>
    </div>
  );
}

export default CourseList;
