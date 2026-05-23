import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

function CourseDetails() {
  const { state } = useLocation();
  const courseName = state?.courseName; // Assuming the courseName is passed in the state

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!courseName) {
      setError("Course name is missing.");
      setLoading(false);
      return;
    }

    const fetchCourseDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/courses/getCourse/${courseName}`);
        console.log("Response from backend:", response.data);
        
        const fetchedCourse = response.data;
       
      // Fallback to an empty array if ratings is not an array
      const ratings = Array.isArray(fetchedCourse.ratings) ? fetchedCourse.ratings : [];

      setCourse({
        ...fetchedCourse,
        ratings: ratings // Ensure ratings is an array
      });
      } catch (err) {
        console.error("Error fetching course details:", err.response?.data || err.message);
        setError("Failed to fetch course details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourseDetails();
  }, [courseName]);

  const handleRateClick = () => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/add-review');
    } else {
      alert('You need to be logged in to add a review.');
      navigate('/login');
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  const data = {
    labels: [
      'Overall Rating',
      'Difficulty',
      'Material Availability',
      'Length',
      'Practical Applications',
      'Real-Life Relevance',
    ],
    datasets: [
      {
        label: 'Ratings',
        data: [
          course.overallRating,
          course.difficultyRating,
          course.materialAvailability,
          course.lengthRating,
          course.practicalApplications,
          course.realLifeRelevance,
        ],
        backgroundColor: '#007bff',
        borderColor: '#0056b3',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      {/* Course Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">{course.courseName}</h1>
        <p className="text-gray-600">Overall Rating: {course.overallRating} / 5</p>
        <p className="text-gray-600">Credit Hours: {course.creditHours}</p>
        <p className="text-gray-600">Offered In: {course.semesterOffered}</p>
        <div className="mt-4 flex space-x-4">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={handleRateClick}
          >
            Rate &rarr;
          </button>
        </div>
      </div>

      {/* Rating Breakdown */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Rating Breakdown</h2>
        <Bar
          data={data}
          options={{
            responsive: true,
            plugins: {
              legend: {
                display: true,
                position: 'top',
              },
              tooltip: {
                enabled: true,
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                max: 5,
                title: {
                  display: true,
                  text: 'Rating (out of 5)',
                },
              },
            },
          }}
        />
      </div>

      {/* Tags */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Top Tags</h2>
        <div className="flex flex-wrap gap-2">
          {course.tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-200 text-gray-800 rounded-full text-sm font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* General Remarks */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">General Remarks</h2>
        <p>{course.generalReview}</p>
      </div>

      {/* Pros and Cons */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Pros</h2>
        <ul className="list-disc ml-5">
          {course.pros.map((pro, index) => (
            <li key={index}>{pro}</li>
          ))}
        </ul>
        <h2 className="text-xl font-semibold text-gray-800 mb-4 mt-6">Cons</h2>
        <ul className="list-disc ml-5">
          {course.cons.map((con, index) => (
            <li key={index}>{con}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default CourseDetails;
