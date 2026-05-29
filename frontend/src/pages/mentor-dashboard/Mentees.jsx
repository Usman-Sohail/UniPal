import { useEffect, useState } from "react";
import axios from "axios";

const Avatar = ({ name }) => {
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className="w-9 h-9 rounded-full bg-accent-soft text-accent font-semibold text-[13px] flex items-center justify-center shrink-0">
      {initials}
    </div>
  );
};

const Mentees = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState("");
  const [actioning, setActioning] = useState(null); // id of request being acted on

  const token = localStorage.getItem("mentorToken");

  useEffect(() => {
    if (!token) { setLoading(false); return; }
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/mentorship/requests`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setRequests(res.data))
      .catch(() => setError("Failed to load requests."))
      .finally(() => setLoading(false));
  }, [token]);

  const act = async (id, status) => {
    setActioning(id);
    try {
      const { data } = await axios.patch(
        `${import.meta.env.VITE_API_URL}/api/mentorship/request/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: data.status } : r)));
    } catch (err) {
      setError(err.response?.data?.error || "Action failed. Try again.");
    } finally {
      setActioning(null);
    }
  };

  const pending  = requests.filter((r) => r.status === "pending");
  const accepted = requests.filter((r) => r.status === "accepted");

  if (loading) return (
    <div>
      <h1 className="font-display font-semibold text-[26px] text-ink mb-6">Mentees</h1>
      <p className="text-ink-3 text-[14px]">Loading…</p>
    </div>
  );

  return (
    <div>
      <h1 className="font-display font-semibold text-[26px] text-ink mb-6">Mentees</h1>

      {error && (
        <div className="bg-danger-soft border border-danger/20 text-danger text-[13.5px] px-4 py-3 rounded-lg mb-5">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-6">
        {/* Incoming requests */}
        <div>
          <h2 className="font-display font-semibold text-[17px] text-ink mb-3 flex items-center gap-2">
            Incoming requests
            {pending.length > 0 && (
              <span className="inline-flex items-center text-[12px] font-semibold bg-warn-soft text-warn px-2 py-0.5 rounded-full">
                {pending.length}
              </span>
            )}
          </h2>

          {pending.length === 0 ? (
            <p className="text-ink-3 text-[14px] italic">No pending requests.</p>
          ) : (
            <div className="space-y-2">
              {pending.map((r) => (
                <div
                  key={r.id}
                  className="bg-surface border border-line rounded-xl p-4 flex flex-col gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar name={r.student.name} />
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold text-ink truncate">{r.student.name}</p>
                      <p className="text-[12.5px] text-ink-3">{r.student.email}</p>
                    </div>
                    <span className="ml-auto text-[11.5px] text-ink-3 shrink-0">
                      {new Date(r.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  {r.message && (
                    <p className="text-[13px] text-ink-2 bg-bg rounded-lg px-3 py-2 leading-snug">
                      "{r.message}"
                    </p>
                  )}

                  <div className="flex gap-2 self-end">
                    <button
                      disabled={actioning === r.id}
                      onClick={() => act(r.id, "rejected")}
                      className="text-[13px] font-semibold text-danger bg-danger-soft px-3 py-1.5 rounded-lg hover:opacity-80 transition-opacity disabled:opacity-40"
                    >
                      Decline
                    </button>
                    <button
                      disabled={actioning === r.id}
                      onClick={() => act(r.id, "accepted")}
                      className="text-[13px] font-semibold text-success bg-success-soft px-3 py-1.5 rounded-lg hover:opacity-80 transition-opacity disabled:opacity-40"
                    >
                      {actioning === r.id ? "…" : "Accept"}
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

          {accepted.length === 0 ? (
            <p className="text-ink-3 text-[14px] italic">No mentees yet.</p>
          ) : (
            <div className="space-y-2">
              {accepted.map((r) => (
                <div
                  key={r.id}
                  className="bg-surface border border-line rounded-xl p-4 flex items-center gap-3"
                >
                  <Avatar name={r.student.name} />
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold text-ink truncate">{r.student.name}</p>
                    <p className="text-[12.5px] text-ink-3">{r.student.email}</p>
                  </div>
                  <span className="ml-auto text-[11.5px] text-ink-3 shrink-0">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </span>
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
