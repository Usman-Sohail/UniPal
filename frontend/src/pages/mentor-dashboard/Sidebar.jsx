import { NavLink, Link } from "react-router-dom";
import { LayoutDashboard, MessageSquare, Users, UserCog, ArrowLeft } from "lucide-react";

const NAV_ITEMS = [
  { label: "Overview",      path: "/dashboard-mentor/",           icon: LayoutDashboard, end: true },
  { label: "Messages",      path: "/dashboard-mentor/messages",   icon: MessageSquare },
  { label: "Mentees",       path: "/dashboard-mentor/mentees",    icon: Users },
  { label: "Profile setup", path: "/dashboard-mentor/profileSetup", icon: UserCog },
];

const Sidebar = () => {
  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-surface border-r border-line flex flex-col z-40">
      {/* Branding */}
      <div className="h-[68px] flex items-center gap-3 px-5 border-b border-line shrink-0">
        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center shrink-0">
          <span className="font-display font-semibold text-white text-[13px]">U</span>
        </div>
        <div>
          <p className="font-display font-semibold text-[14px] text-ink leading-none">UniPal</p>
          <p className="text-[11px] text-ink-3 mt-0.5">Mentor portal</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ label, path, icon: Icon, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-colors ${
                isActive
                  ? "bg-accent-soft text-accent"
                  : "text-ink-2 hover:bg-s2 hover:text-ink"
              }`
            }
          >
            <Icon size={16} className="shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-line">
        <Link
          to="/"
          className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13.5px] font-medium text-ink-2 hover:bg-s2 hover:text-ink transition-colors"
        >
          <ArrowLeft size={16} className="shrink-0" />
          Back to main site
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
