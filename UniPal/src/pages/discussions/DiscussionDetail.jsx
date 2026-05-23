import { useState } from "react";
import { useParams, Link } from "react-router-dom";

const discussions = [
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
];

const DiscussionDetail = () => {
  const { id } = useParams();
  const discussion = discussions.find((d) => d.id === id);

  const [userVote, setUserVote] = useState(null); // 'up' | 'down' | null
  const [upvotes, setUpvotes] = useState(discussion ? discussion.upvotes : 0);
  const [downvotes, setDownvotes] = useState(discussion ? discussion.downvotes : 0);
  const [replyText, setReplyText] = useState("");
  const [replies, setReplies] = useState(discussion ? discussion.replies : []);

  const handleUpvote = () => {
    if (userVote === "up") {
      setUpvotes(upvotes - 1);
      setUserVote(null);
    } else {
      setUpvotes(upvotes + 1);
      if (userVote === "down") setDownvotes(downvotes - 1);
      setUserVote("up");
    }
  };

  const handleDownvote = () => {
    if (userVote === "down") {
      setDownvotes(downvotes - 1);
      setUserVote(null);
    } else {
      setDownvotes(downvotes + 1);
      if (userVote === "up") setUpvotes(upvotes - 1);
      setUserVote("down");
    }
  };

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    const newReply = {
      id: `r${replies.length + 1}`,
      author: "You",
      text: replyText,
      upvotes: 0,
      downvotes: 0,
    };
    setReplies([...replies, newReply]);
    setReplyText("");
  };

  if (!discussion) {
    return <p className="text-center text-red-500 text-lg font-semibold">Discussion not found!</p>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 to-blue-300">
      <div className="max-w-3xl w-full mx-4 p-6 bg-white shadow-2xl rounded-xl">
        {/* Top Back Button */}
        <div className="mb-4">
          <Link
            to="/discussions"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition duration-300"
          >
            ← Back to Discussions
          </Link>
        </div>

        {/* Discussion Title & Details */}
        <h1 className="text-3xl font-bold text-gray-900">{discussion.title}</h1>
        <p className="text-gray-600 mt-1">
          By <span className="font-medium">{discussion.author}</span> | {discussion.createdAt}
        </p>
        <p className="mt-4 text-gray-800 text-lg">{discussion.content}</p>

        {/* Upvote & Downvote Buttons */}
        <div className="flex items-center gap-4 mt-4">
          <button
            onClick={handleUpvote}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg shadow-md transition duration-300 ${
              userVote === "up" ? "bg-green-700" : "bg-green-500 hover:bg-green-600"
            } text-white`}
          >
            👍 {upvotes}
          </button>
          <button
            onClick={handleDownvote}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg shadow-md transition duration-300 ${
              userVote === "down" ? "bg-red-700" : "bg-red-500 hover:bg-red-600"
            } text-white`}
          >
            👎 {downvotes}
          </button>
        </div>

        {/* Replies Section */}
        <h2 className="mt-6 text-2xl font-semibold text-gray-900">Replies</h2>
        <div className="mt-4 space-y-3">
          {replies.length > 0 ? (
            replies.map((reply) => (
              <div key={reply.id} className="bg-gray-100 p-3 rounded-lg shadow-sm">
                <p className="font-semibold text-gray-800">{reply.author}:</p>
                <p className="text-gray-700">{reply.text}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 italic">No replies yet.</p>
          )}
        </div>

        {/* Reply Form */}
        <form onSubmit={handleReplySubmit} className="mt-6">
          <textarea
            placeholder="Write your reply..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows="3"
            required
          />
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg mt-3 shadow-md transition duration-300"
          >
            Reply
          </button>
        </form>
      </div>
    </div>
  );
};

export default DiscussionDetail;
