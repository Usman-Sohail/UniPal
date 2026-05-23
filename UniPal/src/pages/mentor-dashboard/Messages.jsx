import { useState } from "react";
import { motion } from "framer-motion";
import { FaUserCircle, FaPaperPlane } from "react-icons/fa";

const Messages = () => {
  const contacts = [
    { id: 1, name: "Alice Johnson", lastMessage: "See you tomorrow!", avatar: "https://via.placeholder.com/50" },
    { id: 2, name: "Bob Smith", lastMessage: "Got it, thanks!", avatar: "https://via.placeholder.com/50" },
    { id: 3, name: "Charlie Brown", lastMessage: "Let’s discuss later.", avatar: "https://via.placeholder.com/50" }
  ];

  const [selectedContact, setSelectedContact] = useState(contacts[0]);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello, how are you?", sender: "me" },
    { id: 2, text: "I’m good! How about you?", sender: "them" },
    { id: 3, text: "Doing great, thanks!", sender: "me" }
  ]);
  const [newMessage, setNewMessage] = useState("");

  const sendMessage = () => {
    if (newMessage.trim() !== "") {
      setMessages([...messages, { id: messages.length + 1, text: newMessage, sender: "me" }]);
      setNewMessage("");
    }
  };

  return (
    <div className="flex  h-[500px] bg-gray-100 ml-64">
      {/* Sidebar (Fixed width: 1/4 of screen) */}
      <div className="w-1/4 bg-white p-4 border-r shadow-lg overflow-y-auto">
        <h2 className="text-lg font-bold mb-4 text-gray-700">Chats</h2>
        {contacts.map((contact) => (
          <motion.div
            key={contact.id}
            className={`flex items-center p-3 rounded cursor-pointer transition ${
              selectedContact.id === contact.id ? "bg-purple-200" : "hover:bg-gray-200"
            }`}
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelectedContact(contact)}
          >
            <img src={contact.avatar} alt="Avatar" className="w-10 h-10 rounded-full mr-3" />
            <div>
              <p className="font-medium text-gray-800">{contact.name}</p>
              <p className="text-sm text-gray-500">{contact.lastMessage}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Chat Window (Remaining 3/4 of screen) */}
      <div className="w-3/4 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white p-4 flex items-center border-b shadow-md">
          <FaUserCircle className="text-2xl text-gray-600 mr-2" />
          <h2 className="text-lg font-bold text-gray-700">{selectedContact.name}</h2>
        </div>

        {/* Messages Area */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: msg.sender === "me" ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`max-w-xs p-3 rounded-lg shadow-md ${
                msg.sender === "me"
                  ? "bg-purple-500 text-white self-end"
                  : "bg-gray-300 text-gray-800 self-start"
              }`}
            >
              {msg.text}
            </motion.div>
          ))}
        </div>

        {/* Message Input Box */}
        <div className="p-4 bg-white border-t flex items-center shadow-lg">
          <input
            type="text"
            className="flex-1 border rounded-full p-2 px-4 focus:outline-none"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={sendMessage}
            className="ml-3 bg-purple-500 text-white p-2 rounded-full hover:bg-purple-600 transition"
          >
            <FaPaperPlane />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default Messages;