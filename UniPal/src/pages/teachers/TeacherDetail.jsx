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

function TeacherDetails() {
  const { state } = useLocation();
  const teachername = state?.teacherName; // Assuming the teacherID is passed in the state

  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!teachername) {
      setError("Teacher name is missing.");
      setLoading(false);
      return;
    }

    const fetchTeacherDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/teachers/getTeacherDetails/${teachername}`);
        console.log("Response from backend:", response.data);
        setTeacher({
          name: response.data.name,
          overallRating: response.data.overallRating || 'N/A',
          generalRemarks: response.data.generalRemarks,
          tags: response.data.tags || [],
          takeAgain: response.data.takeAgain,
          ratingDistribution: response.data.ratingDistribution || {},
        });
      } catch (err) {
        console.error("Error fetching teacher details:", err.response?.data || err.message);
        setError("Failed to fetch teacher details. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    
   

    fetchTeacherDetails();
  }, [teachername]);
  const handleRateClick = () => {
    const token = localStorage.getItem('token'); 
    console.log(localStorage.getItem('token'));

    if (token) {
      navigate('/add-review'); 
    } else {
      alert('You need to be logged in to add a review.');
      navigate('/login'); // Redirect to login page
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  // Bar chart data
  const data = {
    labels: Object.keys(teacher.ratingDistribution),
    datasets: [
      {
        label: 'Rating Distribution',
        data: Object.values(teacher.ratingDistribution),
        backgroundColor: '#007bff',
        borderColor: '#0056b3',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      {/* Teacher Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">{teacher.name}</h1>
        <p className="text-gray-600">Overall Rating: {teacher.overallRating} / 5</p>
        <p className="text-green-600 text-lg mt-2">{teacher.takeAgain === 'yes' ? 'Would take again' : 'Would not take again'}</p>
        <div className="mt-4 flex space-x-4">
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={handleRateClick}
          >
            Rate &rarr;
          </button>
        </div>
      </div>

      {/* Rating Distribution */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Rating Distribution</h2>
        <Bar data={data} options={{ responsive: true }} />
      </div>

      {/* Tags */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Professor's Top Tags</h2>
        <div className="flex flex-wrap gap-2">
          {teacher.tags.map((tag, index) => (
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
        <p>{teacher.generalRemarks}</p>
      </div>
    </div>
  );
}

export default TeacherDetails;
