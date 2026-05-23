import { motion } from "framer-motion";
import { FaGraduationCap, FaBell } from "react-icons/fa"; // Ensure all icons are imported

const Overview = () => {
  const profilePic = "https://via.placeholder.com/40";

  return (
    <div className="ml-48 p-6">
      {/* Header Section */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-48 right-0 flex justify-between items-center z-10 bg-white p-4 rounded-lg shadow-md max-w-3xl mx-auto mt-2"
      >
        <input
          type="text"
          placeholder="Search mentees..."
          className="border p-2 rounded w-1/3"
        />
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.2, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaBell className="text-gray-600 text-xl cursor-pointer hover:text-gray-800" />
          </motion.div>

          {/* Profile Section */}
          <div className="relative flex items-center gap-2 cursor-pointer">
            <img
              src={profilePic}
              alt="Profile"
              className="w-10 h-10 rounded-full border shadow"
            />
            <span className="text-gray-800 font-semibold">Mentor Name</span>
          </div>
        </div>
      </motion.header>

      {/* Welcome Section */}
      <motion.section
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="p-6 bg-purple-500 text-white rounded-lg flex justify-between items-center shadow-lg mt-24 max-w-4xl mx-auto h-48"
      >
        <div>
          <h2 className="text-2xl font-bold">Welcome back, Mentor!</h2>
          <p>Manage your mentorship sessions and mentees effectively.</p>
        </div>
        <motion.div whileHover={{ rotate: 10 }}>
          <FaGraduationCap className="text-5xl" />
        </motion.div>
      </motion.section>

      {/* Stats Cards Section */}
      <div className="mt-6 grid grid-cols-3 gap-6 max-w-4xl mx-auto">
        {[
          { title: "Total Sessions", value: 28 },
          { title: "Active Mentees", value: 15 },
          { title: "Average Rating", value: "4.8 ⭐" }
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 * index, duration: 0.5 }}
            className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transform transition duration-300 hover:scale-105"
          >
            <h3 className="text-gray-600">{stat.title}</h3>
            <p className="text-2xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Overview;