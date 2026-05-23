import React, { useState } from "react";
import axios from "axios";

const ProfileSetup = () => {
  const [mentor, setMentor] = useState({
    name: "",
    position: "",
    company: "",
    location: "",
    profileImage: null,  // Store the file itself
    about: "",
    skills: [""],
    mentorshipPlan: {
      description: "",
      benefits: [""],
    },
    contact: {
      website: "",
      linkedin: "",
    },
    availableSpots: "",
    responseTime: "",
    isActive: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let val = value;
    if (type === "number") val = parseInt(value);
    if (type === "checkbox") val = checked;

    setMentor((prev) => ({
      ...prev,
      [name]: val,
    }));
  };

  const handleNestedChange = (e, field, parent) => {
    const { value } = e.target;
    setMentor((prev) => ({
      ...prev,
      [parent]: {
        ...prev[parent],
        [field]: value,
      },
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMentor((prev) => ({
        ...prev,
        profileImage: file,  // Save the file, not Base64
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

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

      // Append the image file if present
      if (mentor.profileImage) {
        formData.append("profileImage", mentor.profileImage);
      }

      const res = await axios.post(
        "http://localhost:5000/api/mentor-update/profile",
        formData,
        {
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "multipart/form-data",  // Set the content type to multipart/form-data
          },
        }
      );

      alert("Profile updated successfully!");
      console.log("Response:", res.data);
    } catch (error) {
      console.error("Error submitting profile:", error.response?.data || error);
      alert("Failed to submit profile.");
    }
  };

  const inputClass =
    "w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500";

  return (
    <div className="p-8 max-w-5xl ml-[20%] bg-gray-100 min-h-screen">
      {mentor.profileImage && (
        <div className="flex justify-center mb-6">
          <img
            src={URL.createObjectURL(mentor.profileImage)}  // Display the image from the file
            alt="Profile Preview"
            className="w-36 h-36 rounded-full object-cover border-4 border-purple-500 shadow-lg"
          />
        </div>
      )}

      <h1 className="text-3xl font-bold mb-6">Mentor Profile Setup</h1>
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Personal Info */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Personal Info</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="name" value={mentor.name} onChange={handleChange} placeholder="Full Name" className={inputClass} />
            <input name="position" value={mentor.position} onChange={handleChange} placeholder="Position" className={inputClass} />
            <input name="company" value={mentor.company} onChange={handleChange} placeholder="Company" className={inputClass} />
            <input name="location" value={mentor.location} onChange={handleChange} placeholder="Location" className={inputClass} />
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Choose Profile Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className={inputClass}
              />
            </div>
          </div>
          <textarea name="about" value={mentor.about} onChange={handleChange} placeholder="Tell us about yourself" className={`${inputClass} mt-4`} />
        </div>

        {/* Skills */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Skills</h2>
          <input
            name="skills"
            value={mentor.skills.join(", ")}
            onChange={(e) =>
              setMentor({ ...mentor, skills: e.target.value.split(",").map((s) => s.trim()) })
            }
            placeholder="e.g. JavaScript, React"
            className={inputClass}
          />
        </div>

        {/* Mentorship Plan */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Mentorship Plan</h2>
          <textarea
            name="description"
            value={mentor.mentorshipPlan.description}
            onChange={(e) => handleNestedChange(e, "description", "mentorshipPlan")}
            placeholder="Describe your mentorship plan"
            className={inputClass}
          />
          <input
            name="benefits"
            value={mentor.mentorshipPlan.benefits.join(", ")}
            onChange={(e) =>
              setMentor({
                ...mentor,
                mentorshipPlan: {
                  ...mentor.mentorshipPlan,
                  benefits: e.target.value.split(",").map((b) => b.trim()),
                },
              })
            }
            placeholder="e.g. Weekly Calls, Resume Review"
            className={`${inputClass} mt-4`}
          />
        </div>

        {/* Contact Info */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Contact Info</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="website"
              value={mentor.contact.website}
              onChange={(e) => handleNestedChange(e, "website", "contact")}
              placeholder="Website"
              className={inputClass}
            />
            <input
              name="linkedin"
              value={mentor.contact.linkedin}
              onChange={(e) => handleNestedChange(e, "linkedin", "contact")}
              placeholder="LinkedIn"
              className={inputClass}
            />
          </div>
        </div>

        {/* Availability */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Availability</h2>
          <div className="grid grid-cols-2 gap-4">
            <input
              name="responseTime"
              value={mentor.responseTime}
              onChange={handleChange}
              placeholder="Response Time (e.g. 24 hours)"
              className={inputClass}
            />
            <input
              type="number"
              name="availableSpots"
              value={mentor.availableSpots}
              onChange={handleChange}
              placeholder="Available Spots"
              className={inputClass}
            />
          </div>

          <div className="mt-4 flex items-center gap-2">
            <input
              type="checkbox"
              name="isActive"
              checked={mentor.isActive}
              onChange={handleChange}
            />
            <label className="text-sm font-medium text-gray-700">Activate Profile</label>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
          >
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileSetup;
