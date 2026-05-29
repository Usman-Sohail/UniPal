import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, CheckCircle, Check } from "lucide-react";
import axios from "axios";
import Navbar from "../../components/Navbar";

const inputClass =
  "w-full bg-surface border border-line rounded-lg px-3.5 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft";

const PREDEFINED_TAGS = [
  "Easy to Follow", "Difficult", "Too Much Work",
  "Low Chances of High Grades", "High Chances of High Grades",
  "Grading is Strict", "Grading is Lenient", "Good for Self-Learners",
  "Requires Group Work", "Flexible Schedule", "High Expectations",
  "Interesting and Engaging", "Challenging Concepts",
  "Easy to Get by with Minimal Effort", "High Workload, Low Reward",
  "Requires Strong Prerequisites", "Great for Career Skills",
  "Too Theoretical", "Too Practical", "Requires Constant Practice",
];

const RATING_LABELS = {
  difficulty: "Difficulty",
  length:     "Course length",
  materials:  "Materials quality",
  overall:    "Overall impression",
};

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
  <label className="block text-[13px] font-medium text-ink-2 mb-1.5">{children}</label>
);

const EMPTY_FORM = {
  courseName: "", courseCategory: "", program: "", semesterOffered: "", creditHours: "",
  ratings: { difficulty: 1, length: 1, materials: 1, overall: 1 },
  practicalApplications: false, realLifeRelevance: false, recommendation: false,
  generalReview: "", pros: "", cons: "", prerequisites: "",
};

const SubmitCourseReview = () => {
  const navigate = useNavigate();
  const [formData, setFormData]       = useState(EMPTY_FORM);
  const [selectedTags, setSelectedTags] = useState([]);
  const [submitting, setSubmitting]   = useState(false);
  const [success, setSuccess]         = useState(false);
  const [error, setError]             = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith("ratings.")) {
      const field = name.split(".")[1];
      setFormData((prev) => ({ ...prev, ratings: { ...prev.ratings, [field]: Number(value) } }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    }
  };

  const handleToggle = (field) => {
    setFormData((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleRating = (field, val) => {
    setFormData((prev) => ({ ...prev, ratings: { ...prev.ratings, [field]: val } }));
  };

  const handleTagClick = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : prev.length < 3 ? [...prev, tag] : prev
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/courses/submit-review`,
        {
          ...formData,
          pros:          formData.pros.split(",").map((s) => s.trim()).filter(Boolean),
          cons:          formData.cons.split(",").map((s) => s.trim()).filter(Boolean),
          prerequisites: formData.prerequisites.split(",").map((s) => s.trim()).filter(Boolean),
          tags: selectedTags,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess(true);
      setFormData(EMPTY_FORM);
      setSelectedTags([]);
    } catch (err) {
      setError(err.response?.data?.message || "Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const BOOLEAN_FIELDS = [
    { field: "practicalApplications", label: "Practical applications" },
    { field: "realLifeRelevance",      label: "Real-life relevance" },
    { field: "recommendation",         label: "I recommend this course" },
  ];

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-[760px] mx-auto px-7 py-10">
        <button
          onClick={() => navigate("/courses")}
          className="flex items-center gap-1.5 bg-transparent text-ink font-semibold px-3 py-2 rounded-lg hover:bg-s2 transition-colors mb-6 -ml-3"
        >
          <ChevronLeft size={18} />
          Back to courses
        </button>

        <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent mb-2">Reviews</p>
        <h1 className="font-display font-semibold text-[30px] text-ink mb-6">Rate a course</h1>

        {success && (
          <div className="flex items-center gap-2.5 bg-success-soft border border-success/30 text-success text-[13.5px] font-medium px-4 py-3 rounded-lg mb-6">
            <CheckCircle size={16} className="shrink-0" />
            Course review submitted successfully!
          </div>
        )}
        {error && (
          <div className="bg-danger-soft border border-danger/30 text-danger text-[13.5px] font-medium px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Course info */}
          <SectionCard title="Course info">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <Label>Course name</Label>
                <input name="courseName" value={formData.courseName} onChange={handleChange} placeholder="e.g. Data Structures" required className={inputClass} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <Label>Course category</Label>
                <input name="courseCategory" value={formData.courseCategory} onChange={handleChange} placeholder="e.g. Computer Science" required className={inputClass} />
              </div>
              <div>
                <Label>Program</Label>
                <input name="program" value={formData.program} onChange={handleChange} placeholder="e.g. BSCS" required className={inputClass} />
              </div>
              <div>
                <Label>Semester offered</Label>
                <input name="semesterOffered" value={formData.semesterOffered} onChange={handleChange} placeholder="e.g. 3rd semester" required className={inputClass} />
              </div>
              <div>
                <Label>Credit hours</Label>
                <input type="number" name="creditHours" value={formData.creditHours} onChange={handleChange} placeholder="e.g. 3" required className={inputClass} />
              </div>
              <div>
                <Label>Prerequisites (comma-separated)</Label>
                <input name="prerequisites" value={formData.prerequisites} onChange={handleChange} placeholder="e.g. OOP, Calculus" className={inputClass} />
              </div>
            </div>
          </SectionCard>

          {/* Ratings */}
          <SectionCard title="Ratings">
            <p className="text-ink-3 text-[13px] mb-4">Score each dimension from 1 (poor) to 5 (excellent).</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {Object.keys(formData.ratings).map((key) => (
                <div key={key}>
                  <Label>{RATING_LABELS[key]}</Label>
                  <RatingPicker
                    value={formData.ratings[key]}
                    onChange={(val) => handleRating(key, val)}
                  />
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Boolean toggles */}
          <SectionCard title="Course qualities">
            <p className="text-ink-3 text-[13px] mb-3">Select all that apply.</p>
            <div className="flex flex-wrap gap-2">
              {BOOLEAN_FIELDS.map(({ field, label }) => (
                <button
                  key={field}
                  type="button"
                  onClick={() => handleToggle(field)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[13.5px] font-medium border transition-colors ${
                    formData[field]
                      ? "bg-accent-soft text-accent border-accent-line"
                      : "bg-surface text-ink-2 border-line hover:border-accent-line hover:text-ink"
                  }`}
                >
                  {formData[field] && <Check size={13} />}
                  {label}
                </button>
              ))}
            </div>
          </SectionCard>

          {/* Pros / Cons */}
          <SectionCard title="Pros and cons">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Pros (comma-separated)</Label>
                <input name="pros" value={formData.pros} onChange={handleChange} placeholder="e.g. Clear lectures, fair grading" className={inputClass} />
              </div>
              <div>
                <Label>Cons (comma-separated)</Label>
                <input name="cons" value={formData.cons} onChange={handleChange} placeholder="e.g. Heavy workload, vague rubric" className={inputClass} />
              </div>
            </div>
          </SectionCard>

          {/* Tags */}
          <SectionCard title="Tags">
            <p className="text-ink-3 text-[13px] mb-3">Select up to 3 tags that describe this course.</p>
            <div className="flex flex-wrap gap-2">
              {PREDEFINED_TAGS.map((tag) => (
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

          {/* General review */}
          <SectionCard title="General review">
            <textarea
              name="generalReview"
              value={formData.generalReview}
              onChange={handleChange}
              rows={4}
              required
              placeholder="What should students know before taking this course? Describe workload, teaching style, and overall experience."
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
};

export default SubmitCourseReview;
