import { useState } from "react";
import axios from "axios";
import "./Signup.css";
import studentStudying from "../../assets/studentStudying.svg";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match");
      return;
    }

    // Send only name, email, and password
    const userData = {
      name,
      email,
      password,
    };

    try {
      const response = await axios.post("http://localhost:5000/api/login/register", userData);
      console.log("User registered successfully:", response.data);
      setSuccessMessage("Registration successful!");
      setErrorMessage("");
      // Clear the form
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error("Error registering user:", error.response?.data || error.message);
      setErrorMessage(error.response?.data?.error || "An error occurred");
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <img
          src={studentStudying}
          alt="Student Studying"
          className="student-image"
        />
      </div>

      <div className="login-right">
        <h2 className="login-title">Sign Up</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-field">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="input-field">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-field">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="input-field">
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          {errorMessage && <p className="error-message">{errorMessage}</p>}
          {successMessage && <p className="success-message">{successMessage}</p>}

          <button type="submit" className="login-btn">
            Create Account
          </button>
        </form>

        <p className="signup-text">
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
