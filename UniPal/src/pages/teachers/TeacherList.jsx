import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './teacher.css';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';

function TeacherList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [teacherStats, setTeacherStats] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/teachers/getAllreviews')
      .then((response) => {
        console.log('Response data:', response.data);
        if (Array.isArray(response.data.teacherStats)) {
          setTeacherStats(response.data.teacherStats);
        } else {
          console.error('Teacher stats are not in the correct format');
        }
      })
      .catch((error) => console.error('Error fetching teachers:', error));
  }, []);

  const filteredTeachers = teacherStats.filter((teacher) =>
    teacher.teacherName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCardClick = (teacher) => {
    console.log('Teacher:', teacher);
    console.log('Teacher name:', teacher.teacherId);
    navigate('/teacher-details', { state: { teacherName: teacher.teacherName } });
  };

  return (
    <div className="bg-gradient-to-b from-blue-100 to-white  min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 mt-6">
        {/* Search Bar */}
        <div className="flex justify-center mb-6">
          <input
            type="text"
            placeholder="Search for a teacher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full max-w-md rounded-full px-6 py-3 text-gray-800 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        
        {/* Add Review Button */}
        <div className="flex justify-end mb-6">
          <Link
            to="/add-review"
            className="bg-blue-600 text-white font-bold px-6 py-3 rounded-full shadow-md hover:bg-green-700 transition-colors duration-300"
          >
            Add Review
          </Link>
        </div>

        {/* Teacher Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTeachers.length > 0 ? (
            filteredTeachers.map((teacher, index) => (
              <div
                key={index}
                className="bg-white shadow-xl rounded-lg p-6 border border-blue-200 hover:scale-105 transform transition-transform duration-300 cursor-pointer"
                onClick={() => handleCardClick(teacher)}
              >
                <h2 className="text-xl font-bold text-blue-700 mb-2">{teacher.teacherName}</h2>
                <p className="text-gray-600 mb-2">
                  Overall Rating: <span className="font-bold">{teacher.overallRating}</span>
                </p>
                <p className="text-gray-600 mb-2">
                  Rated By: <span className="font-bold">{teacher.totalReviews} people</span>
                </p>
                <p className="text-gray-600 mb-2">
                  Recommended By: <span className="font-bold text-green-600">{teacher.recommendationPercentage}%</span>
                </p>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-600">No teachers found for "{searchQuery}"</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default TeacherList;