import { useState } from "react";
import { useNavigate } from "react-router-dom";

// eslint-disable-next-line react/prop-types
const NewDiscussionForm = ({ addDiscussion }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newDiscussion = {
      id: Date.now().toString(), // Unique ID
      title,
      author: "Anonymous", // You can change this later
      createdAt: new Date().toLocaleDateString(),
      content,
      upvotes: 0,
      downvotes: 0,
      replies: [],
    };

    addDiscussion(newDiscussion); // Add the new discussion to the list
    setTitle(""); // Reset the form
    setContent("");

    navigate("/discussions"); // Redirect
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold">Start a New Discussion</h1>
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <input
          type="text"
          placeholder="Discussion Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border rounded-md"
          required
        />
        <textarea
          placeholder="Write your discussion here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-2 border rounded-md"
          rows="4"
          required
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
          Submit
        </button>
      </form>
    </div>
  );
};

export default NewDiscussionForm;
