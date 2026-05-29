import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { ChevronLeft } from 'lucide-react';
import Navbar from '../../components/Navbar';

const DIMENSION_LABELS = {
  markingStyle:         'Marking Style',
  gradingAspect:        'Grading Aspect',
  teachingMethodology:  'Teaching Methodology',
  studentEngagement:    'Student Engagement',
  clarityOfExplanation: 'Clarity of Explanation',
  timelinessOfFeedback: 'Timeliness of Feedback',
  classroomEnvironment: 'Classroom Environment',
};

function RatingBar({ label, value }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-ink-2 text-[14px] w-[188px] shrink-0">{label}</span>
      <div className="flex-1 h-[7px] bg-line-2 rounded-full overflow-hidden">
        <div
          className="h-full bg-accent rounded-full"
          style={{ width: `${(value / 5) * 100}%` }}
        />
      </div>
      <span className="text-ink font-semibold text-[14px] w-6 text-right shrink-0">
        {value}
      </span>
    </div>
  );
}

function TeacherDetails() {
  const { state } = useLocation();
  const teachername = state?.teacherName;

  const [teacher, setTeacher]   = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const navigate                = useNavigate();

  useEffect(() => {
    if (!teachername) {
      setError('Teacher name is missing.');
      setLoading(false);
      return;
    }

    axios
      .get(`${import.meta.env.VITE_API_URL}/api/teachers/getTeacherDetails/${teachername}`)
      .then((response) => {
        setTeacher({
          name:               response.data.name,
          overallRating:      response.data.overallRating ?? 'N/A',
          generalRemarks:     response.data.generalRemarks,
          tags:               response.data.tags || [],
          takeAgain:          response.data.takeAgain,
          ratingDistribution: response.data.ratingDistribution || {},
        });
      })
      .catch((err) => {
        console.error('Error fetching teacher details:', err.response?.data || err.message);
        setError('Failed to fetch teacher details. Please try again.');
      })
      .finally(() => setLoading(false));
  }, [teachername]);

  const handleRateClick = () => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/add-review');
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

      <div className="max-w-[780px] mx-auto px-7 py-10">

        {/* Back */}
        <button
          onClick={() => navigate('/teachers')}
          className="flex items-center gap-1.5 bg-transparent text-ink font-semibold px-3 py-2 rounded-lg hover:bg-s2 transition-colors mb-6 -ml-3"
        >
          <ChevronLeft size={18} />
          All professors
        </button>

        {/* Header card */}
        <div className="bg-surface border border-line rounded-xl p-7">
          <div className="flex items-start justify-between gap-4 mb-6">
            <h1 className="font-display font-semibold text-[32px] text-ink leading-tight">
              {teacher.name}
            </h1>
            <div className="text-right shrink-0">
              <div className="font-display font-semibold text-[52px] text-ink leading-none">
                {teacher.overallRating}
              </div>
              <div className="text-ink-3 text-[13px]">out of 5</div>
            </div>
          </div>

          {/* Take-again chip */}
          <div className="flex flex-wrap gap-2 mb-6">
            <span className={`inline-flex items-center text-[12.5px] font-semibold px-2.5 py-1 rounded-full ${
              teacher.takeAgain === 'yes'
                ? 'text-success bg-success-soft'
                : 'text-danger bg-danger-soft'
            }`}>
              {teacher.takeAgain === 'yes' ? 'Would take again' : 'Would not take again'}
            </span>
          </div>

          {/* Rating dimensions */}
          <h2 className="font-display text-[19px] font-semibold text-ink mb-4">
            Rating breakdown
          </h2>
          <div className="space-y-3 mb-6">
            {Object.entries(DIMENSION_LABELS).map(([key, label]) => (
              teacher.ratingDistribution[key] !== undefined && (
                <RatingBar
                  key={key}
                  label={label}
                  value={teacher.ratingDistribution[key]}
                />
              )
            ))}
          </div>

          {/* Tags */}
          {teacher.tags.length > 0 && (
            <>
              <h2 className="font-display text-[19px] font-semibold text-ink mb-3">
                Top tags
              </h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {teacher.tags.map((tag, i) => (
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

          {/* General remarks */}
          {teacher.generalRemarks && (
            <>
              <h2 className="font-display text-[19px] font-semibold text-ink mb-3">
                General remarks
              </h2>
              <p className="text-ink-2 text-[14.5px] leading-relaxed mb-6">
                {teacher.generalRemarks}
              </p>
            </>
          )}

          <button
            onClick={handleRateClick}
            className="bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors"
          >
            Rate this professor →
          </button>
        </div>
      </div>
    </div>
  );
}

export default TeacherDetails;
