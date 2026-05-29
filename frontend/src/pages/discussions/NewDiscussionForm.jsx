import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import Navbar from "../../components/Navbar";

const NewDiscussionForm = ({ addDiscussion }) => {
  const [title, setTitle]     = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newDiscussion = {
      id: Date.now().toString(),
      title,
      author: "Anonymous",
      createdAt: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      content,
      upvotes: 0,
      downvotes: 0,
      userVote: null,
      tags: [],
      replies: [],
    };
    if (addDiscussion) addDiscussion(newDiscussion);
    setTitle("");
    setContent("");
    navigate("/discussions");
  };

  const inputClass =
    "w-full bg-surface border border-line rounded-lg px-3.5 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft";

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <div className="max-w-[720px] mx-auto px-7 py-10">
        <button
          onClick={() => navigate("/discussions")}
          className="flex items-center gap-1.5 bg-transparent text-ink font-semibold px-3 py-2 rounded-lg hover:bg-s2 transition-colors mb-6 -ml-3"
        >
          <ChevronLeft size={18} />
          Back to forum
        </button>

        <h1 className="font-display font-semibold text-[30px] text-ink mb-6">
          Start a new discussion
        </h1>

        <div className="bg-surface border border-line rounded-xl p-7">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">Title</label>
              <input
                type="text"
                placeholder="What's your question or topic?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">Details</label>
              <textarea
                placeholder="Share more context…"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={6}
                className={`${inputClass} resize-none`}
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => navigate("/discussions")}
                className="bg-surface text-ink border border-line font-semibold px-4 py-2.5 rounded-lg hover:bg-s2 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors"
              >
                Post discussion
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewDiscussionForm;
