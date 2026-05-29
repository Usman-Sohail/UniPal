import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronUp, ChevronDown, ChevronLeft } from "lucide-react";
import Navbar from "../../components/Navbar";

const DISCUSSIONS = [
  {
    id: "1",
    title: "Best resources for learning React?",
    author: "Alice",
    createdAt: "March 8, 2025",
    content: "What are the best resources to learn React efficiently?",
    upvotes: 10,
    downvotes: 2,
    tags: ["Resources"],
    replies: [
      { id: "r1", author: "Bob",     text: "Check out the official React docs!", upvotes: 3, downvotes: 0 },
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
    tags: ["Career"],
    replies: [
      { id: "r3", author: "Alice", text: "Practice LeetCode and system design!", upvotes: 4, downvotes: 0 },
    ],
  },
];

function VoteControl({ upvotes, downvotes, userVote, onVote }) {
  return (
    <div className="flex flex-col items-center gap-1 shrink-0">
      <button
        onClick={() => onVote("up")}
        className={`p-0.5 rounded transition-colors ${
          userVote === "up" ? "text-accent" : "text-ink-3 hover:text-accent"
        }`}
        aria-label="Upvote"
      >
        <ChevronUp size={20} />
      </button>
      <span className="font-bold tabular-nums text-[14px] text-ink leading-none">
        {upvotes - downvotes}
      </span>
      <button
        onClick={() => onVote("down")}
        className={`p-0.5 rounded transition-colors ${
          userVote === "down" ? "text-danger" : "text-ink-3 hover:text-danger"
        }`}
        aria-label="Downvote"
      >
        <ChevronDown size={20} />
      </button>
    </div>
  );
}

const DiscussionDetail = () => {
  const { id }   = useParams();
  const navigate = useNavigate();
  const discussion = DISCUSSIONS.find((d) => d.id === id);

  const [upvotes, setUpvotes]     = useState(discussion?.upvotes ?? 0);
  const [downvotes, setDownvotes] = useState(discussion?.downvotes ?? 0);
  const [userVote, setUserVote]   = useState(null);
  const [replyText, setReplyText] = useState("");
  const [replies, setReplies]     = useState(discussion?.replies ?? []);

  const handleVote = (dir) => {
    if (dir === "up") {
      if (userVote === "up")  { setUpvotes((v) => v - 1); setUserVote(null); }
      else { setUpvotes((v) => v + 1); if (userVote === "down") setDownvotes((v) => v - 1); setUserVote("up"); }
    } else {
      if (userVote === "down") { setDownvotes((v) => v - 1); setUserVote(null); }
      else { setDownvotes((v) => v + 1); if (userVote === "up") setUpvotes((v) => v - 1); setUserVote("down"); }
    }
  };

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setReplies((prev) => [
      ...prev,
      { id: `r${prev.length + 1}`, author: "You", text: replyText.trim(), upvotes: 0, downvotes: 0 },
    ]);
    setReplyText("");
  };

  if (!discussion) {
    return (
      <div className="min-h-screen bg-bg">
        <Navbar />
        <div className="flex justify-center items-center h-64">
          <p className="text-danger">Discussion not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-[800px] mx-auto px-7 py-10">

        {/* Back */}
        <button
          onClick={() => navigate("/discussions")}
          className="flex items-center gap-1.5 bg-transparent text-ink font-semibold px-3 py-2 rounded-lg hover:bg-s2 transition-colors mb-6 -ml-3"
        >
          <ChevronLeft size={18} />
          All discussions
        </button>

        {/* Thread card */}
        <div className="bg-surface border border-line rounded-xl p-6 mb-5">
          <div className="flex gap-5">
            <VoteControl
              upvotes={upvotes}
              downvotes={downvotes}
              userVote={userVote}
              onVote={handleVote}
            />
            <div className="flex-1 min-w-0">
              {discussion.tags?.length > 0 && (
                <div className="flex gap-1.5 mb-2">
                  {discussion.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center text-[12.5px] font-semibold text-accent bg-accent-soft px-2.5 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <h1 className="font-display font-semibold text-[28px] text-ink leading-tight mb-2">
                {discussion.title}
              </h1>
              <p className="text-[12.5px] text-ink-3 mb-4">
                {discussion.author} · {discussion.createdAt}
              </p>
              <p className="text-ink-2 text-[15px] leading-relaxed">{discussion.content}</p>
            </div>
          </div>
        </div>

        {/* Replies */}
        <h2 className="font-display font-semibold text-[19px] text-ink mb-3">
          {replies.length} {replies.length === 1 ? "reply" : "replies"}
        </h2>

        {replies.length > 0 ? (
          <div className="space-y-3 mb-6">
            {replies.map((reply) => (
              <div
                key={reply.id}
                className="bg-surface border border-line rounded-xl p-4"
              >
                <p className="text-[13px] font-semibold text-ink mb-1">{reply.author}</p>
                <p className="text-ink-2 text-[14px] leading-relaxed">{reply.text}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-ink-3 text-[14px] italic mb-6">No replies yet. Be the first.</p>
        )}

        {/* Reply form */}
        <div className="bg-surface border border-line rounded-xl p-5">
          <h3 className="font-display font-semibold text-[17px] text-ink mb-3">Leave a reply</h3>
          <form onSubmit={handleReplySubmit} className="space-y-3">
            <textarea
              placeholder="Write your reply…"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              rows={3}
              required
              className="w-full bg-surface border border-line rounded-lg px-3.5 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft resize-none"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors"
              >
                Reply
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DiscussionDetail;
