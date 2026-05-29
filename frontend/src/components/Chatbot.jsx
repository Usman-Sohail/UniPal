import { useState, useEffect, useRef } from "react";
import { Send, MessageSquare, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const Chatbot = () => {
  const [isOpen, setIsOpen]     = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput]       = useState("");
  const [loading, setLoading]   = useState(false);
  const bottomRef               = useRef(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{ role: "assistant", content: "Ask me about teachers, courses, or mentors at FAST-NUCES." }]);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    // history = all previous messages except the opening greeting
    const history = messages
      .filter((m) => m.role !== "assistant" || messages.indexOf(m) !== 0);

    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/chatbot`,
        { message: text, history }
      );
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (err) {
      const errText = err.response?.data?.error || "Something went wrong. Try again.";
      setMessages((prev) => [...prev, { role: "assistant", content: errText }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <div>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="fixed bottom-5 right-10 bg-accent text-white p-4 rounded-full shadow-lg hover:bg-accent-ink transition-colors z-50"
        aria-label="Open chat"
      >
        {isOpen ? <X size={22} /> : <MessageSquare size={22} />}
      </button>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-20 right-5 w-80 bg-surface rounded-xl shadow-lg flex flex-col border border-line overflow-hidden z-50"
          >
            {/* Header */}
            <div className="bg-accent text-white px-4 py-3 flex justify-between items-center">
              <span className="font-semibold text-[14px]">UniPal Assistant</span>
              <button onClick={() => setIsOpen(false)} className="hover:opacity-75 transition-opacity">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="p-4 h-64 overflow-y-auto flex flex-col gap-2 bg-bg">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`px-3 py-2 max-w-[80%] rounded-lg text-[13.5px] leading-snug ${
                    msg.role === "user"
                      ? "bg-accent text-white self-end"
                      : "bg-surface border border-line text-ink self-start"
                  }`}
                >
                  {msg.content}
                </div>
              ))}
              {loading && (
                <div className="bg-surface border border-line text-ink-3 self-start px-3 py-2 rounded-lg text-[13.5px]">
                  Thinking…
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="flex gap-2 p-3 border-t border-line bg-surface">
              <input
                type="text"
                placeholder="Type a message…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
                className="flex-1 bg-bg border border-line rounded-lg px-3 py-2 text-[13.5px] text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft disabled:opacity-50"
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="bg-accent text-white px-3 py-2 rounded-lg hover:bg-accent-ink transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
                aria-label="Send"
              >
                <Send size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;
