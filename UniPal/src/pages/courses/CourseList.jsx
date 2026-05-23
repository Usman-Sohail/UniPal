import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './course.css'; // Adjust the styles accordingly
import logo from '../../assets/unipallogo.svg';
import { Link, useNavigate } from 'react-router-dom';

function CourseList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [courses, setCourses] = useState([]); // Store course data
  const navigate = useNavigate();

  // Function to generate dummy courses
  const generateDummyCourses = () => {
    return [
      {
        courseName: "Web Programming",
        overallRating: 5,
        totalRatings: 2,
        recommendedBy: 2,
      },
      {
        courseName: "SMD",
        overallRating: 4.3,
        totalRatings: 2,
        recommendedBy: 2,
      },
      {
        courseName: "Software Testing",
        overallRating: 4.5,
        totalRatings: 2,
        recommendedBy: 1,
      },
      {
        courseName: "Data Science",
        overallRating: 3,
        totalRatings: 1,
        recommendedBy: 0,
      },
      {
        courseName: "Data Structures and Algorithms",
        overallRating: 3.3,
        totalRatings: 2,
        recommendedBy: 0,
      },
    ];
  };

  useEffect(() => {
    // If API request is needed, use axios to fetch courses
    // Commenting out the API call for now to use dummy data
    // axios.get('http://localhost:5000/api/courses/getAllCourseReviews')
    //   .then((response) => {
    //     if (Array.isArray(response.data)) {
    //       setCourses(response.data);
    //     } else {
    //       console.error('Courses data is not in the correct format');
    //     }
    //   })
    //   .catch((error) => console.error('Error fetching courses:', error));

    // Use dummy data
    setCourses(generateDummyCourses());
  }, []);

  // Filter courses based on search query
  const filteredCourses = courses.filter((course) =>
    course.courseName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCardClick = (course) => {
    navigate('/course-details', { state: { courseName: course.courseName } });
    console.log("Navigated to course details for:", course.courseName); // Now the log will happen after navigation
  };

  return (
    <div className="bg-gradient-to-b from-blue-100 to-white py-10 min-h-screen relative">
      {/* Logo and Text */}
      <div className="absolute top-4 left-4 flex items-center gap-2">
        <img src={logo} alt="Logo" className="h-8 w-auto sm:h-10 mb-10 lg:h-12" />
        <span className="mt-5 text-xl sm:text-2xl mb-10 lg:text-3xl font-bold text-black-700">Unipal</span>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-2xl sm:text-3xl mt-10 lg:text-4xl font-extrabold text-blue-700 text-center mb-12">
          Course Reviews
        </h1>
        {/* Search Bar and Add Review Button */}
        <div className="mb-8 flex justify-center gap-4">
          <input
            type="text"
            placeholder="Search for a course..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full max-w-md rounded-full px-6 py-3 text-gray-800 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <div className="absolute top-10 right-5">
            <Link
              to="/add-review-course"
              className="bg-blue-600 text-white font-bold px-4 py-2 sm:px-6 sm:py-3 lg:px-8 lg:py-4 rounded-full shadow-md hover:bg-green-700 transition-colors duration-300"
            >
              Add Review
            </Link>
          </div>
        </div>

        {/* Course Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course, index) => (
              <div
                key={index}
                className="bg-white shadow-xl rounded-lg p-6 border border-blue-200 hover:scale-105 transform transition-transform duration-300 cursor-pointer"
                onClick={() => handleCardClick(course)}
              >
                <h2 className="text-lg sm:text-xl font-bold text-blue-700 mb-2">{course.courseName}</h2>
                <p className="text-sm sm:text-base text-gray-600 mb-2">
                  Overall Rating: <span className="font-bold">{course.overallRating}</span>
                </p>
                <p className="text-sm sm:text-base text-gray-600 mb-2">
                  Rated By: <span className="font-bold">{course.totalRatings} people</span>
                </p>
                <p className="text-sm sm:text-base text-gray-600 mb-2">
                  Recommended By: <span className="font-bold">{course.recommendedBy} people</span>
                </p>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-600">No courses found for "{searchQuery}"</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseList;
