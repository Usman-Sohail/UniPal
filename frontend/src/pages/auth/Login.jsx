import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { BeatLoader } from "react-spinners";

const Login = () => {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/login/login`,
        { email, password }
      );
      localStorage.setItem("token", response.data.token);
      navigate("/");
    } catch {
      setError("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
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
          "The best investment you can make is in yourself."
        </blockquote>
        <p className="text-white/70 text-[14.5px] leading-relaxed">
          Join thousands of FAST-NUCES students sharing honest reviews,
          finding mentors, and navigating university life together.
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex items-center justify-center bg-bg px-7 py-12">
        <div className="w-full max-w-[380px]">
          <h1 className="font-display font-semibold text-[30px] text-ink mb-1">
            Welcome back
          </h1>
          <p className="text-ink-2 text-[14.5px] mb-8">
            Log in to your UniPal account.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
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

            {error && <p className="text-danger text-[13.5px]">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent text-white font-semibold py-2.5 rounded-lg hover:bg-accent-ink transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? <BeatLoader size={8} color="#ffffff" /> : "Log in"}
            </button>
          </form>

          <p className="mt-6 text-[14px] text-ink-2 text-center">
            Don't have an account?{" "}
            <NavLink to="/signup" className="text-accent font-semibold hover:underline">
              Sign up
            </NavLink>
          </p>
          <p className="mt-2 text-[14px] text-ink-2 text-center">
            Are you a mentor?{" "}
            <NavLink to="/login-mentor" className="text-accent font-semibold hover:underline">
              Mentor login
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
