import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import { Star, MapPin, Clock, ExternalLink, CheckCircle, ChevronLeft } from "lucide-react";
import Navbar from "../../components/Navbar";
import Avatar from "../../components/Avatar";

const MentorProfile = () => {
  const { id: mentorId } = useParams();
  const navigate          = useNavigate();
  const [mentor, setMentor]         = useState(null);
  const [loading, setLoading]       = useState(true);
  const [showModal, setShowModal]   = useState(false);
  const [message, setMessage]       = useState("");
  const [requestStatus, setRequestStatus] = useState(null); // null | 'pending' | 'accepted' | 'rejected'
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]           = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/mentor-update/me/${mentorId}`)
      .then((res) => { setMentor(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [mentorId]);

  // Check if student already sent a request
  useEffect(() => {
    if (!token) return;
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/mentorship/my-request/${mentorId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => { if (res.data) setRequestStatus(res.data.status); })
      .catch(() => {});
  }, [mentorId, token]);

  const handleConfirm = async () => {
    setSubmitting(true);
    setError("");
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/mentorship/request/${mentorId}`,
        { message },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRequestStatus("pending");
      setShowModal(false);
      setMessage("");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const buttonLabel = () => {
    if (!token) return "Log in to send request";
    if (requestStatus === "pending")  return "Request pending";
    if (requestStatus === "accepted") return "Request accepted";
    if (requestStatus === "rejected") return "Request rejected";
    return "Send request";
  };

  const buttonDisabled =
    !token ||
    !!requestStatus ||
    mentor?.availableSpots === 0;

  if (loading) return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <div className="flex justify-center items-center h-64">
        <p className="text-ink-2">Loading…</p>
      </div>
    </div>
  );

  if (!mentor) return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <div className="flex justify-center items-center h-64">
        <p className="text-danger">Failed to load profile.</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-[820px] mx-auto px-7 py-10"
      >
        {/* Back */}
        <button
          onClick={() => navigate("/mentorsbrowsing")}
          className="flex items-center gap-1.5 bg-transparent text-ink font-semibold px-3 py-2 rounded-lg hover:bg-s2 transition-colors mb-6 -ml-3"
        >
          <ChevronLeft size={18} />
          All mentors
        </button>

        {/* Profile card */}
        <div className="bg-surface border border-line rounded-xl overflow-hidden mb-5">
          <div className="h-24 bg-accent-soft border-b border-accent-line" />
          <div className="px-7 pb-7">
            <div className="flex items-end gap-5 -mt-12 mb-5">
              <Avatar
                src={mentor.profileImage ? `${import.meta.env.VITE_API_URL}${mentor.profileImage}` : null}
                name={mentor.name}
                className="w-24 h-24 rounded-full border-[3px] border-surface shadow shrink-0 text-[22px]"
              />
              {mentor.rating >= 4 && (
                <span className="mb-2 inline-flex items-center text-[12.5px] font-semibold text-accent bg-accent-soft px-2.5 py-1 rounded-full">
                  Top mentor
                </span>
              )}
            </div>

            <h1 className="font-display font-semibold text-[30px] text-ink leading-tight">
              {mentor.name}
            </h1>
            <p className="text-ink-2 mt-0.5">
              {mentor.position}{mentor.company ? ` @ ${mentor.company}` : ""}
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-3 text-[13.5px]">
              <span className="flex items-center gap-1.5 text-ink-2">
                <Star size={13} className="text-star fill-star" />
                <strong className="text-ink">{mentor.rating}</strong>
                <span className="text-ink-3">({mentor.reviews ?? mentor.reviewCount ?? 0} reviews)</span>
              </span>
              {mentor.location && (
                <span className="flex items-center gap-1.5 text-ink-2">
                  <MapPin size={13} className="text-ink-3" />
                  {mentor.location}
                </span>
              )}
              <span className="flex items-center gap-1.5 text-ink-2">
                <Clock size={13} className="text-ink-3" />
                Responds in {mentor.responseTime}
              </span>
              {mentor.contact?.website && (
                <a href={mentor.contact.website} target="_blank" rel="noreferrer"
                  className="flex items-center gap-1 text-accent hover:underline">
                  <ExternalLink size={13} />
                  Website
                </a>
              )}
            </div>
          </div>
        </div>

        {/* About */}
        {mentor.about && (
          <div className="bg-surface border border-line rounded-xl p-6 mb-5">
            <h2 className="font-display font-semibold text-[19px] text-ink mb-3">About</h2>
            <p className="text-ink-2 text-[14.5px] leading-relaxed">{mentor.about}</p>
          </div>
        )}

        {/* Skills */}
        {mentor.skills?.length > 0 && (
          <div className="bg-surface border border-line rounded-xl p-6 mb-5">
            <h2 className="font-display font-semibold text-[19px] text-ink mb-3">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {mentor.skills.map((skill, i) => (
                <span key={i}
                  className="inline-flex items-center text-[12.5px] font-medium text-ink-2 bg-surface border border-line px-2.5 py-1 rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Mentorship plan */}
        <div className="bg-surface border border-line rounded-xl p-6 mb-5">
          <h2 className="font-display font-semibold text-[19px] text-ink mb-3">Mentorship plan</h2>
          {mentor.mentorshipPlan?.description && (
            <p className="text-ink-2 text-[14.5px] leading-relaxed mb-4">
              {mentor.mentorshipPlan.description}
            </p>
          )}
          {mentor.mentorshipPlan?.benefits?.length > 0 && (
            <ul className="space-y-2 mb-5">
              {mentor.mentorshipPlan.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-2 text-[14px] text-ink-2">
                  <CheckCircle size={15} className="text-success mt-0.5 shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center justify-between">
            <p className="text-ink-3 text-[13px]">
              {mentor.availableSpots > 0
                ? `${mentor.availableSpots} spot${mentor.availableSpots !== 1 ? "s" : ""} remaining`
                : "Fully booked"}
            </p>
            <button
              disabled={buttonDisabled}
              onClick={() => { if (!buttonDisabled) setShowModal(true); }}
              className="bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {buttonLabel()}
            </button>
          </div>
        </div>

        {/* Free chat notice */}
        <div className="bg-success-soft border-l-4 border-success text-success text-[13.5px] font-medium px-5 py-3 rounded-r-lg">
          Free chat once the mentor accepts your connection request.
        </div>
      </motion.div>

      {/* Confirmation modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-ink/40 flex justify-center items-center p-4 z-50"
          onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-surface border border-line rounded-xl shadow-lg p-7 w-full max-w-md"
          >
            <h2 className="font-display font-semibold text-[22px] text-ink mb-2">
              Send request
            </h2>
            <p className="text-ink-2 text-[14.5px] mb-4">
              Sending to <span className="font-semibold text-ink">{mentor.name}</span>.
              Add an optional message.
            </p>

            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Introduce yourself or explain what you're looking for…"
              className="w-full bg-bg border border-line rounded-lg px-3.5 py-2.5 text-ink placeholder:text-ink-3 text-[14px] focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft resize-none mb-4"
            />

            {error && <p className="text-danger text-[13.5px] mb-4">{error}</p>}

            <div className="flex justify-end gap-3">
              <button
                onClick={() => { setShowModal(false); setError(""); }}
                className="bg-surface text-ink border border-line font-semibold px-4 py-2.5 rounded-lg hover:bg-s2 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                disabled={submitting}
                className="bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
              >
                {submitting ? "Sending…" : "Confirm"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default MentorProfile;
