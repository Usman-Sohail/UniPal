import { Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import Overview from "./Overview";
import Messages from "./Messages";
import Mentees from "./Mentees";
import ProfileSetup from "./ProfileSetup";

const DashboardMentor = () => {
  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar />
      <main className="ml-64 flex-1 p-8 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/mentees" element={<Mentees />} />
          <Route path="/profileSetup" element={<ProfileSetup />} />
        </Routes>
      </main>
    </div>
  );
};

export default DashboardMentor;
