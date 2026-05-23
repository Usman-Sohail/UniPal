import React, { useState } from "react";
import axios from "axios"; // Importing Axios

const Profile = () => {
  // Initial state for profile data
  const [profileData, setProfileData] = useState({
    username: "",
    email: "",
    avatar: "https://www.w3schools.com/howto/img_avatar.png", // Default avatar
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData({ ...profileData, [name]: value });
  };

  // Handle avatar change
  const handleAvatarChange = (e) => {
    setProfileData({ ...profileData, avatar: e.target.value });
  };

  // Handle form submission (updating profile)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const token = localStorage.getItem("token");
      const response = await axios.put("http://localhost:5000/api/dashboard/profile", profileData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setLoading(false);
      setSuccessMessage("Profile updated successfully!");
    } catch (error) {
      setLoading(false);
      setError("An error occurred while updating your profile.");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Update Your Profile
        </h2>

        {/* Avatar selection */}
        <div className="mb-6">
          <h3 className="text-xl text-gray-700 mb-4">Select Avatar</h3>
          <div className="flex space-x-4 justify-center">
            <label>
              <input
                type="radio"
                value="https://www.w3schools.com/howto/img_avatar.png"
                checked={profileData.avatar === "https://www.w3schools.com/howto/img_avatar.png"}
                onChange={handleAvatarChange}
                className="hidden"
              />
              <span
                className={`w-24 h-24 block rounded-full border-2 cursor-pointer ${
                  profileData.avatar === "https://www.w3schools.com/howto/img_avatar.png"
                    ? "border-blue-500"
                    : "border-gray-300"
                }`}
              >
                <img
                  src="https://www.w3schools.com/howto/img_avatar.png"
                  alt="Avatar 1"
                  className="w-full h-full object-cover rounded-full"
                />
              </span>
            </label>
            <label>
              <input
                type="radio"
                value="https://www.w3schools.com/howto/img_avatar2.png"
                checked={profileData.avatar === "https://www.w3schools.com/howto/img_avatar2.png"}
                onChange={handleAvatarChange}
                className="hidden"
              />
              <span
                className={`w-24 h-24 block rounded-full border-2 cursor-pointer ${
                  profileData.avatar === "https://www.w3schools.com/howto/img_avatar2.png"
                    ? "border-blue-500"
                    : "border-gray-300"
                }`}
              >
                <img
                  src="https://www.w3schools.com/howto/img_avatar2.png"
                  alt="Avatar 2"
                  className="w-full h-full object-cover rounded-full"
                />
              </span>
            </label>
            <label>
              <input
                type="radio"
                value="https://www.w3schools.com/howto/img_avatar3.png"
                checked={profileData.avatar === "https://www.w3schools.com/howto/img_avatar3.png"}
                onChange={handleAvatarChange}
                className="hidden"
              />
              <span
                className={`w-24 h-24 block rounded-full border-2 cursor-pointer ${
                  profileData.avatar === "https://www.w3schools.com/howto/img_avatar3.png"
                    ? "border-blue-500"
                    : "border-gray-300"
                }`}
              >
                <img
                  src="https://www.w3schools.com/howto/img_avatar3.png"
                  alt="Avatar 3"
                  className="w-full h-full object-cover rounded-full"
                />
              </span>
            </label>
          </div>
          <img
            src={profileData.avatar}
            alt="Selected Avatar"
            className="w-24 h-24 mx-auto rounded-full mt-4"
          />
        </div>

        {/* Form for updating username, email, and university */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700">Username</label>
            <input
              type="text"
              name="username"
              value={profileData.username}
              onChange={handleInputChange}
              className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your username"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={profileData.email}
              onChange={handleInputChange}
              className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">University</label>
            <input
              type="text"
              name="university"
              // value={profileData.university}
              onChange={handleInputChange}
              className="w-full mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your university name"
            />
          </div>

          {/* Display loading or error/success messages */}
          {loading && <p className="text-blue-500 text-center">Updating...</p>}
          {error && <p className="text-red-500 text-center">{error}</p>}
          {successMessage && <p className="text-green-500 text-center">{successMessage}</p>}

          <button
            type="submit"
            className="w-full py-3 mt-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
