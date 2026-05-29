import { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const navigate = useNavigate();
  const location = useLocation();
  const moreRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) setIsMoreOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setIsProfileOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Sync login state across tabs
  useEffect(() => {
    const onStorage = () => setIsLoggedIn(!!localStorage.getItem("token"));
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/teachers", label: "Teachers" },
    { to: "/courses", label: "Courses" },
    { to: "/mentorsbrowsing", label: "Mentorship" },
    { to: "/faq", label: "FAQ" },
  ];

  const moreLinks = [
    { to: "/discussions", label: "Discussion Forum" },
    { to: "/bookdonation", label: "Book Donation" },
    { to: "/about-us", label: "About Us" },
  ];

  const isMoreActive = moreLinks.some((l) => location.pathname.startsWith(l.to));

  return (
    <>
      <header className="sticky top-0 bg-white/90 backdrop-blur-sm border-b border-line z-40">
        <div className="max-w-[1180px] mx-auto px-7 h-[68px] flex items-center gap-8">

          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-[30px] h-[30px] rounded-lg bg-accent flex items-center justify-center text-white font-display font-semibold text-lg">
              U
            </div>
            <span className="font-display font-semibold text-ink text-xl">UniPal</span>
          </NavLink>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center h-full flex-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `relative h-full flex items-center px-3 text-[14.5px] font-medium transition-colors ${
                    isActive ? "text-ink font-semibold" : "text-ink-2 hover:text-ink"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-accent rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            {/* More dropdown */}
            <div className="relative h-full flex items-center" ref={moreRef}>
              <button
                className={`relative h-full flex items-center px-3 text-[14.5px] font-medium transition-colors ${
                  isMoreActive || isMoreOpen ? "text-ink font-semibold" : "text-ink-2 hover:text-ink"
                }`}
                onClick={() => setIsMoreOpen((v) => !v)}
              >
                More ▾
                {isMoreActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-accent rounded-full" />
                )}
              </button>
              {isMoreOpen && (
                <div className="absolute top-full left-0 mt-1 bg-surface border border-line rounded-xl shadow w-52 py-1.5 z-50">
                  {moreLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      className={({ isActive }) =>
                        `block px-4 py-2 text-[14px] transition-colors ${
                          isActive
                            ? "bg-accent-soft text-accent font-semibold"
                            : "text-ink-2 hover:bg-s2 hover:text-ink"
                        }`
                      }
                      onClick={() => setIsMoreOpen(false)}
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Auth / profile — desktop */}
          <div className="hidden md:flex items-center gap-2 ml-auto">
            {!isLoggedIn ? (
              <>
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="bg-transparent text-ink font-semibold px-4 py-2.5 rounded-lg hover:bg-s2 transition-colors text-[14.5px]"
                >
                  Log in
                </button>
                <NavLink
                  to="/signup"
                  className="bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors text-[14.5px]"
                >
                  Sign up
                </NavLink>
              </>
            ) : (
              <div className="relative" ref={profileRef}>
                <button
                  className="bg-transparent text-ink font-semibold px-4 py-2.5 rounded-lg hover:bg-s2 transition-colors text-[14.5px]"
                  onClick={() => setIsProfileOpen((v) => !v)}
                >
                  Profile ▾
                </button>
                {isProfileOpen && (
                  <div className="absolute right-0 top-full mt-1 bg-surface border border-line rounded-xl shadow w-44 py-1.5 z-50">
                    <NavLink
                      to="/dashboard"
                      className="block px-4 py-2 text-[14px] text-ink-2 hover:bg-s2 hover:text-ink transition-colors"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      Dashboard
                    </NavLink>
                    <button
                      className="block w-full text-left px-4 py-2 text-[14px] text-danger hover:bg-s2 transition-colors"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile burger */}
          <button
            className="md:hidden ml-auto p-2 rounded-lg hover:bg-s2 transition-colors text-ink"
            onClick={() => setIsMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileOpen && (
          <div className="md:hidden bg-surface border-t border-line px-7 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-[14.5px] font-medium transition-colors ${
                    isActive
                      ? "bg-accent-soft text-accent font-semibold"
                      : "text-ink-2 hover:bg-s2 hover:text-ink"
                  }`
                }
                onClick={() => setIsMobileOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <div className="border-t border-line my-2" />
            {moreLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="px-3 py-2.5 rounded-lg text-[14.5px] font-medium text-ink-2 hover:bg-s2 hover:text-ink transition-colors"
                onClick={() => setIsMobileOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <div className="border-t border-line my-2" />
            {!isLoggedIn ? (
              <div className="flex flex-col gap-2 pt-1">
                <button
                  onClick={() => { setIsMobileOpen(false); setIsLoginModalOpen(true); }}
                  className="bg-transparent text-ink font-semibold px-4 py-2.5 rounded-lg hover:bg-s2 transition-colors text-[14.5px] text-left"
                >
                  Log in
                </button>
                <NavLink
                  to="/signup"
                  className="bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors text-[14.5px] text-center"
                  onClick={() => setIsMobileOpen(false)}
                >
                  Sign up
                </NavLink>
              </div>
            ) : (
              <div className="flex flex-col gap-1 pt-1">
                <NavLink
                  to="/dashboard"
                  className="px-3 py-2.5 rounded-lg text-[14.5px] font-medium text-ink-2 hover:bg-s2 hover:text-ink transition-colors"
                  onClick={() => setIsMobileOpen(false)}
                >
                  Dashboard
                </NavLink>
                <button
                  className="px-3 py-2.5 rounded-lg text-[14.5px] font-medium text-danger hover:bg-s2 transition-colors text-left"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Login modal */}
      {isLoginModalOpen && (
        <div
          className="fixed inset-0 bg-ink/40 flex justify-center items-center p-4 z-50"
          onClick={(e) => { if (e.target === e.currentTarget) setIsLoginModalOpen(false); }}
        >
          <div className="bg-surface border border-line rounded-xl shadow-lg p-8 w-full max-w-sm">
            <h2 className="font-display font-semibold text-[26px] text-ink text-center mb-6">
              Log in as
            </h2>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => { setIsLoginModalOpen(false); navigate("/login"); }}
                className="bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors"
              >
                Student
              </button>
              <button
                onClick={() => { setIsLoginModalOpen(false); navigate("/login-mentor"); }}
                className="bg-surface text-ink border border-line font-semibold px-4 py-2.5 rounded-lg hover:bg-s2 transition-colors"
              >
                Mentor
              </button>
            </div>
            <button
              onClick={() => setIsLoginModalOpen(false)}
              className="mt-4 w-full px-4 py-2 text-[14px] text-ink-2 border border-line rounded-lg hover:bg-s2 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
