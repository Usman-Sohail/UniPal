import React from "react";
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0a0c33] text-white py-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo and Description */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">UniPal</h1>
          <p className="text-sm leading-relaxed">
            UniPal is a comprehensive platform designed to simplify university
            life for students. Whether you need help finding the right courses,
            looking for professor reviews, or seeking advice from seniors,
            UniPal empowers you with the information and tools to thrive
            academically and socially.
          </p>
          {/* Social Media Links */}
          <div className="flex space-x-4">
          <  FaFacebook />
            <FaInstagram />
            <FaYoutube />
            <FaTwitter />
          </div>
        </div>

        {/* About Section */}
        <div>
          <h2 className="text-lg font-semibold mb-4">About</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:underline">
                Ask Question
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Resources
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                News & Blogs
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Help & Supports
              </a>
            </li>
          </ul>
        </div>

        {/* Company Section */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Company</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:underline">
                How we work
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Terms of service
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                About Developers
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Us Section */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Contact Us</h2>
          <ul className="space-y-2 text-sm">
            <li>FAST-NUCES</li>
            <li>0335-1590891</li>
            <li>unipal@gmail.com</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
