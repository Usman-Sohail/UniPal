import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Pagination from '../../components/Pagination';

function TeacherList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [teacherStats, setTeacherStats] = useState([]);
  const [page, setPage]       = useState(1);
  const [perPage, setPerPage] = useState(10);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/api/teachers/getAllreviews`)
      .then((response) => {
        if (Array.isArray(response.data.teacherStats)) {
          setTeacherStats(response.data.teacherStats);
        }
      })
      .catch((error) => console.error('Error fetching teachers:', error));
  }, []);

  const filteredTeachers = teacherStats.filter((teacher) =>
    teacher.teacherName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pagedTeachers = perPage === "All"
    ? filteredTeachers
    : filteredTeachers.slice((page - 1) * perPage, page * perPage);

  const handleCardClick = (teacher) => {
    navigate('/teacher-details', { state: { teacherName: teacher.teacherName } });
  };

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-[1180px] mx-auto px-7 py-10">

        {/* Page header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent mb-2">
              Professor reviews
            </p>
            <h1 className="font-display font-semibold text-[36px] text-ink leading-tight">
              Find the right professor
            </h1>
            <p className="text-ink-2 mt-1">
              Honest ratings from students who've been in the classroom.
            </p>
          </div>
          <Link
            to="/add-review"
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
            placeholder="Search for a teacher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface border border-line rounded-lg pl-9 pr-3.5 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft"
          />
        </div>

        {/* Cards */}
        {filteredTeachers.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {pagedTeachers.map((teacher, index) => (
              <div
                key={index}
                onClick={() => handleCardClick(teacher)}
                className="bg-surface border border-line rounded-xl p-5 hover:border-accent-line hover:shadow transition-all cursor-pointer"
              >
                <h2 className="font-display font-semibold text-[21px] text-ink mb-1">
                  {teacher.teacherName}
                </h2>

                {/* Score row */}
                <div className="flex items-baseline justify-between mt-3">
                  <span className="font-display text-[30px] font-semibold text-ink leading-none">
                    {teacher.overallRating}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-ink-3 text-[13px]">/ 5 overall</span>
                    {teacher.recommendationPercentage >= 50 && (
                      <span className="inline-flex items-center text-[12.5px] font-semibold text-success bg-success-soft px-2.5 py-1 rounded-full">
                        {teacher.recommendationPercentage}% recommend
                      </span>
                    )}
                  </div>
                </div>

                {/* Rating bar */}
                <div className="mt-3 h-[7px] bg-line-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full"
                    style={{ width: `${(teacher.overallRating / 5) * 100}%` }}
                  />
                </div>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-ink-2 text-[13px]">
                    Rated by {teacher.totalReviews} student{teacher.totalReviews !== 1 ? 's' : ''}
                  </span>
                  <span className="text-accent font-semibold text-[13px]">View →</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-ink-2 text-[15px]">
              {searchQuery
                ? `No teachers found for "${searchQuery}"`
                : 'No reviews yet.'}
            </p>
          </div>
        )}

        <Pagination
          total={filteredTeachers.length}
          perPage={perPage}
          page={page}
          onPageChange={setPage}
          onPerPageChange={(v) => { setPerPage(v); setPage(1); }}
        />
      </div>
    </div>
  );
}

export default TeacherList;
