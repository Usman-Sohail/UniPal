import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import NewDiscussionForm from "./NewDiscussionForm";

const DiscussionForum = () => {
  const navigate = useNavigate();
  const [discussions, setDiscussions] = useState([
    {
      id: "1",
      title: "Best resources for learning React?",
      author: "Alice",
      createdAt: "March 8, 2025",
      content: "What are the best resources to learn React efficiently?",
      upvotes: 10,
      downvotes: 2,
      replies: [
        { id: "r1", author: "Bob", text: "Check out the official React docs!", upvotes: 3, downvotes: 0 },
        { id: "r2", author: "Charlie", text: "I found Udemy courses really helpful.", upvotes: 2, downvotes: 1 },
      ],
    },
    {
      id: "2",
      title: "How to prepare for software engineering internships?",
      author: "Bob",
      createdAt: "March 7, 2025",
      content: "Any tips for preparing for software engineering internships?",
      upvotes: 5,
      downvotes: 1,
      replies: [{ id: "r3", author: "Alice", text: "Practice LeetCode and system design!", upvotes: 4, downvotes: 0 }],
    },
  ]);

  // Function to add a new discussion
  const addDiscussion = (newDiscussion) => {
    setDiscussions((prevDiscussions) => [newDiscussion, ...prevDiscussions]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-blue-300 to-blue-400 p-6 relative">
      
      {/* Back to Home Button */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-4 left-4 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition duration-300 shadow-md"
      >
        ← Back to Home
      </button>

      {/* Title */}
      <h1 className="text-4xl font-extrabold text-gray-900 mb-6 drop-shadow-md">💬 Discussion Forum</h1>

      {/* New Discussion Form */}
      <div className="w-full max-w-3xl bg-white p-6 rounded-xl shadow-md border border-gray-300">
        <NewDiscussionForm addDiscussion={addDiscussion} />
      </div>

      {/* Discussions List */}
      <div className="w-full max-w-3xl mt-6 space-y-6">
        {discussions.map((discussion) => (
          <div
            key={discussion.id}
            className="p-6 bg-white rounded-xl shadow-md transition-transform transform hover:scale-105 border border-gray-300"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-1">{discussion.title}</h2>
            <p className="text-gray-500 text-sm mb-3">
              By <span className="font-medium text-gray-700">{discussion.author}</span> | {discussion.createdAt}
            </p>
            <p className="text-gray-700 mb-4">{discussion.content}</p>
            <Link
              to={`/discussions/${discussion.id}`}
              className="inline-block px-4 py-2 text-white bg-blue-500 hover:bg-blue-600 rounded-lg shadow-md transition duration-300"
            >
              View Discussion →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiscussionForum;
