import React, { useState } from "react";
import axios from "axios";

const SubmitCourseReview = () => {
  const [formData, setFormData] = useState({
    courseName: "",
    courseCategory: "",
    ratings: {
      difficulty: 1,
      length: 1,
      materials: 1,
      overall: 1,
    },
    practicalApplications: false,
    realLifeRelevance: false,
    recommendation: false,
    generalReview: "",
    pros: "",
    cons: "",
    semesterOffered: "",
    creditHours: "",
    prerequisites: "",
    program: "",
    tags: "",
  });
  const predefinedTags = ["Easy to Follow",
  "Difficult",
  "Too Much Work",
  "Low Chances of High Grades",
  "High Chances of High Grades",
  "Grading is Strict",
  "Grading is Lenient",
  "Good for Self-Learners",
  "Requires Group Work",
  "Flexible Schedule",
  "High Expectations",
  "Interesting and Engaging",
  "Challenging Concepts",
  "Easy to Get by with Minimal Effort",
  "High Workload, Low Reward",
  "Requires Strong Prerequisites",
  "Great for Career Skills",
  "Too Theoretical",
  "Too Practical",
  "Requires Constant Practice"];
  const [selectedTags, setSelectedTags] = useState([]);
  const handleTagClick = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag)); // Deselect tag
    } else if (selectedTags.length < 3) {
      setSelectedTags([...selectedTags, tag]); // Select tag
    }
  };
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name.includes("ratings")) {
      const ratingField = name.split(".")[1];
      setFormData({
        ...formData,
        ratings: { ...formData.ratings, [ratingField]: Number(value) },
      });
    } else if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token'); // Retrieve the token from localStorage or another source

      if (!token) {
        alert('Authorization token not found. Please log in.');
        return;
      }
      console.log({
        ...formData,
        pros: formData.pros.split(","),
        cons: formData.cons.split(","),
        prerequisites: formData.prerequisites.split(","),
        tags: selectedTags,
      });
      const response = await axios.post(
        "http://localhost:5000/api/courses/submit-review",
        {
          ...formData,
          pros: formData.pros.split(","),
          cons: formData.cons.split(","),
          prerequisites: formData.prerequisites.split(","),
          tags: selectedTags, // Pass selectedTags array directly
        },
        {
          headers: {
            Authorization: `Bearer ${token}` // Add Bearer token to the headers
          }
        }
      );
      alert("Course review submitted successfully!");
      console.log(response.data);
    } catch (error) {
      console.error(error);
      alert("Error submitting course review: " + error.response?.data.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md"
    >
      <h2 className="text-2xl font-bold mb-6">Submit Course Review</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-gray-700 font-medium">Course Name</label>
          <input
            type="text"
            name="courseName"
            value={formData.courseName}
            onChange={handleChange}
            required
            className="mt-1 p-2 w-full border rounded"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium">Course Category</label>
          <input
            type="text"
            name="courseCategory"
            value={formData.courseCategory}
            onChange={handleChange}
            required
            className="mt-1 p-2 w-full border rounded"
          />
        </div>

        {["difficulty", "length", "materials", "overall"].map((rating) => (
          <div key={rating}>
            <label className="block text-gray-700 font-medium capitalize">
              {rating} (1-5)
            </label>
            <input
              type="number"
              name={`ratings.${rating}`}
              value={formData.ratings[rating]}
              onChange={handleChange}
              min="1"
              max="5"
              required
              className="mt-1 p-2 w-full border rounded"
            />
          </div>
        ))}

        <div>
          <label className="block text-gray-700 font-medium">General Review</label>
          <textarea
            name="generalReview"
            value={formData.generalReview}
            onChange={handleChange}
            required
            className="mt-1 p-2 w-full border rounded"
          ></textarea>
        </div>
      </div>

      <div className="mt-6">
        <fieldset className="border p-4 rounded">
          <legend className="text-gray-700 font-medium">Additional Information</legend>
          <div className="grid grid-cols-2 gap-4 mt-2">
            <div>
              <label>
                <input
                  type="checkbox"
                  name="practicalApplications"
                  checked={formData.practicalApplications}
                  onChange={handleChange}
                  className="mr-2"
                />
                Practical Applications
              </label>
            </div>
            <div>
              <label>
                <input
                  type="checkbox"
                  name="realLifeRelevance"
                  checked={formData.realLifeRelevance}
                  onChange={handleChange}
                  className="mr-2"
                />
                Real-Life Relevance
              </label>
            </div>
            <div>
              <label>
                <input
                  type="checkbox"
                  name="recommendation"
                  checked={formData.recommendation}
                  onChange={handleChange}
                  className="mr-2"
                />
                Recommendation
              </label>
            </div>
          </div>
        </fieldset>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-700 font-medium">
            Pros (comma-separated)
          </label>
          <input
            type="text"
            name="pros"
            value={formData.pros}
            onChange={handleChange}
            className="mt-1 p-2 w-full border rounded"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium">
            Cons (comma-separated)
          </label>
          <input
            type="text"
            name="cons"
            value={formData.cons}
            onChange={handleChange}
            className="mt-1 p-2 w-full border rounded"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium">
            Prerequisites (comma-separated)
          </label>
          <input
            type="text"
            name="prerequisites"
            value={formData.prerequisites}
            onChange={handleChange}
            className="mt-1 p-2 w-full border rounded"
          />
        </div>
        <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          Select up to 3 tags
        </h3>
        <div className="flex flex-wrap gap-2">
          {predefinedTags.map((tag, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleTagClick(tag)}
              className={`px-3 py-1 rounded-full border ${
                selectedTags.includes(tag)
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
        {selectedTags.length === 3 && (
          <p className="text-green-600 mt-2">
            You have selected 3 tags.
          </p>
        )}
        {selectedTags.length > 3 && (
          <p className="text-red-600 mt-2">
            You can select up to 3 tags only.
          </p>
        )}
      </div>
        
        <div>
          <label className="block text-gray-700 font-medium">Program</label>
          <input
            type="text"
            name="program"
            value={formData.program}
            onChange={handleChange}
            required
            className="mt-1 p-2 w-full border rounded"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium">
            Semester Offered
          </label>
          <input
            type="text"
            name="semesterOffered"
            value={formData.semesterOffered}
            onChange={handleChange}
            required
            className="mt-1 p-2 w-full border rounded"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium">
            Credit Hours
          </label>
          <input
            type="number"
            name="creditHours"
            value={formData.creditHours}
            onChange={handleChange}
            required
            className="mt-1 p-2 w-full border rounded"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
      >
        Submit
      </button>
    </form>
  );
};

export default SubmitCourseReview;
