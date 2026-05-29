import { useState } from "react";
import axios from "axios";

const Profile = () => {
  const [profileData, setProfileData] = useState({
    username: "",
    email: "",
    avatar: "https://www.w3schools.com/howto/img_avatar.png",
  });
  const [loading, setLoading]               = useState(false);
  const [error, setError]                   = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData({ ...profileData, [name]: value });
  };

  const handleAvatarChange = (e) => {
    setProfileData({ ...profileData, avatar: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage(null);
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `${import.meta.env.VITE_API_URL}/api/dashboard/profile`,
        profileData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccessMessage("Profile updated successfully!");
    } catch {
      setError("An error occurred while updating your profile.");
    } finally {
      setLoading(false);
    }
  };

  const avatarOptions = [
    "https://www.w3schools.com/howto/img_avatar.png",
    "https://www.w3schools.com/howto/img_avatar2.png",
    "https://www.w3schools.com/howto/img_avatar3.png",
  ];

  const inputClass =
    "w-full bg-surface border border-line rounded-lg px-3.5 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft";

  return (
    <div className="max-w-[520px]">
      <h1 className="font-display font-semibold text-[28px] text-ink mb-6">
        Edit profile
      </h1>

      <div className="bg-surface border border-line rounded-xl p-7">
        {/* Avatar picker */}
        <div className="mb-6">
          <label className="block text-[13px] font-medium text-ink-2 mb-3">
            Avatar
          </label>
          <div className="flex gap-4 mb-4">
            {avatarOptions.map((url) => (
              <label key={url} className="cursor-pointer">
                <input
                  type="radio"
                  value={url}
                  checked={profileData.avatar === url}
                  onChange={handleAvatarChange}
                  className="sr-only"
                />
                <img
                  src={url}
                  alt="avatar option"
                  className={`w-16 h-16 rounded-full object-cover border-2 transition-colors ${
                    profileData.avatar === url
                      ? "border-accent"
                      : "border-line hover:border-accent-line"
                  }`}
                />
              </label>
            ))}
          </div>
        </div>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={profileData.username}
              onChange={handleInputChange}
              placeholder="Enter your username"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={profileData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
              University
            </label>
            <input
              type="text"
              name="university"
              onChange={handleInputChange}
              placeholder="Enter your university name"
              className={inputClass}
            />
          </div>

          {loading && <p className="text-accent text-[14px]">Saving…</p>}
          {error   && <p className="text-danger text-[14px]">{error}</p>}
          {successMessage && (
            <p className="text-success text-[14px]">{successMessage}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
