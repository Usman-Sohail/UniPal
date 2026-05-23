import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { BeatLoader } from "react-spinners";
import "./Login.css";
import logo from "../../assets/unipallogo.svg";
import studentStudying from "../../assets/studentStudying.svg";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false); // Track loading state
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // Show spinner

    try {
      const response = await axios.post("http://localhost:5000/api/login/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);
      navigate("/"); // Redirect to homepage
    } catch (err) {
      setError("Invalid credentials. Please try again.");
    } finally {
      setLoading(false); // Hide spinner after login attempt
    }
  };

  return (
    <div className="login-container">
      {/* Show full-page loader when loading */}
      {loading && (
        <div className="spinner-overlay">
          <BeatLoader size={15} color="#ffffff" />
        </div>
      )}

      {/* Login Form */}
      <div className="login-left">
        <div className="login-logo-and-text">
          <img src={logo} id="login-unipal-logo" alt="unipal logo" />
          <div className="login-logo-text">UniPal</div>
        </div>
        <img src={studentStudying} alt="Student Studying" className="student-image" />
      </div>

      <div className="login-right">
        <h2 className="login-title">Log In</h2>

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

        {error && <p className="error-text">{error}</p>}

        <button className="login-btn" onClick={handleSubmit} disabled={loading}>
          Login
        </button>

        <p className="signup-text">
          Don’t have an account? <NavLink to="/signup">Sign Up</NavLink>
        </p>
      </div>
    </div>
  );
};

export default Login;
