import { useState } from "react";
import { CheckCircle } from "lucide-react";
import SelectInput from "../../components/SelectInput";
import axios from "axios";

const inputClass =
  "w-full bg-surface border border-line rounded-lg px-3.5 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft";


const EMPTY_FORM = {
  title: "",
  author: "",
  condition: "",
  availability: "",
  EmailAddress: "",
  PhoneNumber: "",
  preferredContactMethod: "",
};

const BookDonationForm = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (success) setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/dashboard/DonateBook`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.status === 200) {
        setSuccess(true);
        setFormData(EMPTY_FORM);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="font-display font-semibold text-[26px] text-ink mb-1">Donate a book</h1>
      <p className="text-ink-3 text-[14px] mb-6">
        Share a book you no longer need with a fellow student.
      </p>

      {success && (
        <div className="flex items-center gap-2.5 bg-success-soft border border-success/30 text-success text-[13.5px] font-medium px-4 py-3 rounded-lg mb-6">
          <CheckCircle size={16} className="shrink-0" />
          Book donated successfully! It's now listed for other students to browse.
        </div>
      )}

      <div className="bg-surface border border-line rounded-xl p-7 max-w-[620px]">
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Title + Author */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Book title"
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">Author</label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                placeholder="Author name"
                required
                className={inputClass}
              />
            </div>
          </div>

          {/* Condition + Availability */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">Condition</label>
              <SelectInput
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                placeholder="Select condition"
                options={[
                  { value: "New",      label: "New" },
                  { value: "Like New", label: "Like New" },
                  { value: "Good",     label: "Good" },
                  { value: "Fair",     label: "Fair" },
                  { value: "Poor",     label: "Poor" },
                ]}
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">Availability</label>
              <SelectInput
                name="availability"
                value={formData.availability}
                onChange={handleChange}
                placeholder="Select availability"
                options={[
                  { value: "Available",     label: "Available" },
                  { value: "Not Available", label: "Not Available" },
                ]}
              />
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-line-2 pt-1">
            <p className="text-[12px] font-medium text-ink-3 uppercase tracking-wide mb-4">Contact details</p>
          </div>

          {/* Email + Phone */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">Email address</label>
              <input
                type="email"
                name="EmailAddress"
                value={formData.EmailAddress}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">Phone number</label>
              <input
                type="tel"
                name="PhoneNumber"
                value={formData.PhoneNumber}
                onChange={handleChange}
                placeholder="+92 300 0000000"
                required
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-ink-2 mb-1.5">Preferred contact method</label>
            <SelectInput
              name="preferredContactMethod"
              value={formData.preferredContactMethod}
              onChange={handleChange}
              placeholder="Select method"
              className="max-w-[240px]"
              options={[
                { value: "Email", label: "Email" },
                { value: "Phone", label: "Phone" },
              ]}
            />
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="bg-accent text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-accent-ink transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {submitting ? "Submitting…" : "Donate book"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookDonationForm;
