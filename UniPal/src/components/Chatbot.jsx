import React, { useState, useEffect } from "react";
import { FiSend, FiMessageSquare, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    if (isOpen) {
      setMessages([{ text: "Hey there! How can I assist you today? 😊", sender: "bot" }]);
    }
  }, [isOpen]);

  const botResponses = [
    "That sounds interesting! Tell me more. 🤔",
    "I'm here to help! Ask me anything. 🚀",
    "Oh, really? That's cool! 😃",
    "Haha, I see what you did there! 😂",
    "Good question! Let me think... 🤖",
    "That's a great point! What else is on your mind? 💭",
    "I'm just a simple chatbot, but I'm learning every day! 📚"
  ];

  const getBotResponse = (userMessage) => {
    if (userMessage.toLowerCase().includes("hello") || userMessage.toLowerCase().includes("hi")) {
      return "Hello! How's your day going? 😊";
    } else if (userMessage.toLowerCase().includes("how are you")) {
      return "I'm just a bot, but I'm feeling great! What about you? 😃";
    } else if (userMessage.toLowerCase().includes("bye")) {
      return "Goodbye! Have a great day! 👋";
    }
    return botResponses[Math.floor(Math.random() * botResponses.length)];
  };

  const handleSendMessage = () => {
    if (!input.trim()) return;
    const userMessage = input;
    setMessages([...messages, { text: userMessage, sender: "user" }]);
    setInput("");

    // Simulate bot reply
    setTimeout(() => {
      setMessages((prev) => [...prev, { text: getBotResponse(userMessage), sender: "bot" }]);
    }, 1000);
  };

  return (
    <div>
      {/* Floating Chat Button */}
      <motion.div
        className="fixed bottom-5 right-10 bg-gradient-to-r from-blue-500 to-purple-500 text-white p-4 rounded-full shadow-lg cursor-pointer hover:scale-110 transition-transform"
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? <FiX size={24} /> : <FiMessageSquare size={35} />}
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-16 right-5 w-80 bg-white rounded-xl shadow-2xl flex flex-col border border-gray-300 overflow-hidden"
          >
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-4 font-bold text-center flex justify-between items-center">
              <span>🤖 Smart Chatbot</span>
              <FiX className="cursor-pointer" onClick={() => setIsOpen(false)} />
            </div>

            {/* Chat Body */}
            <div className="p-4 h-64 overflow-y-auto flex flex-col space-y-3 bg-gray-100">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className={`p-3 max-w-[75%] rounded-lg shadow-md ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white self-end"
                      : "bg-gray-300 text-gray-800 self-start"
                  }`}
                >
                  {msg.text}
                </motion.div>
              ))}
            </div>

            {/* Chat Footer */}
            <div className="flex p-3 border-t bg-white">
              <input
                type="text"
                placeholder="Type a message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 p-2 border rounded-l-lg focus:outline-none"
              />
              <button
                onClick={handleSendMessage}
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-r-lg hover:opacity-90 transition"
              >
                <FiSend size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;
