import { useEffect, useState } from "react";
import { NavLink, Link, Route, Routes, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  LayoutDashboard,
  User,
  Settings,
  BookOpen,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import HomeDashboard from "./DashboardHome";
import Profile from "./Profile";
import SettingsPage from "./Settings";
import DonateBook from "./DonateBook";

const NAV_ITEMS = [
  { to: "/dashboard",              label: "Dashboard",    icon: LayoutDashboard, end: true },
  { to: "/dashboard/profile",      label: "Profile",      icon: User },
  { to: "/dashboard/settings",     label: "Settings",     icon: Settings },
  { to: "/dashboard/donate-book",  label: "Donate a Book",icon: BookOpen },
];

const navItemClass = ({ isActive }) =>
  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14.5px] font-medium transition-colors cursor-pointer ${
    isActive
      ? "bg-accent-soft text-accent font-semibold"
      : "text-ink-2 hover:bg-s2 hover:text-ink"
  }`;

const Sidebar = ({ onNavClick, onLogout }) => (
  <div className="flex flex-col h-full p-4">
    {/* Logo */}
    <Link to="/" className="flex items-center gap-2.5 px-1 mb-6">
      <div className="w-[30px] h-[30px] rounded-lg bg-accent flex items-center justify-center text-white font-display font-semibold text-lg shrink-0">
        U
      </div>
      <span className="font-display font-semibold text-ink text-xl">UniPal</span>
    </Link>

    {/* Nav */}
    <nav className="flex flex-col gap-1 flex-1">
      {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink key={to} to={to} end={end} className={navItemClass} onClick={onNavClick}>
          <Icon size={18} />
          {label}
        </NavLink>
      ))}
    </nav>

    {/* Logout */}
    <button
      onClick={onLogout}
      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14.5px] font-medium text-ink-2 hover:bg-s2 hover:text-ink transition-colors"
    >
      <LogOut size={18} />
      Logout
    </button>
  </div>
);

const Dashboard = () => {
  const [userData, setUserData]   = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/dashboard/dashboard_data`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setUserData(response.data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
    fetchUserData();
  }, [navigate]);

  if (!userData) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <p className="text-ink-2">Loading…</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-bg">

      {/* Fixed sidebar — desktop */}
      <aside className="hidden md:flex flex-col w-[244px] shrink-0 bg-surface border-r border-line h-screen sticky top-0">
        <Sidebar onLogout={handleLogout} />
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-surface border-b border-line h-14 flex items-center px-5 gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-lg hover:bg-s2 transition-colors text-ink"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <span className="font-display font-semibold text-ink">Dashboard</span>
      </div>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 bg-ink/30 z-40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="md:hidden fixed top-0 left-0 h-full w-[244px] bg-surface border-r border-line z-50 flex flex-col">
            <div className="flex items-center justify-end p-3 border-b border-line">
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-lg hover:bg-s2 transition-colors text-ink"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>
            <Sidebar
              onNavClick={() => setMobileOpen(false)}
              onLogout={handleLogout}
            />
          </aside>
        </>
      )}

      {/* Main content */}
      <main className="flex-1 min-w-0 p-8 md:p-9 mt-14 md:mt-0">
        <Routes>
          <Route path="/"             element={<HomeDashboard userData={userData} />} />
          <Route path="/profile"      element={<Profile />} />
          <Route path="/settings"     element={<SettingsPage />} />
          <Route path="/donate-book"  element={<DonateBook />} />
        </Routes>
      </main>
    </div>
  );
};

export default Dashboard;
