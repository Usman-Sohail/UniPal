const Overview = () => {
  const stats = [
    { title: "Total Sessions", value: "28" },
    { title: "Active Mentees", value: "15" },
    { title: "Average Rating", value: "4.8" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="bg-accent text-white rounded-xl px-7 py-6 flex justify-between items-center">
        <div>
          <h2 className="font-display font-semibold text-[24px] leading-tight">
            Welcome back, Mentor!
          </h2>
          <p className="text-white/80 mt-1 text-[14px]">
            Here's a snapshot of your sessions and active mentees.
          </p>
        </div>
      </div>

      {/* Stat tiles */}
      <div className="grid grid-cols-3 gap-5">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-surface border border-line rounded-xl p-6"
          >
            <p className="text-ink-3 text-[13px] mb-1">{stat.title}</p>
            <p className="font-display font-semibold text-[28px] text-ink">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Overview;
