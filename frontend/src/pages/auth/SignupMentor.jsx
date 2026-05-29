import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

const SignupMentor = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword]               = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError]                             = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError("All fields are required.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/mentor/register-mentor`,
        formData
      );
      navigate("/dashboard-mentor");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed, please try again.");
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
          "The greatest use of life is to spend it on something that will outlast it."
        </blockquote>
        <p className="text-white/70 text-[14.5px] leading-relaxed">
          Become a mentor on UniPal and help the next generation of students
          find their path, the way someone once helped you.
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex items-center justify-center bg-bg px-7 py-12">
        <div className="w-full max-w-[380px]">
          <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent mb-3">
            Mentor portal
          </p>
          <h1 className="font-display font-semibold text-[30px] text-ink mb-1">
            Create your account
          </h1>
          <p className="text-ink-2 text-[14.5px] mb-8">
            Sign up to start mentoring students.
          </p>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
                Full name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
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
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-3 hover:text-ink"
                >
                  {showPassword
                    ? <EyeSlashIcon className="w-4 h-4" />
                    : <EyeIcon className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
                Confirm password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-3 hover:text-ink"
                >
                  {showConfirmPassword
                    ? <EyeSlashIcon className="w-4 h-4" />
                    : <EyeIcon className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && <p className="text-danger text-[13.5px]">{error}</p>}

            <button
              type="submit"
              className="w-full bg-accent text-white font-semibold py-2.5 rounded-lg hover:bg-accent-ink transition-colors"
            >
              Create account
            </button>
          </form>

          <p className="mt-6 text-[14px] text-ink-2 text-center">
            Already have a mentor account?{" "}
            <Link to="/login-mentor" className="text-accent font-semibold hover:underline">
              Log in
            </Link>
          </p>
          <p className="mt-2 text-[14px] text-ink-2 text-center">
            Are you a student?{" "}
            <Link to="/signup" className="text-accent font-semibold hover:underline">
              Student signup
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupMentor;
