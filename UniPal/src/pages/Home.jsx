import { useEffect, useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import CountUp from "react-countup";
import Footer from "../components/Footer";
import '../index.css';
import unipalLogo from "../assets/unipallogo.svg";
import { HashLoader } from "react-spinners";
import Navbar from "../components/Navbar";
import Chatbot from "../components/Chatbot";

import homepageImg from "../assets/homepageimg.jpg";

import features1 from "../assets/features1.png";
import features2 from "../assets/features2.png";
import features3 from "../assets/features3.png";
import features4 from "../assets/features4.png";
import features5 from "../assets/features5.png";

const HomePage = () => {
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Track if menu is open

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen); // Toggle mobile menu visibility
  };
  const [hasStarted, setHasStarted] = useState(false);
  const [IsVisible, setVisible] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // New loader state

  const statsRef = useRef(null);
  const textRef = useRef(null);
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false); // Hide loader after delay
    }, 3000); // Adjust delay as needed

    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true); // User is logged in
    } else {
      setIsLoggedIn(false); // User is not logged in
    }


    // Observer for textRef
    const textObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);  // Trigger when text element becomes visible
        } else {
          setVisible(false);  // Hide when text is not visible
        }
      },
      {
        threshold: 0.5, // Trigger when 50% of the text element is visible
      }
    );

    // Observer for statsRef
    const statsObserver = new IntersectionObserver(
      (entries) => {
        console.log("Observer triggered", entries[0]); // Debugging
        if (entries[0].isIntersecting && !hasStarted) {  
          setHasStarted(true);
        }
      },
      {
        threshold: 0.5,
      }
    );
    

    if (textRef.current) {
      textObserver.observe(textRef.current);
    }
    if (statsRef.current) {
      statsObserver.observe(statsRef.current);
    }return () => {
      if (textRef.current) {
        textObserver.unobserve(textRef.current);
      }
      if (statsRef.current) {
        statsObserver.unobserve(statsRef.current);
      }
    };
  }, [hasStarted]);

  return (
    <div className="min-h-screen flex flex-col">
      {isLoading ? (
        <div className="flex justify-center items-center h-screen">
          <HashLoader color="#324aa8" size={90} />
        </div>
      ) : (
        <> 
      {/* Header */}
      <Navbar /> {/* Use Navbar here */}

      {/* Main Content */}
      <section className="flex-grow bg-gray-50">
        <div className="container mx-auto p-4 lg:p-8">
          <div className="flex flex-col-reverse lg:flex-row items-center space-y-6 lg:space-y-0 lg:space-x-8">
          <div className="text-center lg:text-left space-y-4">
          <h1 className="text-3xl lg:text-5xl font-bold">
                Together, We Can <br />
                <span
                  ref={textRef}
                  className={`inline-block overflow-hidden whitespace-nowrap border-r-2 border-black text-blue-600 ${
                    setVisible ? 'animate-typing' : ''
                  }`}
                  style={{ width: "25ch", display: "inline-block" }}
                >
                  Make University Life Easier!
                </span>
              </h1>
  <p className="text-gray-700">
    Empowering Students to Navigate University Life with Confidence,
    Connection, and Community – Your Journey Starts Here!
  </p>
  <Link to="/signup">
      <button className="mt-5 px-6 py-2 text-bold bg-yellow-400 text-black rounded-full hover:bg-blue-700 hover:text-white transition duration-300 shadow-md hover:shadow-lg">
        Get Started
      </button>
    </Link>
    <Chatbot />
</div>


            {/* Image Content */}
            <div className="w-full max-w-4xl mx-auto">
              <img
                src={homepageImg}
                alt="Students Studying"
                className="w-full h-auto rounded-lg shadow-lg"
              />
              
            </div>
            
          </div>
           {/* Stats Section */}
           <div
      ref={statsRef}
      className="mt-5 w-full flex justify-center items-center bg-blue-700 text-white py-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-20 text-center mt-3">
        <div className="space-y-2">
          <h3 className="text-4xl font-bold">
            {hasStarted && (
              <CountUp start={0} end={150} duration={2} separator="," />
            )}
            +
          </h3>
          <p className="text-lg mt-2">Total Reviews</p>
        </div>
        <div className="space-y-4">
          <h3 className="text-4xl font-bold">
            {hasStarted && (
              <CountUp start={0} end={250} duration={2} separator="," />
            )}
            +
          </h3>
          <p className="text-lg mt-2">Mentors</p>
        </div>
        <div className="space-y-4">
          <h3 className="text-4xl font-bold">
            {hasStarted && (
              <CountUp start={0} end={35000} duration={2} separator="," />
            )}
            +
          </h3>
          <p className="text-lg mt-2">Total Students</p>
        </div>
      </div>
    </div>
  
          {/*cards with features*/}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto text-center">
              <h2 className="text-3xl font-bold mb-8">
                Why we are best from others?
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Card 1 */}
                <div className="bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl duration-300 ease-in-out">
                  <img src={features1} className="mx-auto h-12 w-12 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">
                    All-in-One Platform
                  </h3>
                  <p className="text-gray-600">
                    UniPal offers course reviews, professor ratings, and a
                    trusted platform in one place. No need for multiple
                    platforms.
                  </p>
                </div>

                {/* Card 2 */}
                <div className="bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl duration-300 ease-in-out">
                  <img
                    src={features2}
                    alt="Icon 2"
                    className="mx-auto h-12 w-12 mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-2">Login/Signup</h3>
                  <p className="text-gray-600">Seamlessly login and signup.</p>
                </div>

                {/* Card 3 */}
                <div className="bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl duration-300 ease-in-out">
                  <img
                    src={features3}
                    alt="Icon 3"
                    className="mx-auto h-12 w-12 mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-2">
                    Teacher Reviews
                  </h3>
                  <p className="text-gray-600">
                    Students can share and read reviews about professors to help
                    choose the best instructors.
                  </p>
                </div>

                {/* Card 4 */}
                <div className="bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl duration-300 ease-in-out">
                  <img
                    src={features4}
                    alt="Icon 4"
                    className="mx-auto h-12 w-12 mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-2">Course Reviews</h3>
                  <p className="text-gray-600">
                    Students can share and read reviews about courses to help
                    choose the best courses.
                  </p>
                </div>

                {/* Card 5 */}
                <div className="bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl duration-300 ease-in-out">
                  <img
                    src={features5}
                    alt="Icon 5"
                    className="mx-auto h-12 w-12 mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-2">FAQ</h3>
                  <p className="text-gray-600">
                    Access frequently asked questions to quickly find answers to
                    common university-related queries.
                  </p>
                </div>

                {/* Card 6 */}
                <div className="bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl duration-300 ease-in-out">
                  <img
                    src={features1}
                    alt="Icon 6"
                    className="mx-auto h-12 w-12 mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-2">Community</h3>
                  <p className="text-gray-600">
                    We&#39;re community-driven, encouraging all students to
                    review to keep UniPal relevant and responsive to
                    students&#39; needs.
                  </p>
                </div>
              </div>
            </div>
          </section>
          {/*what we offer section*/}
          <section className="bg-yellow-500 py-16">
            <div className="container mx-auto text-center">
              <h2 className="text-4xl font-bold text-white mb-8">
                What We Offer
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
                {/* Service 1: Course and Professor Reviews */}
                <div className="bg-white p-8 m-4 rounded-lg shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl duration-300 ease-in-out">
                  <div className="flex items-center justify-center mb-6">
                    <span className="text-5xl font-bold text-yellow-500">
                      01
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold text-indigo-700 mb-4">
                    Course and Professor Reviews
                  </h3>
                  <p className="text-lg text-gray-600">
                    Share your insights on courses and professors to help fellow
                    students make informed decisions.
                  </p>
                </div>

                {/* Service 3: Community */}
                <div className="bg-white p-8  m-4 rounded-lg shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl duration-300 ease-in-out">
                  <div className="flex items-center justify-center mb-6">
                    <span className="text-5xl font-bold text-yellow-500">
                      03
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold text-indigo-700 mb-4">
                    Community
                  </h3>
                  <p className="text-lg text-gray-600">
                    We’re community-driven, encouraging all students to review
                    to keep UniPal relevant and responsive to students’ needs.
                  </p>
                </div>

                {/* Service 4: Course Reviews */}
                <div className="bg-white p-8  m-4 rounded-lg shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl duration-300 ease-in-out">
                  <div className="flex items-center justify-center mb-6">
                    <span className="text-5xl font-bold text-yellow-500">
                      04
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold text-indigo-700 mb-4">
                    Course Reviews
                  </h3>
                  <p className="text-lg text-gray-600">
                    Students can share and read reviews about courses to help
                    choose the best courses.
                  </p>
                </div>

                {/* Service 5: FAQ */}
                <div className="bg-white p-8  m-4 rounded-lg shadow-lg transition-transform transform hover:scale-105 hover:shadow-xl duration-300 ease-in-out">
                  <div className="flex items-center justify-center mb-6">
                    <span className="text-5xl font-bold text-yellow-500">
                      05
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold text-indigo-700 mb-4">
                    FAQ
                  </h3>
                  <p className="text-lg text-gray-600">
                    Access frequently asked questions to quickly find answers to
                    common university-related queries.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16">
            <div className="container mx-auto text-center">
              <h2 className="text-4xl font-bold text-indigo-700 mb-8">
                Our Feature
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Explore Our Programs: Tailored to Enhance Your University
                Experience
              </p>
              <div className="flex flex-wrap justify-center gap-8">
                {/* Card 1 */}
                <div className="bg-white p-8 rounded-lg shadow-lg w-full sm:w-80">
                  <img
                    src={features4}
                    alt="Rating System"
                    className="mx-auto h-32 w-32 mb-6"
                  />
                  <h3 className="text-xl font-semibold text-indigo-700 mb-4">
                    Course Rating System
                  </h3>
                  <p className="text-lg text-gray-600 mb-4">
                    Pick your courses wisely
                  </p>

                  <Link
                    to="/courses" // This will navigate to the /courses page
                    className="bg-indigo-700 text-white py-2 px-6 rounded-lg hover:bg-indigo-800 inline-block text-center"
                  >
                    EXPLORE
                  </Link>
                </div>

                {/* Card 2 */}
                <div className="bg-white p-8 rounded-lg shadow-lg w-full sm:w-80">
                  <img
                    src={features3}
                    alt="rating system"
                    className="mx-auto h-32 w-32 mb-6"
                  />
                  <h3 className="text-xl font-semibold text-indigo-700 mb-4">
                    Teacher Rating System
                  </h3>
                  <p className="text-lg text-gray-600 mb-4">
                    Choose your teacher wisely
                  </p>
                  <Link
                    to="/teachers" // This will navigate to the /teachers page
                    className="bg-indigo-700 text-white py-2 px-6 rounded-lg hover:bg-indigo-800 inline-block text-center"
                  >
                    EXPLORE
                  </Link>
                </div>

                {/* Card 3 */}
                <div className="bg-white p-8 rounded-lg shadow-lg w-full sm:w-80">
                  <img
                    src={features5}
                    alt="FAQ"
                    className="mx-auto h-32 w-32 mb-6"
                  />
                  <h3 className="text-xl font-semibold text-indigo-700 mb-4">
                    FAQs
                  </h3>
                  <p className="text-lg text-gray-600 mb-4">
                    Frequently Asked Questions
                  </p>
                  <Link
                    to="/faq" // This will navigate to the /faq page
                    className="bg-indigo-700 text-white py-2 px-6 rounded-lg hover:bg-indigo-800 inline-block text-center"
                  >
                    EXPLORE
                  </Link>
                </div>
              </div>
            </div>
          </section>

         
          
        </div>
      </section>
      <Footer /> 
      </> 

    )}
    </div>
  );
};

export default HomePage;