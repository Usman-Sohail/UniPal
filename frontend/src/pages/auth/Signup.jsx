import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const [name, setName]                     = useState("");
  const [email, setEmail]                   = useState("");
  const [password, setPassword]             = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage]     = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match");
      return;
    }

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/login/register`,
        { name, email, password }
      );
      setSuccessMessage("Registration successful! You can now log in.");
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      setErrorMessage(error.response?.data?.error || "An error occurred");
    }
  };

  const inputClass =
    "w-full bg-surface border border-line rounded-lg px-3.5 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft";

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

      {/* Left panel */}
      <div className="hidden md:flex flex-col justify-center px-14 bg-accent text-white">
        <div className="flex items-center gap-2.5 mb-12">
          <div className="w-[30px] h-[30px] rounded-lg bg-white/20 flex items-center justify-center font-display font-semibold text-lg">
            U
          </div>
          <span className="font-display font-semibold text-xl">UniPal</span>
        </div>
        <blockquote className="font-display italic text-[24px] leading-snug mb-5 text-white">
          "Every expert was once a beginner."
        </blockquote>
        <p className="text-white/70 text-[14.5px] leading-relaxed">
          Leave a review for a professor you've had. Rate a course. Donate a
          textbook. It takes five minutes and helps whoever registers after you.
        </p>
      </div>

      {/* Right panel , form */}
      <div className="flex items-center justify-center bg-bg px-7 py-12">
        <div className="w-full max-w-[380px]">
          <h1 className="font-display font-semibold text-[30px] text-ink mb-1">
            Create your account
          </h1>
          <p className="text-ink-2 text-[14.5px] mb-8">
            Join the UniPal community for free.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
                Full name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
                Confirm password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
                className={inputClass}
              />
            </div>

            {errorMessage   && <p className="text-danger text-[13.5px]">{errorMessage}</p>}
            {successMessage && <p className="text-success text-[13.5px]">{successMessage}</p>}

            <button
              type="submit"
              className="w-full bg-accent text-white font-semibold py-2.5 rounded-lg hover:bg-accent-ink transition-colors"
            >
              Create account
            </button>
          </form>

          <p className="mt-6 text-[14px] text-ink-2 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-accent font-semibold hover:underline">
              Log in
            </Link>
          </p>
          <p className="mt-2 text-[14px] text-ink-2 text-center">
            Are you a mentor?{" "}
            <Link to="/signup-mentor" className="text-accent font-semibold hover:underline">
              Mentor signup
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
