import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const LoginMentor = () => {
  const navigate = useNavigate();
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/mentor/login-mentor`,
        { email, password }
      );
      if (response.data.token) {
        localStorage.setItem("mentorToken", response.data.token);
        navigate("/dashboard-mentor");
      }
    } catch (err) {
      setError(err.response?.data?.error || "Invalid credentials");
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
          "Share what you know. Lift someone up."
        </blockquote>
        <p className="text-white/70 text-[14.5px] leading-relaxed">
          Log in to your mentor account and connect with students who
          are looking for guidance from someone who's been in their shoes.
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex items-center justify-center bg-bg px-7 py-12">
        <div className="w-full max-w-[380px]">
          <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent mb-3">
            Mentor portal
          </p>
          <h1 className="font-display font-semibold text-[30px] text-ink mb-1">
            Welcome back
          </h1>
          <p className="text-ink-2 text-[14.5px] mb-8">
            Log in to your mentor account.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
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
              className="w-full bg-accent text-white font-semibold py-2.5 rounded-lg hover:bg-accent-ink transition-colors"
            >
              Log in
            </button>
          </form>

          <p className="mt-6 text-[14px] text-ink-2 text-center">
            Not registered yet?{" "}
            <Link to="/signup-mentor" className="text-accent font-semibold hover:underline">
              Create a mentor account
            </Link>
          </p>
          <p className="mt-2 text-[14px] text-ink-2 text-center">
            Are you a student?{" "}
            <Link to="/login" className="text-accent font-semibold hover:underline">
              Student login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginMentor;
