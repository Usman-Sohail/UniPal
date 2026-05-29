import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, CheckCircle } from "lucide-react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import SelectInput from "../../components/SelectInput";

const DIMENSION_LABELS = {
  markingStyle:          "Marking style",
  gradingAspect:         "Grading",
  teachingMethodology:   "Teaching methodology",
  studentEngagement:     "Student engagement",
  clarityOfExplanation:  "Clarity of explanation",
  timelinessOfFeedback:  "Timeliness of feedback",
  classroomEnvironment:  "Classroom environment",
};

const CATEGORY_WEIGHTS = {
  markingStyle:          0.15,
  gradingAspect:         0.15,
  teachingMethodology:   0.15,
  studentEngagement:     0.15,
  clarityOfExplanation:  0.20,
  timelinessOfFeedback:  0.10,
  classroomEnvironment:  0.10,
};

const TEACHERS = [
  "John Doe", "Jane Smith", "Mark Johnson",
  "Junaid Hassan", "Mam Anoosha", "Saif Ullah Tanvir",
];

const TAGS = [
  "Tough Grader", "Get Ready To Read", "Participation Matters", "Extra Credit",
  "Group Projects", "Amazing Lectures", "Clear Grading Criteria", "Gives Good Feedback",
  "Inspirational", "Lots Of Homework", "Hilarious", "Beware Of Pop Quizzes",
  "So Many Papers", "Caring", "Respected", "Lecture Heavy",
  "Test Heavy", "Graded By Few Things", "Accessible Outside Class", "Online Savvy",
];

const inputClass =
  "w-full bg-surface border border-line rounded-lg px-3.5 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft";


const RatingPicker = ({ value, onChange }) => (
  <div className="flex gap-1.5 mt-2">
    {[1, 2, 3, 4, 5].map((n) => (
      <button
        key={n}
        type="button"
        onClick={() => onChange(n)}
        className={`w-9 h-9 rounded-lg text-[13px] font-semibold transition-colors ${
          value >= n
            ? "bg-accent text-white"
            : "bg-s2 text-ink-3 hover:bg-accent-soft hover:text-accent"
        }`}
      >
        {n}
      </button>
    ))}
  </div>
);

const SectionCard = ({ title, children }) => (
  <div className="bg-surface border border-line rounded-xl p-6">
    <h2 className="font-display font-semibold text-[17px] text-ink mb-4">{title}</h2>
    {children}
  </div>
);

const Label = ({ children }) => (
  <label className="block text-[13px] font-medium text-ink-2 mb-1">{children}</label>
);

