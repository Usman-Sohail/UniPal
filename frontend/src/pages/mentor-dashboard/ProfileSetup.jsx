import { useState } from "react";
import { CheckCircle, Upload } from "lucide-react";
import axios from "axios";

const inputClass =
  "w-full bg-surface border border-line rounded-lg px-3.5 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft";

const ProfileSetup = () => {
  const [mentor, setMentor] = useState({
    name: "",
    position: "",
    company: "",
    location: "",
    profileImage: null,
    about: "",
    skills: [""],
    mentorshipPlan: { description: "", benefits: [""] },
    contact: { website: "", linkedin: "" },
    availableSpots: "",
    responseTime: "",
    isActive: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setMentor((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : type === "number" ? parseInt(value) : value }));
  };

  const handleNestedChange = (e, field, parent) => {
    setMentor((prev) => ({ ...prev, [parent]: { ...prev[parent], [field]: e.target.value } }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setMentor((prev) => ({ ...prev, profileImage: file }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess(false);
    try {
      const token = localStorage.getItem("mentorToken");
      const formData = new FormData();
      formData.append("name", mentor.name);
      formData.append("position", mentor.position);
      formData.append("company", mentor.company);
      formData.append("location", mentor.location);
      formData.append("about", mentor.about);
      formData.append("skills", mentor.skills.join(", "));
      formData.append("mentorshipPlanDescription", mentor.mentorshipPlan.description);
      formData.append("mentorshipPlanBenefits", mentor.mentorshipPlan.benefits.join(", "));
      formData.append("contactWebsite", mentor.contact.website);
      formData.append("contactLinkedin", mentor.contact.linkedin);
      formData.append("availableSpots", mentor.availableSpots);
      formData.append("responseTime", mentor.responseTime);
      formData.append("isActive", mentor.isActive);
      if (mentor.profileImage) formData.append("profileImage", mentor.profileImage);

      await axios.post(`${import.meta.env.VITE_API_URL}/api/mentor-update/profile`, formData, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
      });
      setSuccess(true);
    } catch (error) {
      console.error("Error submitting profile:", error.response?.data || error);
    } finally {
      setSubmitting(false);
    }
  };

  const SectionCard = ({ title, children }) => (
    <div className="bg-surface border border-line rounded-xl p-6">
      <h2 className="font-display font-semibold text-[17px] text-ink mb-4">{title}</h2>
      {children}
    </div>
  );

  const Label = ({ children }) => (
    <label className="block text-[13px] font-medium text-ink-2 mb-1.5">{children}</label>
  );

  return (
    <div>
      <h1 className="font-display font-semibold text-[26px] text-ink mb-6">Profile setup</h1>

      {success && (
        <div className="flex items-center gap-2.5 bg-success-soft border border-success/30 text-success text-[13.5px] font-medium px-4 py-3 rounded-lg mb-6">
          <CheckCircle size={16} className="shrink-0" />
          Profile updated successfully!
        </div>
      )}

      {/* Avatar preview */}
      {mentor.profileImage && (
        <div className="flex items-center gap-4 mb-6 bg-surface border border-line rounded-xl p-4">
          <img
            src={URL.createObjectURL(mentor.profileImage)}
            alt="Profile preview"
            className="w-16 h-16 rounded-full object-cover border-2 border-accent-line"
          />
          <div>
            <p className="text-[13.5px] font-semibold text-ink">{mentor.name || "Your name"}</p>
            <p className="text-[12.5px] text-ink-3">Profile photo preview</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Personal info */}
        <SectionCard title="Personal info">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <Label>Full name</Label>
              <input name="name" value={mentor.name} onChange={handleChange} placeholder="Your name" className={inputClass} />
            </div>
            <div>
              <Label>Position</Label>
              <input name="position" value={mentor.position} onChange={handleChange} placeholder="e.g. Senior Engineer" className={inputClass} />
            </div>
            <div>
              <Label>Company</Label>
              <input name="company" value={mentor.company} onChange={handleChange} placeholder="Where you work" className={inputClass} />
            </div>
            <div>
              <Label>Location</Label>
              <input name="location" value={mentor.location} onChange={handleChange} placeholder="City, Country" className={inputClass} />
            </div>
          </div>
          <div className="mb-4">
            <Label>Profile photo</Label>
            <label className="flex items-center gap-3 cursor-pointer">
              <span className="inline-flex items-center gap-2 bg-surface border border-line text-ink-2 font-medium text-[13.5px] px-3.5 py-2.5 rounded-lg hover:bg-s2 hover:border-accent-line transition-colors">
                <Upload size={14} />
                Choose photo
              </span>
              <span className="text-ink-3 text-[13px] truncate max-w-[200px]">
                {mentor.profileImage ? mentor.profileImage.name : "No file chosen"}
              </span>
              <input type="file" accept="image/*" onChange={handleImageChange} className="sr-only" />
            </label>
          </div>
          <div>
            <Label>About</Label>
            <textarea
              name="about"
              value={mentor.about}
              onChange={handleChange}
              placeholder="Tell students about your background and what you offer…"
              rows={4}
              className={`${inputClass} resize-none`}
            />
          </div>
        </SectionCard>

        {/* Skills */}
        <SectionCard title="Skills">
          <Label>Skills (comma-separated)</Label>
          <input
            name="skills"
            value={mentor.skills.join(", ")}
            onChange={(e) => setMentor((prev) => ({ ...prev, skills: e.target.value.split(",").map((s) => s.trim()) }))}
            placeholder="e.g. JavaScript, React, System Design"
            className={inputClass}
          />
        </SectionCard>

        {/* Mentorship plan */}
        <SectionCard title="Mentorship plan">
          <div className="space-y-4">
            <div>
              <Label>Plan description</Label>
              <textarea
                name="description"
                value={mentor.mentorshipPlan.description}
                onChange={(e) => handleNestedChange(e, "description", "mentorshipPlan")}
                placeholder="Describe your mentorship approach…"
                rows={3}
                className={`${inputClass} resize-none`}
              />
            </div>
            <div>
              <Label>Benefits (comma-separated)</Label>
              <input
                name="benefits"
                value={mentor.mentorshipPlan.benefits.join(", ")}
                onChange={(e) =>
                  setMentor((prev) => ({
                    ...prev,
                    mentorshipPlan: { ...prev.mentorshipPlan, benefits: e.target.value.split(",").map((b) => b.trim()) },
                  }))
                }
                placeholder="e.g. Weekly calls, Resume review, Mock interviews"
                className={inputClass}
              />
            </div>
          </div>
        </SectionCard>

        {/* Contact info */}
        <SectionCard title="Contact info">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Website</Label>
              <input
                name="website"
                value={mentor.contact.website}
                onChange={(e) => handleNestedChange(e, "website", "contact")}
                placeholder="https://yoursite.com"
                className={inputClass}
              />
            </div>
            <div>
              <Label>LinkedIn</Label>
              <input
                name="linkedin"
                value={mentor.contact.linkedin}
                onChange={(e) => handleNestedChange(e, "linkedin", "contact")}
                placeholder="https://linkedin.com/in/you"
                className={inputClass}
              />
            </div>
          </div>
        </SectionCard>

        {/* Availability */}
        <SectionCard title="Availability">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <Label>Response time</Label>
              <input
                name="responseTime"
                value={mentor.responseTime}
                onChange={handleChange}
                placeholder="e.g. 24 hours"
                className={inputClass}
              />
            </div>
            <div>
              <Label>Available spots</Label>
              <input
                type="number"
                name="availableSpots"
                value={mentor.availableSpots}
                onChange={handleChange}
                placeholder="e.g. 3"
                min={0}
                className={inputClass}
              />
            </div>
          </div>
          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              name="isActive"
              checked={mentor.isActive}
              onChange={handleChange}
              className="w-4 h-4 accent-[#3C5A86] cursor-pointer"
            />
            <span className="text-[13.5px] font-medium text-ink">Make profile active and visible to students</span>
          </label>
        </SectionCard>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="bg-accent text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-accent-ink transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
          >
            {submitting ? "Saving…" : "Save profile"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileSetup;
