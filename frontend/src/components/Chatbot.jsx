import { useState, useEffect } from "react";
import { Send, MessageSquare, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    if (isOpen) {
      setMessages([{ text: "Ask me about teachers, courses, or mentors at FAST-NUCES.", sender: "bot" }]);
    }
  }, [isOpen]);

  const botResponses = [
    "That sounds interesting! Tell me more.",
    "Try asking about a specific teacher or course.",
    "Good question! Let me think…",
    "That's a great point! What else is on your mind?",
    "I'm just a simple chatbot, but I'm learning every day!",
  ];

  const getBotResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();
    if (msg.includes("hello") || msg.includes("hi")) return "Hello! How's your day going?";
    if (msg.includes("how are you")) return "I'm just a bot, but I'm feeling great! What about you?";
    if (msg.includes("bye")) return "Goodbye! Have a great day!";
    return botResponses[Math.floor(Math.random() * botResponses.length)];
  };

  const handleSendMessage = () => {
    if (!input.trim()) return;
    const userMessage = input;
    setMessages((prev) => [...prev, { text: userMessage, sender: "user" }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [...prev, { text: getBotResponse(userMessage), sender: "bot" }]);
    }, 800);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSendMessage();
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
                    msg.sender === "user"
                      ? "bg-accent text-white self-end"
                      : "bg-surface border border-line text-ink self-start"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="flex gap-2 p-3 border-t border-line bg-surface">
              <input
                type="text"
                placeholder="Type a message…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-bg border border-line rounded-lg px-3 py-2 text-[13.5px] text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft"
              />
              <button
                onClick={handleSendMessage}
                className="bg-accent text-white px-3 py-2 rounded-lg hover:bg-accent-ink transition-colors"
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
