import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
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

function TeacherReviewForm() {
  const [teacherName, setTeacherName] = useState('');
  const [ratings, setRatings] = useState({
    markingStyle: 1,
    gradingAspect: 1,
    teachingMethodology: 1,
    studentEngagement: 1,
    clarityOfExplanation: 1,
    timelinessOfFeedback: 1,
    classroomEnvironment: 1,
  });
  const [overallRating, setOverallRating] = useState(null);
  const [generalRemarks, setGeneralRemarks] = useState('');
  const [error, setError] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [takeAgain, setTakeAgain] = useState('');

  const teachers = [ { id: '1', name: 'John Doe' },
    { id: '2', name: 'Jane Smith' },
    { id: '3', name: 'Mark Johnson' },
    { id: '4', name: 'Junaid Hassan' },
    { id: '5', name: 'Mam Anoosha' },
    { id: '6', name: 'Saif Ullah Tanvir' },
  ];
    const [teacherId, setTeacherId] = useState('');
  const tags = [
    'Tough Grader',
    'Get Ready To Read',
    'Participation Matters',
    'Extra Credit',
    'Group Projects',
    'Amazing Lectures',
    'Clear Grading Criteria',
    'Gives Good Feedback',
    'Inspirational',
    'Lots Of Homework',
    'Hilarious',
    'Beware Of Pop Quizzes',
    'So Many Papers',
    'Caring',
    'Respected',
    'Lecture Heavy',
    'Test Heavy',
    'Graded By Few Things',
    'Accessible Outside Class',
    'Online Savvy',
  ];

  const categoryWeights = {
    markingStyle: 0.15,
    gradingAspect: 0.15,
    teachingMethodology: 0.15,
    studentEngagement: 0.15,
    clarityOfExplanation: 0.2,
    timelinessOfFeedback: 0.1,
    classroomEnvironment: 0.1,
  };

  useEffect(() => {
    const totalRating = Object.keys(ratings).reduce(
      (sum, key) => sum + ratings[key] * categoryWeights[key],
      0
    );
    setOverallRating(totalRating.toFixed(2));
  }, [ratings]);

  const handleRatingChange = (e, key) => {
    const value = Number(e.target.value);
    if (value < 1 || value > 5) {
      setError('Ratings must be between 1 and 5.');
      return;
    }
    setError('');
    setRatings({ ...ratings, [key]: value });
  };

  const handleTagClick = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else if (selectedTags.length < 3) {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (error) {
      alert('Please fix the errors before submitting.');
      return;
    }

    const reviewData = { 
      teacherName,
      ratings,
      overallRating,
      generalRemarks,
      selectedTags,
      takeAgain,
    };
    const token = localStorage.getItem('token'); // Ensure this is the correct key name
console.log("data being sent",reviewData);
if (token) {
  axios.post('http://localhost:5000/api/teachers/submit-review', reviewData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  
  .then(response => {
    console.log('Review submitted:', response.data);
  })
  .catch(error => {
    console.error('Error Response:', error.response);
  });
} else {
  console.error('No token found!');
}}

  const data = {
    labels: [
      'Marking Style',
      'Grading Aspect',
      'Teaching Methodology',
      'Student Engagement',
      'Clarity of Explanation',
      'Timeliness of Feedback',
      'Classroom Environment',
    ],
    datasets: [
      {
        label: 'Teacher Ratings',
        data: Object.values(ratings),
        backgroundColor: '#4caf50',
        borderColor: '#388e3c',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 py-6 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white p-6 rounded-md shadow-md space-y-6"
      >
        <h2 className="text-2xl font-semibold text-center text-blue-700">
          Teacher Review Form
        </h2>

        {error && <p className="text-red-500 text-center">{error}</p>}

        <div>
        <label htmlFor="teacherName">Teacher Name</label>
<select
  id="teacherName"
  value={teacherName}
  onChange={(e) => setTeacherName(e.target.value)} 
  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
>
  <option value="">Select a teacher</option>
  {teachers.map((teacher, index) => (
    <option key={index} value={teacher.name}>
      {teacher.name}
    </option>
  ))}
</select>
    
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Rate the Following (1-5)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.keys(ratings).map((key, index) => (
              <div key={index}>
                <label
                  htmlFor={key}
                  className="block text-sm font-medium text-gray-700"
                >
                  {key.replace(/([A-Z])/g, ' $1')}
                </label>
                <input
                  type="number"
                  id={key}
                  min="1"
                  max="5"
                  value={ratings[key]}
                  onChange={(e) => handleRatingChange(e, key)}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Would you take this course again with this teacher?
          </label>
          <div className="flex items-center space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="takeAgain"
                value="yes"
                onChange={() => setTakeAgain('yes')}
                className="mr-2"
              />
              Yes
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="takeAgain"
                value="no"
                onChange={() => setTakeAgain('no')}
                className="mr-2"
              />
              No
            </label>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Select up to 3 tags
          </h3>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleTagClick(tag)}
                className={`px-3 py-1 rounded-full border ${
                  selectedTags.includes(tag)
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="generalRemarks"
            className="block text-sm font-bold text-black-700"
          >
            General Remarks
          </label>
          <textarea
            id="generalRemarks"
            rows="4"
            value={generalRemarks}
            onChange={(e) => setGeneralRemarks(e.target.value)}
            className="w-full  mt-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Discuss the professor's professional abilities including teaching style and ability to convey the material clearly"
          />
        </div>

        <div className="text-center">
          {overallRating && (
            <p className="text-lg font-semibold">Overall Rating: {overallRating}</p>
          )}
          <div className="mt-4">
            <Bar data={data} options={{ responsive: true }} />
          </div>
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="w-full md:w-1/2 py-2 px-4 text-white bg-blue-600 rounded-md shadow-sm hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default TeacherReviewForm;
