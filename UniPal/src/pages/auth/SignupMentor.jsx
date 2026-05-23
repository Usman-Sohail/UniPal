import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";  // Import Axios
import mentorshipImage from "../../assets/login-mentor.webp";
import { motion } from "framer-motion";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

const SignupMentor = () => {
  const navigate = useNavigate();

  // State for form fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState(""); // For validation errors

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSignup = async (e) => {
    e.preventDefault();

    // Simple validation
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError("All fields are required!");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
    console.log("Sending Data to Backend:", formData); // Debugging Step
    try {
      // Send request to backend
      const response = await axios.post("http://localhost:5000/api/mentor/register-mentor", formData);
      console.log(response.data);

      // Navigate to dashboard on success
      navigate("/dashboard-mentor");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed, please try again.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-lightBlue-200 to-yellow-100 p-6">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex bg-white/50 backdrop-blur-xl shadow-2xl rounded-xl overflow-hidden w-4/5 max-w-5xl border border-white/30"
      >
        {/* Left Section - Illustration */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="w-1/2 p-10 hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-lightBlue-300 to-yellow-200"
        >
          <motion.img
            src={mentorshipImage}
            alt="Mentorship Illustration"
            className="w-full h-96 object-cover rounded-lg shadow-xl"
            whileHover={{ scale: 1.1, rotate: 2 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        {/* Right Section - Signup Form */}
        <div className="w-full md:w-1/2 p-10 bg-white/60 backdrop-blur-lg flex flex-col justify-center">
          <h2 className="text-4xl font-extrabold text-center mb-8 text-gray-900 animate-fadeIn">
            Signup as Mentor
          </h2>

          {error && <p className="text-red-500 text-center mb-4">{error}</p>}

          <motion.div whileHover={{ scale: 1.02 }} className="mb-6">
            <label className="block text-gray-800 text-sm font-medium mb-2">Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-lightBlue-500 transition-all shadow-sm"
              placeholder="Enter your full name"
            />
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} className="mb-6">
            <label className="block text-gray-800 text-sm font-medium mb-2">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-lightBlue-500 transition-all shadow-sm"
              placeholder="Enter your email"
            />
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} className="mb-6 relative">
            <label className="block text-gray-800 text-sm font-medium mb-2">Password *</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-lightBlue-500 transition-all shadow-sm"
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-10 text-gray-600"
            >
              {showPassword ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
            </button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} className="mb-6 relative">
            <label className="block text-gray-800 text-sm font-medium mb-2">Confirm Password *</label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-lightBlue-500 transition-all shadow-sm"
              placeholder="Confirm your password"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-10 text-gray-600"
            >
              {showConfirmPassword ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
            </button>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-gradient-to-r from-sky-600 to-yellow-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            onClick={handleSignup}
          >
            SIGN UP
          </motion.button>

          <p className="text-center mt-6 text-gray-800">
            Already have an account?{" "}
            <Link to="/login-mentor" className="text-yellow-600 hover:underline">
              Login Here
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SignupMentor;
