import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; // Import useNavigate for navigation
import { MessageCircle } from "lucide-react"; // Import chat icon from Lucide

const Mentees = () => {
  const navigate = useNavigate(); // Initialize navigation

  // Dummy Data: Incoming Mentee Requests
  const [incomingRequests, setIncomingRequests] = useState([
    { id: 1, name: "Alice Johnson", field: "AI & ML", avatar: "https://via.placeholder.com/50" },
    { id: 2, name: "Bob Smith", field: "Software Engineering", avatar: "https://via.placeholder.com/50" },
  ]);

  // Accepted Mentees
  const [mentees, setMentees] = useState([
    { id: 3, name: "Charlie Brown", field: "Cybersecurity", avatar: "https://via.placeholder.com/50" },
  ]);

  // Accept Mentee Request
  const acceptRequest = (id) => {
    const acceptedMentee = incomingRequests.find((mentee) => mentee.id === id);
    setMentees([...mentees, acceptedMentee]); // Move to accepted mentees
    setIncomingRequests(incomingRequests.filter((mentee) => mentee.id !== id)); // Remove from requests
  };

  // Reject Mentee Request
  const rejectRequest = (id) => {
    setIncomingRequests(incomingRequests.filter((mentee) => mentee.id !== id)); // Remove from requests
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 shadow-lg rounded-lg flex gap-6 ml-64">
      {/* Incoming Requests */}
      <div className="w-1/2">
        <h2 className="text-lg font-bold mb-4 text-gray-800">Incoming Requests</h2>
        {incomingRequests.length > 0 ? (
          incomingRequests.map((mentee) => (
            <motion.div
              key={mentee.id}
              className="flex items-center justify-between bg-gray-100 p-3 rounded-lg mb-2 shadow-sm"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center">
                <img src={mentee.avatar} alt="Avatar" className="w-10 h-10 rounded-full mr-3" />
                <div>
                  <p className="font-medium">{mentee.name}</p>
                  <p className="text-sm text-gray-500">{mentee.field}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => acceptRequest(mentee.id)} className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600">
                  Accept
                </button>
                <button onClick={() => rejectRequest(mentee.id)} className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600">
                  Reject
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <p className="text-gray-500 text-sm">No incoming requests</p>
        )}
      </div>

      {/* Accepted Mentees */}
      <div className="w-1/2">
        <h2 className="text-lg font-bold mb-4 text-gray-800">Your Mentees</h2>
        {mentees.length > 0 ? (
          mentees.map((mentee) => (
            <div key={mentee.id} className="flex items-center bg-blue-100 p-3 rounded-lg mb-2 shadow-sm justify-between">
              <div className="flex items-center">
                <img src={mentee.avatar} alt="Avatar" className="w-10 h-10 rounded-full mr-3" />
                <div>
                  <p className="font-medium">{mentee.name}</p>
                  <p className="text-sm text-gray-600">{mentee.field}</p>
                </div>
              </div>
              {/* Chat Icon */}
              <button 
                onClick={() => navigate(`/messages/${mentee.id}`)} 
                className="text-blue-600 hover:text-blue-800 flex items-center"
              >
                <MessageCircle size={20} className="mr-1" /> Chat
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm">No mentees accepted yet</p>
        )}
      </div>
    </div>
  );
};

export default Mentees;
