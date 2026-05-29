import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal, Star } from "lucide-react";
import Navbar from "../../components/Navbar";
import Avatar from "../../components/Avatar";
import Pagination from "../../components/Pagination";
import axios from "axios";

const SKILLS_LIST = [
  "Leadership",
  "Product Management",
  "Career Growth",
  "Product Strategy",
  "Startup",
  "Career",
];

const MentorListing = () => {
  const navigate = useNavigate();
  const [search, setSearch]               = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [mentors, setMentors]             = useState([]);
  const [page, setPage]                   = useState(1);
  const [perPage, setPerPage]             = useState(10);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/mentor-update/all-mentors`)
      .then((res) => setMentors(res.data))
      .catch((err) => console.error("Failed to fetch mentors:", err));
  }, []);

  const handleSkillChange = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const filtered = mentors.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      (m.position || "").toLowerCase().includes(search.toLowerCase()) ||
      (m.company || "").toLowerCase().includes(search.toLowerCase()) ||
      m.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    const matchesSkills =
      selectedSkills.length === 0 ||
      selectedSkills.every((s) => m.skills.includes(s));
    return matchesSearch && matchesSkills;
  });

  const pagedMentors = perPage === "All"
    ? filtered
    : filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-[1180px] mx-auto px-7 py-10">
        {/* Page header */}
        <div className="mb-8">
          <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent mb-2">
            Mentorship
          </p>
          <h1 className="font-display font-semibold text-[36px] text-ink leading-tight">
            Find your mentor
          </h1>
          <p className="text-ink-2 mt-1">
            Connect with professionals who've walked the path you're on.
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-[520px] mb-8">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-3" />
          <input
            type="text"
            placeholder="Search by skill, title or company…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-surface border border-line rounded-lg pl-9 pr-3.5 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft"
          />
        </div>

        <div className="grid grid-cols-[230px_1fr] gap-7 items-start">

          {/* Skills sidebar */}
          <aside className="bg-surface border border-line rounded-xl p-4 sticky top-[88px]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-ink font-semibold text-[14.5px]">
                <SlidersHorizontal size={15} className="text-ink-2" />
                Filter by skill
              </div>
              {selectedSkills.length > 0 && (
                <button
                  onClick={() => setSelectedSkills([])}
                  className="text-[12.5px] text-accent font-semibold hover:underline"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="space-y-1">
              {SKILLS_LIST.map((skill) => (
                <label
                  key={skill}
                  className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg cursor-pointer hover:bg-s2 transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedSkills.includes(skill)}
                    onChange={() => handleSkillChange(skill)}
                    className="accent-[#3C5A86] w-3.5 h-3.5 cursor-pointer"
                  />
                  <span className="text-[13.5px] text-ink-2">{skill}</span>
                </label>
              ))}
            </div>
          </aside>

          {/* Mentor cards */}
          <div className="space-y-4">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-ink-2 text-[15px]">No mentors found.</p>
              </div>
            ) : (
              pagedMentors.map((mentor) => (
                <div
                  key={mentor._id}
                  className="bg-surface border border-line rounded-xl p-5 hover:border-accent-line hover:shadow transition-all"
                >
                  <div className="flex gap-5">
                    {/* Photo */}
                    <Avatar
                      src={mentor.profileImage ? `${import.meta.env.VITE_API_URL}${mentor.profileImage}` : null}
                      name={mentor.name}
                      className="w-[92px] h-[92px] rounded-lg shrink-0 text-[20px]"
                    />

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-display font-semibold text-[20px] text-ink">
                              {mentor.name}
                            </h3>
                            {mentor.rating >= 4 && (
                              <span className="inline-flex items-center text-[12.5px] font-semibold text-accent bg-accent-soft px-2.5 py-0.5 rounded-full">
                                Top mentor
                              </span>
                            )}
                          </div>
                          <p className="text-ink-2 text-[14px] mt-0.5">
                            {mentor.position}
                            {mentor.company ? ` · ${mentor.company}` : ""}
                          </p>
                        </div>

                        {/* Spots */}
                        {mentor.availableSpots > 0 ? (
                          <span className="shrink-0 text-warn text-[13px] font-medium">
                            {mentor.availableSpots} spot{mentor.availableSpots !== 1 ? "s" : ""} open
                          </span>
                        ) : (
                          <span className="shrink-0 text-ink-3 text-[13px]">Fully booked</span>
                        )}
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-1.5 mt-2">
                        <Star size={13} className="text-star fill-star" />
                        <span className="text-ink font-semibold text-[13px]">{mentor.rating}</span>
                        <span className="text-ink-3 text-[13px]">
                          ({mentor.reviews ?? mentor.reviewCount ?? 0} reviews)
                        </span>
                      </div>

                      {/* About snippet */}
                      {mentor.about && (
                        <p className="text-ink-2 text-[14px] mt-2 line-clamp-2">
                          {mentor.about}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Skills */}
                  {mentor.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {mentor.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center text-[12.5px] font-medium text-ink-2 bg-surface border border-line px-2.5 py-1 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* CTA */}
                  <div className="flex justify-end mt-4">
                    <button
                      onClick={() => navigate(`/mentorProfile/${mentor._id}`)}
                      disabled={mentor.availableSpots === 0}
                      className="bg-accent text-white font-semibold px-4 py-2.5 rounded-lg hover:bg-accent-ink transition-colors disabled:opacity-45 disabled:cursor-not-allowed text-[14px]"
                    >
                      View profile
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <Pagination
            total={filtered.length}
            perPage={perPage}
            page={page}
            onPageChange={setPage}
            onPerPageChange={(v) => { setPerPage(v); setPage(1); }}
          />
        </div>
      </div>
    </div>
  );
};

export default MentorListing;
