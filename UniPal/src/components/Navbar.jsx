import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import unipalLogo from "../assets/unipallogo.svg"; // Adjust the path if needed

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("token") ? true : false);
  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleDropdown = () => setIsDropdownVisible(!isDropdownVisible);
  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login"; // Redirect after logout
  };

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-white text-black shadow-lg">
      {/* Hamburger Menu Button for Mobile */}
      <div className="lg:hidden cursor-pointer" onClick={toggleMenu}>
        <span className="text-xl font-semibold">☰</span>
      </div>

      {/* Logo Section */}
      <div className="flex items-center space-x-2">
        <img src={unipalLogo} alt="UniPal logo" className="h-8 w-8" />
        <span className="text-2xl font-bold">UniPal</span>
      </div>

      {/* Nav Menu */}
      <nav
        className={`absolute lg:static top-16 left-0 w-full bg-blue-100 lg:bg-transparent lg:flex lg:items-center lg:w-auto transition-transform transform ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center lg:space-x-9 space-y-4 lg:space-y-0 p-4 lg:p-0 lg:pl-2 lg:pr-8">
          {[{ to: "/", label: "Home" },
            { to: "/teachers", label: "Teachers" },
            { to: "/courses", label: "Courses" },
            { to: "/mentorsbrowsing", label: "Mentorship" },
            { to: "/faq", label: "FAQ" },
          ].map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative hover:text-blue-500 before:absolute before:bottom-0 before:left-0 before:h-[3px] before:bg-yellow-400 before:transition-all before:duration-300 before:ease-in-out ${
                  isActive
                    ? "before:w-full text-blue-500 font-bold"
                    : "before:w-0 hover:before:w-full"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* More Dropdown */}
          <div className="relative">
            <button className="hover:text-blue-500 focus:outline-none" onClick={toggleDropdown}>
              More ▾
            </button>
            {isDropdownVisible && (
              <div className="absolute left-0 mt-2 bg-white border border-gray-300 rounded-md shadow-lg w-48">
                <NavLink to="/discussions" className="block px-4 py-2 hover:bg-blue-100 text-nowrap" onClick={() => setIsDropdownVisible(false)}>
                  Discussion Forum
                </NavLink>
                <NavLink to="/bookdonation" className="block px-4 py-2 hover:bg-blue-100 text-nowrap" onClick={() => setIsDropdownVisible(false)}>
                  Book Donation
                </NavLink>
                <NavLink to="/questions" className="block px-4 py-2 hover:bg-blue-100 text-nowrap" onClick={() => setIsDropdownVisible(false)}>
                  Ask Question
                </NavLink>
                <NavLink to="/contact" className="block px-4 py-2 hover:bg-blue-100 text-nowrap" onClick={() => setIsDropdownVisible(false)}>
                  Contact Us
                </NavLink>
              </div>
            )}
          </div>
        </div>

        {/* Auth Buttons */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-9 ml-auto p-4 lg:p-0">
          {!isLoggedIn ? (
            <>
              <NavLink
                to="/signup"
                className="px-4 py-2 border-black text-black hover:text-blue-600 font-bold lg:ml-3"
              >
                Sign Up
              </NavLink>
              <button
                onClick={openLoginModal}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-2 px-4 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
              >
                Log In
              </button>
            </>
          ) : (
            <div className="relative">
              <button
                className="flex items-center space-x-2 px-4 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-all duration-300"
                onClick={toggleMenu}
              >
                <span>Profile</span>
              </button>
              {isMenuOpen && (
                <div className="absolute right-0 mt-2 bg-white border border-gray-300 rounded-md shadow-lg w-40">
                  <NavLink
                    to="/dashboard"
                    className="block px-4 py-2 text-black hover:bg-gray-100"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Dashboard
                  </NavLink>
                  <button
                    className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Modern Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4">
          <div className="bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md transform transition-all duration-300 scale-95 hover:scale-100">
            <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Log In As
            </h2>
            <div className="space-y-4">
              <button onClick={() => navigate("/login")} className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-300">
                User
              </button>
              <button onClick={() => navigate("/login-mentor")} className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl hover:from-green-600 hover:to-teal-600 transition-all duration-300">
                Mentor
              </button>
            </div>
            <button onClick={closeLoginModal} className="mt-6 w-full px-4 py-2 text-gray-500 hover:text-gray-800 transition-all duration-300">
              Cancel
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
