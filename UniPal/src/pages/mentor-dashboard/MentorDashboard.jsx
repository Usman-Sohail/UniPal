import { Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import Overview from './Overview';
import Messages from './Messages';
import Mentees from './Mentees';
import ProfileSetup from './ProfileSetup';

const DashboardMentor = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar stays fixed */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1 p-6 bg-gray-100 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/mentees" element={<Mentees />} />
          {/* <Route path="/reviews" element={<Reviews />} /> */}
          {/* <Route path="/settings" element={<Settings />} /> */}
          <Route path="/profileSetup" element={<ProfileSetup />} />
          {/* Add more routes as needed */}

        </Routes>
      </div>
    </div>
  );
};

export default DashboardMentor;
