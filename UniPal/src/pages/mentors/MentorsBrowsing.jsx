import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import axios from "axios";

const skillsList = ["Leadership", "Product Management", "Career Growth", "Product Strategy", "Startup", "Career"];

const MentorListing = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [mentors, setMentors] = useState([]);

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/mentor-update/all-mentors"); // update if deployed
        setMentors(res.data);
      } catch (err) {
        console.error("Failed to fetch mentors:", err);
      }
    };

    fetchMentors();
  }, []);

  const handleSkillChange = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex justify-center mt-6 mb-4">
        <motion.input
          type="text"
          placeholder="Search for any skill, title or company"
          className="border border-gray-300 p-2 text-sm w-3/4 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 transition-all duration-200 focus:shadow-lg"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          whileFocus={{ scale: 1.05 }}
        />
      </div>

      <div className="grid grid-cols-4 gap-6 mt-6">
        {/* Skills Sidebar */}
        <motion.div
          className="col-span-1 bg-gray-100 p-4 rounded-md shadow-sm"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-lg font-semibold mb-3">Skills</h2>
          {skillsList.map((skill) => (
            <motion.div
              key={skill}
              className="flex items-center mb-2 cursor-pointer"
              whileHover={{ scale: 1.1 }}
            >
              <input
                type="checkbox"
                id={skill}
                checked={selectedSkills.includes(skill)}
                onChange={() => handleSkillChange(skill)}
                className="mr-2 cursor-pointer"
              />
              <label htmlFor={skill} className="cursor-pointer text-gray-700">{skill}</label>
            </motion.div>
          ))}
        </motion.div>

        {/* Mentor Cards */}
        <div className="col-span-3">
          {mentors
            .filter(m => 
              m.name.toLowerCase().includes(search.toLowerCase()) || 
              m.skills.some(skill => skill.toLowerCase().includes(search.toLowerCase()))
            )
            .map((mentor, index) => (
              <motion.div
                key={mentor._id}
                className="border p-6 rounded-lg shadow-lg relative bg-white overflow-hidden"
                whileHover={{ scale: 1.03 }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                {/* Spots Left */}
                {mentor.availableSpots > 0 && (
                  <motion.span
                    className="absolute top-3 right-3 bg-gray-200 text-sm px-3 py-1 rounded-full"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    🔥 Only {mentor.availableSpots} Spots Left
                  </motion.span>
                )}

                {/* Mentor Info */}
                <div className="flex">
                  <img  src={`http://localhost:5000${mentor.profileImage}`} alt={mentor.name} className="w-24 h-24 rounded-md object-cover mr-5" />
                  <div>
                    <h3 className="text-xl font-bold">
                      {mentor.name}{" "}
                      <span className="text-green-500 text-sm font-medium">⭐ Top Mentor</span>
                    </h3>
                    <p className="text-gray-700">{mentor.position}</p>

                    <div className="flex items-center mt-2 text-yellow-500">
                      ⭐ <span className="font-semibold ml-1">{mentor.rating}</span>
                      <span className="text-gray-500 text-sm ml-2">({mentor.reviews} reviews)</span>
                    </div>

                    <div className="mt-2 text-gray-600 text-sm">
                      {mentor.about?.substring(0, 100)}...
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="mt-4 flex flex-wrap">
                  {mentor.skills.map(skill => (
                    <motion.span
                      key={skill}
                      className="bg-gray-200 text-gray-700 text-xs px-3 py-1 rounded-full mr-2 mb-2"
                      whileHover={{ scale: 1.1 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                {/* CTA */}
                <div className="flex justify-end items-center mt-4">
                  <motion.button
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-md font-medium"
                    whileHover={{ scale: 1.05 }}
                    onClick={() => {navigate(`/mentorProfile/${mentor._id}`)}}
                  >
                    View Profile
                  </motion.button>
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default MentorListing;
