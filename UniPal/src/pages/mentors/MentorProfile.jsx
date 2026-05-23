import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaStar } from "react-icons/fa";
import { MdCall, MdChat, MdAccessTime, MdSupport } from "react-icons/md";
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";

const MentorProfile = () => {
  const { id: mentorId } = useParams();
  const [mentor, setMentor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    const fetchMentorData = async () => {
      try {
        const token = localStorage.getItem("mentorToken");
        const res = await axios.get(`http://localhost:5000/api/mentor-update/me/${mentorId}`);
        setMentor(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch mentor profile:", error);
        setLoading(false);
      }
    };

    fetchMentorData();
  }, [mentorId]);

  if (loading) {
    return <div className="text-white text-center mt-10">Loading profile...</div>;
  }

  if (!mentor) {
    return <div className="text-red-500 text-center mt-10">Failed to load profile</div>;
  }

  return (
    <div className="min-h-screen bg-[#0d2b56] flex justify-center items-center p-6 relative">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white p-10 rounded-xl shadow-xl w-full max-w-4xl relative overflow-hidden overflow-auto"
      >
        <motion.div
          className="h-48 bg-[#0d2b56] rounded-xl flex justify-center items-center text-white text-2xl font-bold"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          Mentor Profile
        </motion.div>

        <div className="relative flex flex-col items-center -mt-16">
          <motion.img
            src={`http://localhost:5000${mentor.profileImage}`}
            alt="Profile"
            className="w-28 h-28 rounded-full border-4 border-white shadow-lg"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          />
          <motion.button
            className="mt-3 px-4 py-2 bg-green-200 text-green-700 rounded-full text-sm font-semibold"
            whileHover={{ scale: 1.1 }}
          >
            ⭐ Top Mentor
          </motion.button>
          <h2 className="text-2xl font-bold mt-3">{mentor.name}</h2>
          <p className="text-gray-600">{mentor.position} @ {mentor.company}</p>
          {mentor.contact?.website && (
            <p className="text-blue-500 text-sm">
              <a href={mentor.contact.website} className="underline" target="_blank" rel="noreferrer">Website</a>
            </p>
          )}
          <p className="text-gray-500 text-sm">{mentor.location}</p>
          <p className="flex items-center text-green-600 font-semibold mt-1">
            <FaStar className="text-yellow-500 mr-1" /> {mentor.rating} ({mentor.reviews} reviews)
          </p>
          <p className="text-gray-500 text-sm">Active today • Responds in {mentor.responseTime}</p>
        </div>

        {/* About */}
        <div className="py-6 border-b">
          <h3 className="text-lg font-semibold">About Me</h3>
          <p className="text-gray-600 mt-3 text-sm">{mentor.about || "No description provided."}</p>
        </div>

        {/* Skills */}
        <div className="py-6 border-b">
          <h3 className="text-lg font-semibold">Skills</h3>
          <div className="flex flex-wrap gap-3 mt-3">
            {mentor.skills?.slice(0, 5).map((skill, index) => (
              <motion.span
                key={index}
                className="bg-gray-200 px-4 py-2 rounded-lg text-sm"
                whileHover={{ scale: 1.1 }}
              >
                {skill}
              </motion.span>
            ))}
            {mentor.skills?.length > 5 && (
              <span className="text-blue-500 cursor-pointer">+ {mentor.skills.length - 5} more</span>
            )}
          </div>
        </div>

        {/* Mentorship Plan */}
        <motion.div
          className="p-6 bg-gray-50 rounded-lg border mt-6"
          whileHover={{ scale: 1.02 }}
        >
          <p className="text-gray-600 text-sm mb-4">
            {mentor.mentorshipPlan?.description || "No plan description available."}
          </p>
          <ul className="text-gray-700 text-sm space-y-3">
            {mentor.mentorshipPlan?.benefits?.map((benefit, index) => (
              <li key={index} className="flex items-center gap-2">
                <MdSupport className="text-green-600" /> {benefit}
              </li>
            ))}
          </ul>
          <motion.button
            className={`mt-6 w-full py-3 rounded-lg transition duration-200 ${
              requested ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
            onClick={() => {
              if (!requested) setShowModal(true);
            }}
            whileHover={!requested ? { scale: 1.05 } : {}}
            disabled={requested}
          >
            {requested ? "Requested" : "Send Request"}
          </motion.button>
          <p className="text-sm text-gray-500 mt-3">
            Only {mentor.availableSpots} spot{mentor.availableSpots > 1 ? "s" : ""} left!
          </p>
        </motion.div>

        {/* Reviews */}
        <div className="py-6 border-t mt-6">
          <h3 className="text-lg font-semibold">Reviews</h3>
          <div className="mt-4 space-y-4">
            <motion.div className="bg-gray-100 p-4 rounded-lg shadow-sm" whileHover={{ scale: 1.02 }}>
              <p className="text-gray-700 text-sm">"Inspiring mentor!"</p>
              <p className="text-gray-500 text-xs mt-1">- Verified Mentee</p>
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <motion.div
          className="mt-6 p-4 bg-green-100 border-l-4 border-green-500 text-green-700 text-sm"
          whileHover={{ scale: 1.02 }}
        >
          ✅ Free chat if mentor accept connection • 
        </motion.div>
      </motion.div>

      {/* Confirmation Modal */}
      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md text-center"
          >
            <h2 className="text-xl font-semibold text-gray-800">Confirm Request</h2>
            <p className="text-gray-600 mt-2">
              Are you sure you want to send a mentorship request to{" "}
              <span className="font-medium">{mentor.name}</span>?
            </p>
            <div className="flex justify-center gap-4 mt-6">
              <button
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                onClick={() => {
                  setRequested(true);
                  setShowModal(false);
                  // Optional: API call to request mentorship
                }}
              >
                Confirm
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default MentorProfile;
