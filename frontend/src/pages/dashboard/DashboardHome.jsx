import { useEffect, useState } from "react";
import axios from "axios";
import { BookOpen, Star, Users } from "lucide-react";

const HomeDashboard = ({ userData: propUserData }) => {
  const [userData, setUserData] = useState(propUserData || null);

  useEffect(() => {
    if (propUserData) return;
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
  }, [propUserData]);

  if (!userData) {
    return <p className="text-ink-2">Loading…</p>;
  }

  const stats = [
    {
      label: "Reviews given",
      value: userData.reviewCount ?? 0,
      icon: Star,
    },
    {
      label: "Books donated",
      value: 0,
      icon: BookOpen,
    },
    {
      label: "Mentors found",
      value: 0,
      icon: Users,
    },
  ];

  return (
    <div>
      {/* Welcome header */}
      <div className="bg-surface border border-line rounded-xl p-6 mb-8 flex items-center gap-4">
        <div className="w-[52px] h-[52px] rounded-full bg-accent-soft flex items-center justify-center text-accent font-display font-semibold text-xl shrink-0">
          {userData.user?.name?.[0]?.toUpperCase() ?? "U"}
        </div>
        <div>
          <h1 className="font-display font-semibold text-[28px] text-ink leading-tight">
            Welcome back, {userData.user?.name}
          </h1>
          <p className="text-ink-2 text-[14.5px] mt-0.5">{userData.user?.email}</p>
        </div>
      </div>

      {/* Stat tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="bg-surface border border-line rounded-xl p-5 flex flex-col gap-3"
          >
            <div className="w-[38px] h-[38px] rounded-[10px] bg-accent-soft text-accent flex items-center justify-center">
              <Icon size={18} />
            </div>
            <div>
              <div className="font-display font-semibold text-[32px] text-ink leading-none">
                {value}
              </div>
              <div className="text-ink-2 text-[13px] mt-1">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <div className="bg-surface border border-line rounded-xl p-6">
        <h2 className="font-display font-semibold text-[19px] text-ink mb-4">
          Quick links
        </h2>
        <div className="flex flex-wrap gap-3">
          {[
            { label: "Browse teachers",   to: "/teachers" },
            { label: "Browse courses",    to: "/courses" },
            { label: "Find a mentor",     to: "/mentorsbrowsing" },
            { label: "Donate a book",     to: "/dashboard/donate-book" },
          ].map(({ label, to }) => (
            <a
              key={to}
              href={to}
              className="bg-surface text-ink border border-line font-semibold px-4 py-2 rounded-lg hover:bg-s2 transition-colors text-[14px]"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeDashboard;
