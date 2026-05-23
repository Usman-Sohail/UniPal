import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import mentorshipImage from "../../assets/login-mentor.webp";
import { motion } from "framer-motion";

const LoginMentor = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post("http://localhost:5000/api/mentor/login-mentor", { 
        email, 
        password 
      });

      if (response.data.token) {
        localStorage.setItem("mentorToken", response.data.token); // Store token
        navigate("/dashboard-mentor"); // Navigate to mentor dashboard
      }
    } catch (err) {
      setError(err.response?.data?.error || "Invalid credentials");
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

        {/* Right Section - Login Form */}
        <div className="w-full md:w-1/2 p-10 bg-white/60 backdrop-blur-lg flex flex-col justify-center">
          <h2 className="text-4xl font-extrabold text-center mb-8 text-gray-900 animate-fadeIn">
            Login as Mentor
          </h2>
          {error && <p className="text-red-500 text-center mb-4">{error}</p>}
          <form onSubmit={handleLogin}>
            <motion.div whileHover={{ scale: 1.02 }} className="mb-6">
              <label className="block text-gray-800 text-sm font-medium mb-2">Email *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-lightBlue-500 transition-all shadow-sm"
                placeholder="Enter your email"
                required
              />
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} className="mb-6">
              <label className="block text-gray-800 text-sm font-medium mb-2">Password *</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/80 text-gray-900 focus:outline-none focus:ring-2 focus:ring-lightBlue-500 transition-all shadow-sm"
                placeholder="Enter your password"
                required
              />
            </motion.div>
            <div className="flex justify-between text-sm mb-6 text-gray-700">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2 accent-lightBlue-500" /> Remember me
              </label>
              <a href="#" className="text-lightBlue-600 hover:underline">
                Forgot password?
              </a>
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-sky-600 to-yellow-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              SIGN IN
            </motion.button>
          </form>
          <p className="text-center mt-6 text-gray-800">
            Not registered yet?{" "}
            <Link to="/signup-mentor" className="text-yellow-600 hover:underline">
              Create an Account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginMentor;
