import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronUp, ChevronDown, MessageCircle } from "lucide-react";
import Navbar from "../../components/Navbar";

const INITIAL_DISCUSSIONS = [
  {
    id: "1",
    title: "Best resources for learning React?",
    author: "Alice",
    createdAt: "March 8, 2025",
    content: "What are the best resources to learn React efficiently?",
    upvotes: 10,
    downvotes: 2,
    userVote: null,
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
    userVote: null,
    tags: ["Career"],
    replies: [
      { id: "r3", author: "Alice", text: "Practice LeetCode and system design!", upvotes: 4, downvotes: 0 },
    ],
  },
];

const daysAgo = (dateStr) => {
  const diff = Math.floor((Date.now() - new Date(dateStr)) / 86400000);
  if (diff === 0) return "today";
  if (diff === 1) return "1 day ago";
  return `${diff} days ago`;
};

const DiscussionForum = () => {
  const navigate = useNavigate();
  const [discussions, setDiscussions] = useState(INITIAL_DISCUSSIONS);
  const [showComposer, setShowComposer] = useState(false);
  const [composerTitle, setComposerTitle]   = useState("");
  const [composerContent, setComposerContent] = useState("");

  const handleVote = (id, dir) => {
    setDiscussions((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        let { upvotes, downvotes, userVote } = d;
        if (dir === "up") {
          if (userVote === "up")  { upvotes--;  userVote = null; }
          else { upvotes++; if (userVote === "down") downvotes--; userVote = "up"; }
        } else {
          if (userVote === "down") { downvotes--; userVote = null; }
          else { downvotes++; if (userVote === "up") upvotes--; userVote = "down"; }
        }
        return { ...d, upvotes, downvotes, userVote };
      })
    );
  };

  const handlePost = (e) => {
    e.preventDefault();
    if (!composerTitle.trim()) return;
    setDiscussions((prev) => [
      {
        id: Date.now().toString(),
        title: composerTitle.trim(),
        author: "You",
        createdAt: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
        content: composerContent.trim(),
        upvotes: 0,
        downvotes: 0,
        userVote: null,
        tags: [],
        replies: [],
      },
      ...prev,
    ]);
    setComposerTitle("");
    setComposerContent("");
    setShowComposer(false);
  };

  const inputClass =
    "w-full bg-surface border border-line rounded-lg px-3.5 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft";

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-[800px] mx-auto px-7 py-10">

        {/* Page header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent mb-2">
              Community
            </p>
            <h1 className="font-display font-semibold text-[36px] text-ink leading-tight">
              Discussion forum
            </h1>
            <p className="text-ink-2 mt-1">Ask questions, share tips, help each other out.</p>
          </div>
          <button
            onClick={() => setShowComposer((v) => !v)}
            className="shrink-0 bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors"
          >
            {showComposer ? "Cancel" : "New post"}
          </button>
        </div>

        {/* Inline composer */}
        {showComposer && (
          <div className="bg-surface border border-line rounded-xl p-5 mb-5">
            <h2 className="font-display font-semibold text-[18px] text-ink mb-4">
              Start a discussion
            </h2>
            <form onSubmit={handlePost} className="space-y-3">
              <input
                type="text"
                placeholder="Title"
                value={composerTitle}
                onChange={(e) => setComposerTitle(e.target.value)}
                required
                className={inputClass}
              />
              <textarea
                placeholder="What's on your mind?"
                value={composerContent}
                onChange={(e) => setComposerContent(e.target.value)}
                rows={4}
                className={inputClass}
              />
              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setShowComposer(false)}
                  className="bg-surface text-ink border border-line font-semibold px-4 py-2.5 rounded-lg hover:bg-s2 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors"
                >
                  Post
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Thread list */}
        <div className="bg-surface border border-line rounded-xl overflow-hidden">
          {discussions.map((d) => (
            <div
              key={d.id}
              className="flex gap-4 p-5 border-t border-line-2 first:border-t-0 hover:bg-s2 cursor-pointer transition-colors"
              onClick={() => navigate(`/discussions/${d.id}`)}
            >
              {/* Vote control */}
              <div
                className="flex flex-col items-center gap-1 shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => handleVote(d.id, "up")}
                  className={`p-0.5 rounded transition-colors ${
                    d.userVote === "up" ? "text-accent" : "text-ink-3 hover:text-accent"
                  }`}
                  aria-label="Upvote"
                >
                  <ChevronUp size={18} />
                </button>
                <span className="font-bold tabular-nums text-[13px] text-ink leading-none">
                  {d.upvotes - d.downvotes}
                </span>
                <button
                  onClick={() => handleVote(d.id, "down")}
                  className={`p-0.5 rounded transition-colors ${
                    d.userVote === "down" ? "text-danger" : "text-ink-3 hover:text-danger"
                  }`}
                  aria-label="Downvote"
                >
                  <ChevronDown size={18} />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                {d.tags.length > 0 && (
                  <div className="flex gap-1.5 mb-1.5">
                    {d.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center text-[12.5px] font-semibold text-accent bg-accent-soft px-2.5 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <h2 className="font-display font-semibold text-[19px] text-ink leading-snug">
                  {d.title}
                </h2>
                <p className="text-ink-2 text-[14px] mt-1 line-clamp-2">{d.content}</p>
                <div className="flex items-center gap-2 mt-2 text-[12.5px] text-ink-3">
                  <span>{d.author}</span>
                  <span>·</span>
                  <span>{daysAgo(d.createdAt)}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <MessageCircle size={12} />
                    {d.replies.length}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DiscussionForum;
