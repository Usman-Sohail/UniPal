import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const links = [
    { name: "📊 Overview", path: "/dashboard-mentor/" },
    { name: "📅 Messages", path: "/dashboard-mentor/messages" },
    { name: "👥 Mentees List", path: "/dashboard-mentor/mentees" },
    { name: "📝 Reviews", path: "/dashboard-mentor/reviews" },
    { name: "🙎🏻‍♂️ Profile Setup", path: "/dashboard-mentor/profileSetup" },
    { name: "⚙️ Settings", path: "/dashboard-mentor/settings" },
  ];

  return (
    <motion.aside
      initial={{ x: -250, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-1/5 bg-purple-600 p-5 text-white flex flex-col fixed h-full"
    >
      <div className="text-xl font-bold flex items-center gap-2">
        Mentor Dashboard
      </div>
      <nav className="mt-5 space-y-3">
        {links.map((link, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.1 }}
            className="block p-2 rounded hover:bg-purple-700 transition-all"
          >
            <Link to={link.path} className="text-white">{link.name}</Link>
          </motion.div>
        ))}
      </nav>
    </motion.aside>
  );
};

export default Sidebar;