function TeacherReviewForm() {
  const navigate = useNavigate();
  const [teacherName, setTeacherName]     = useState("");
  const [ratings, setRatings]             = useState({
    markingStyle: 1, gradingAspect: 1, teachingMethodology: 1,
    studentEngagement: 1, clarityOfExplanation: 1,
    timelinessOfFeedback: 1, classroomEnvironment: 1,
  });
  const [overallRating, setOverallRating] = useState("1.00");
  const [generalRemarks, setGeneralRemarks] = useState("");
  const [selectedTags, setSelectedTags]   = useState([]);
  const [takeAgain, setTakeAgain]         = useState("");
  const [submitting, setSubmitting]       = useState(false);
  const [success, setSuccess]             = useState(false);
  const [error, setError]                 = useState("");

  useEffect(() => {
    const total = Object.keys(ratings).reduce(
      (sum, key) => sum + ratings[key] * CATEGORY_WEIGHTS[key], 0
    );
    setOverallRating(total.toFixed(2));
  }, [ratings]);

  const handleTagClick = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : prev.length < 3 ? [...prev, tag] : prev
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!teacherName) { setError("Please select a teacher."); return; }
    if (!takeAgain)   { setError("Please answer the take-again question."); return; }
    setError("");
    setSubmitting(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/teachers/submit-review`,
        { teacherName, ratings, overallRating, generalRemarks, selectedTags, takeAgain },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || "Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-[760px] mx-auto px-7 py-10">
        <button
          onClick={() => navigate("/teachers")}
          className="flex items-center gap-1.5 bg-transparent text-ink font-semibold px-3 py-2 rounded-lg hover:bg-s2 transition-colors mb-6 -ml-3"
        >
          <ChevronLeft size={18} />
          Back to teachers
        </button>

        <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent mb-2">Reviews</p>
        <h1 className="font-display font-semibold text-[30px] text-ink mb-6">Rate a professor</h1>

        {success && (
          <div className="flex items-center gap-2.5 bg-success-soft border border-success/30 text-success text-[13.5px] font-medium px-4 py-3 rounded-lg mb-6">
            <CheckCircle size={16} className="shrink-0" />
            Review submitted successfully!
          </div>
        )}
        {error && (
          <div className="bg-danger-soft border border-danger/30 text-danger text-[13.5px] font-medium px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Teacher selection */}
          <SectionCard title="Select teacher">
            <Label>Teacher name</Label>
            <SelectInput
              name="teacherName"
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
              placeholder="Select a teacher"
              options={TEACHERS.map((n) => ({ value: n, label: n }))}
            />
          </SectionCard>

          {/* Dimension ratings */}
          <SectionCard title="Dimension ratings">
            <p className="text-ink-3 text-[13px] mb-4">Score each dimension from 1 (poor) to 5 (excellent).</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {Object.keys(ratings).map((key) => (
                <div key={key}>
                  <Label>{DIMENSION_LABELS[key]}</Label>
                  <RatingPicker
                    value={ratings[key]}
                    onChange={(val) => setRatings((prev) => ({ ...prev, [key]: val }))}
                  />
                </div>
              ))}
            </div>

            {/* Overall score */}
            <div className="mt-6 bg-accent-soft border border-accent-line rounded-xl px-5 py-4 flex items-center gap-4">
              <div>
                <p className="text-[11px] font-medium text-accent uppercase tracking-wide mb-0.5">Calculated overall</p>
                <p className="font-display font-semibold text-[48px] text-accent leading-none">{overallRating}</p>
                <p className="text-[12.5px] text-ink-3 mt-1">out of 5.00</p>
              </div>
            </div>
          </SectionCard>

          {/* Take again */}
          <SectionCard title="Would you take this teacher again?">
            <div className="flex gap-3">
              {["yes", "no"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setTakeAgain(opt)}
                  className={`px-5 py-2.5 rounded-lg font-semibold text-[13.5px] border transition-colors capitalize ${
                    takeAgain === opt
                      ? "bg-accent text-white border-accent"
                      : "bg-surface text-ink-2 border-line hover:border-accent-line hover:text-ink"
                  }`}
                >
                  {opt === "yes" ? "Yes" : "No"}
                </button>
              ))}
            </div>
          </SectionCard>

          {/* Tags */}
          <SectionCard title="Tags">
            <p className="text-ink-3 text-[13px] mb-3">Select up to 3 tags that describe this professor.</p>
            <div className="flex flex-wrap gap-2">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTagClick(tag)}
                  className={`px-3 py-1.5 rounded-lg text-[12.5px] font-medium border transition-colors ${
                    selectedTags.includes(tag)
                      ? "bg-accent-soft text-accent border-accent-line"
                      : "bg-surface text-ink-2 border-line hover:border-accent-line hover:text-accent"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            {selectedTags.length === 3 && (
              <p className="text-success text-[12.5px] font-medium mt-3">3 tags selected.</p>
            )}
          </SectionCard>

          {/* General remarks */}
          <SectionCard title="General remarks">
            <textarea
              rows={4}
              value={generalRemarks}
              onChange={(e) => setGeneralRemarks(e.target.value)}
              placeholder="Describe the professor's teaching style, grading approach, and what students should expect."
              className={`${inputClass} resize-none`}
            />
          </SectionCard>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="bg-accent text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-accent-ink transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {submitting ? "Submitting…" : "Submit review"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TeacherReviewForm;
