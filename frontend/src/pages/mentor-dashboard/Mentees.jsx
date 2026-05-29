import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const INITIAL_REQUESTS = [
  { id: 1, name: "Alice Johnson", field: "AI & ML" },
  { id: 2, name: "Bob Smith",     field: "Software Engineering" },
];

const INITIAL_MENTEES = [
  { id: 3, name: "Charlie Brown", field: "Cybersecurity" },
];

const Avatar = ({ name }) => {
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className="w-9 h-9 rounded-full bg-accent-soft text-accent font-semibold text-[13px] flex items-center justify-center shrink-0">
      {initials}
    </div>
  );
};

const Mentees = () => {
  const navigate = useNavigate();
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [mentees, setMentees]   = useState(INITIAL_MENTEES);

  const accept = (id) => {
    const m = requests.find((r) => r.id === id);
    setMentees((prev) => [...prev, m]);
    setRequests((prev) => prev.filter((r) => r.id !== id));
  };

  const reject = (id) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div>
      <h1 className="font-display font-semibold text-[26px] text-ink mb-6">Mentees</h1>

      <div className="grid grid-cols-2 gap-6">
        {/* Incoming requests */}
        <div>
          <h2 className="font-display font-semibold text-[17px] text-ink mb-3">
            Incoming requests
            {requests.length > 0 && (
              <span className="ml-2 inline-flex items-center text-[12px] font-semibold bg-warn-soft text-warn px-2 py-0.5 rounded-full">
                {requests.length}
              </span>
            )}
          </h2>

          {requests.length === 0 ? (
            <p className="text-ink-3 text-[14px] italic">No pending requests.</p>
          ) : (
            <div className="space-y-2">
              {requests.map((r) => (
                <div
                  key={r.id}
                  className="bg-surface border border-line rounded-xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar name={r.name} />
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold text-ink truncate">{r.name}</p>
                      <p className="text-[12.5px] text-ink-3">{r.field}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => accept(r.id)}
                      className="text-[13px] font-semibold text-success bg-success-soft px-3 py-1.5 rounded-lg hover:opacity-80 transition-opacity"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => reject(r.id)}
                      className="text-[13px] font-semibold text-danger bg-danger-soft px-3 py-1.5 rounded-lg hover:opacity-80 transition-opacity"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Active mentees */}
        <div>
          <h2 className="font-display font-semibold text-[17px] text-ink mb-3">
            Your mentees
          </h2>

          {mentees.length === 0 ? (
            <p className="text-ink-3 text-[14px] italic">No mentees yet.</p>
          ) : (
            <div className="space-y-2">
              {mentees.map((m) => (
                <div
                  key={m.id}
                  className="bg-surface border border-line rounded-xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar name={m.name} />
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold text-ink truncate">{m.name}</p>
                      <p className="text-[12.5px] text-ink-3">{m.field}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/messages/${m.id}`)}
                    className="shrink-0 flex items-center gap-1.5 text-[13px] font-semibold text-accent hover:text-accent-ink transition-colors"
                  >
                    <MessageCircle size={15} />
                    Chat
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Mentees;
