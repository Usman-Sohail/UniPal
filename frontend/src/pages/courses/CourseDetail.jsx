import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { ChevronLeft, Check, X } from 'lucide-react';
import Navbar from '../../components/Navbar';

function RatingMeter({ label, value }) {
  const num = parseFloat(value) || 0;
  return (
    <div className="bg-s2 border border-line-2 rounded-xl p-4">
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-ink-2 text-[13px] font-medium">{label}</span>
        <span className="font-display font-semibold text-[22px] text-ink leading-none">{num.toFixed(1)}</span>
      </div>
      <div className="h-[6px] bg-line rounded-full overflow-hidden">
        <div
          className="h-full bg-accent rounded-full"
          style={{ width: `${(num / 5) * 100}%` }}
        />
      </div>
    </div>
  );
}

function CourseDetails() {
  const { state }    = useLocation();
  const courseName   = state?.courseName;

  const [course, setCourse]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const navigate              = useNavigate();

  useEffect(() => {
    if (!courseName) {
      setError('Course name is missing.');
      setLoading(false);
      return;
    }

    axios
      .get(`${import.meta.env.VITE_API_URL}/api/courses/getCourse/${courseName}`)
      .then((response) => {
        const d = response.data;
        setCourse({
          ...d,
          pros: Array.isArray(d.pros) ? d.pros : [],
          cons: Array.isArray(d.cons) ? d.cons : [],
          tags: Array.isArray(d.tags) ? d.tags : [],
          prerequisites: Array.isArray(d.prerequisites) ? d.prerequisites : [],
        });
      })
      .catch((err) => {
        console.error('Error fetching course details:', err.response?.data || err.message);
        setError('Failed to fetch course details. Please try again.');
      })
      .finally(() => setLoading(false));
  }, [courseName]);

  const handleRateClick = () => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/add-review-course');
    } else {
      alert('You need to be logged in to add a review.');
      navigate('/login');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg">
        <Navbar />
        <div className="flex justify-center items-center h-64">
          <p className="text-ink-2">Loading…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-bg">
        <Navbar />
        <div className="flex justify-center items-center h-64">
          <p className="text-danger">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-[820px] mx-auto px-7 py-10">

        {/* Back */}
        <button
          onClick={() => navigate('/courses')}
          className="flex items-center gap-1.5 bg-transparent text-ink font-semibold px-3 py-2 rounded-lg hover:bg-s2 transition-colors mb-6 -ml-3"
        >
          <ChevronLeft size={18} />
          All courses
        </button>

        {/* Header card */}
        <div className="bg-surface border border-line rounded-xl p-7 mb-5">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent mb-1">
                {course.courseCategory}
              </p>
              <h1 className="font-display font-semibold text-[32px] text-ink leading-tight">
                {course.courseName}
              </h1>
            </div>
            <div className="text-right shrink-0">
              <div className="font-display font-semibold text-[52px] text-ink leading-none">
                {parseFloat(course.overallRating).toFixed(1)}
              </div>
              <div className="text-ink-3 text-[13px]">out of 5</div>
            </div>
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap gap-2 mt-4 mb-6">
            {course.creditHours && (
              <span className="inline-flex items-center text-[12.5px] font-medium text-ink-2 bg-surface border border-line px-2.5 py-1 rounded-full">
                {course.creditHours} credit hrs
              </span>
            )}
            {course.semesterOffered && (
              <span className="inline-flex items-center text-[12.5px] font-medium text-ink-2 bg-surface border border-line px-2.5 py-1 rounded-full">
                {course.semesterOffered}
              </span>
            )}
            {course.program && (
              <span className="inline-flex items-center text-[12.5px] font-medium text-ink-2 bg-surface border border-line px-2.5 py-1 rounded-full">
                {course.program}
              </span>
            )}
            {course.recommended && (
              <span className="inline-flex items-center text-[12.5px] font-semibold text-success bg-success-soft px-2.5 py-1 rounded-full">
                Recommended
              </span>
            )}
          </div>

          {/* 4 rating meters */}
          <h2 className="font-display text-[19px] font-semibold text-ink mb-3">
            Rating breakdown
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <RatingMeter label="Overall"    value={course.overallRating} />
            <RatingMeter label="Difficulty" value={course.difficultyRating} />
            <RatingMeter label="Materials"  value={course.materialAvailability} />
            <RatingMeter label="Workload"   value={course.lengthRating} />
          </div>

          {/* Boolean flags */}
          <div className="flex flex-wrap gap-2 mb-6">
            <span className={`inline-flex items-center gap-1.5 text-[12.5px] font-semibold px-2.5 py-1 rounded-full ${
              course.practicalApplications ? 'text-success bg-success-soft' : 'text-ink-3 bg-s2'
            }`}>
              {course.practicalApplications ? <Check size={13} /> : <X size={13} />}
              Practical applications
            </span>
            <span className={`inline-flex items-center gap-1.5 text-[12.5px] font-semibold px-2.5 py-1 rounded-full ${
              course.realLifeRelevance ? 'text-success bg-success-soft' : 'text-ink-3 bg-s2'
            }`}>
              {course.realLifeRelevance ? <Check size={13} /> : <X size={13} />}
              Real-life relevance
            </span>
          </div>

          {/* General review */}
          {course.generalReview && (
            <>
              <h2 className="font-display text-[19px] font-semibold text-ink mb-3">
                General review
              </h2>
              <p className="text-ink-2 text-[14.5px] leading-relaxed mb-6">
                {course.generalReview}
              </p>
            </>
          )}

          {/* Pros / Cons */}
          {(course.pros.length > 0 || course.cons.length > 0) && (
            <>
              <h2 className="font-display text-[19px] font-semibold text-ink mb-3">
                Pros &amp; cons
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <ul className="space-y-2">
                  {course.pros.map((pro, i) => (
                    <li key={i} className="flex items-start gap-2 text-[14px] text-ink-2">
                      <Check size={15} className="text-success mt-0.5 shrink-0" />
                      {pro}
                    </li>
                  ))}
                </ul>
                <ul className="space-y-2">
                  {course.cons.map((con, i) => (
                    <li key={i} className="flex items-start gap-2 text-[14px] text-ink-2">
                      <X size={15} className="text-danger mt-0.5 shrink-0" />
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {/* Tags */}
          {course.tags.length > 0 && (
            <>
              <h2 className="font-display text-[19px] font-semibold text-ink mb-3">
                Tags
              </h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {course.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center text-[12.5px] font-medium text-ink-2 bg-surface border border-line px-2.5 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </>
          )}

          <button
            onClick={handleRateClick}
            className="bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors"
          >
            Rate this course →
          </button>
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;
