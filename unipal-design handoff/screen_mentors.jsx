/* Mentors — browse (filter sidebar + cards) + light profile with request modal. */

function MentorCard({ m, go }) {
  return (
    <div className="card pad" style={{ display: "flex", gap: 20 }}>
      <div className="ph avatar sq" style={{ width: 92, height: 92, flexShrink: 0 }}>photo</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 9, flexWrap: "wrap" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20 }}>{m.name}</h3>
              {m.top && <span className="chip accent" style={{ fontSize: 11.5 }}>Top mentor</span>}
            </div>
            <p style={{ fontSize: 14, color: "var(--ink-2)", marginTop: 2 }}>{m.position} · {m.company}</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--star)" }}>
            <Icon name="star" size={15} />
            <span style={{ fontWeight: 600, color: "var(--ink)" }}>{m.rating}</span>
            <span style={{ fontSize: 13, color: "var(--ink-3)" }}>({m.reviews})</span>
          </div>
        </div>
        <p style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.55, margin: "10px 0 12px" }}>{m.about.slice(0, 110)}…</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
          {m.skills.slice(0, 4).map((s) => <span key={s} className="tag">{s}</span>)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, color: m.spots ? "var(--warn)" : "var(--ink-3)", fontWeight: 500 }}>
            {m.spots ? `${m.spots} mentee ${m.spots === 1 ? "spot" : "spots"} open` : "Fully booked"}
          </span>
          <button className="btn sm" disabled={!m.spots} style={!m.spots ? { opacity: .45, cursor: "not-allowed" } : {}}
            onClick={() => go("mentorProfile", { mentor: m })}>View profile</button>
        </div>
      </div>
    </div>
  );
}

function MentorsBrowsing({ go }) {
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState([]);
  const toggle = (s) => setPicked((p) => p.includes(s) ? p.filter((x) => x !== s) : [...p, s]);
  const list = MENTORS.filter((m) => {
    const text = (m.name + m.position + m.company + m.skills.join(" ")).toLowerCase();
    const okQ = text.includes(q.toLowerCase());
    const okS = !picked.length || picked.some((s) => m.skills.includes(s));
    return okQ && okS;
  });
  return (
    <main className="wrap" style={{ padding: "40px 28px 72px" }}>
      <div style={{ marginBottom: 24 }}>
        <div className="eyebrow" style={{ marginBottom: 10 }}>Mentorship</div>
        <h1 className="display" style={{ fontSize: 36 }}>Find a mentor in your field</h1>
        <p className="muted" style={{ fontSize: 15, marginTop: 6 }}>Seniors and working professionals who've been exactly where you are.</p>
      </div>
      <div className="input-search" style={{ maxWidth: 520, marginBottom: 28 }}>
        <Icon name="search" size={18} />
        <input className="input" placeholder="Search by skill, title or company…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "230px 1fr", gap: 28, alignItems: "start" }} className="mentor-layout">
        <aside className="card pad" style={{ position: "sticky", top: 88 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <Icon name="sliders" size={16} style={{ color: "var(--accent)" }} />
            <h3 style={{ fontSize: 15, fontWeight: 600 }}>Filter by skill</h3>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {FILTER_SKILLS.map((s) => (
              <label key={s} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--ink-2)", cursor: "pointer" }}>
                <input type="checkbox" checked={picked.includes(s)} onChange={() => toggle(s)}
                  style={{ width: 16, height: 16, accentColor: "var(--accent)", cursor: "pointer" }} />
                {s}
              </label>
            ))}
          </div>
          {picked.length > 0 && <button className="btn-ghost btn sm" style={{ marginTop: 14, marginLeft: -8 }} onClick={() => setPicked([])}>Clear filters</button>}
        </aside>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {list.length ? list.map((m) => <MentorCard key={m.id} m={m} go={go} />)
            : <EmptyState icon="users" title="No mentors match those filters" sub="Try removing a skill filter or searching something broader." />}
        </div>
      </div>
    </main>
  );
}

function MentorProfile({ go, params }) {
  const m = (params && params.mentor) || MENTORS[0];
  const [modal, setModal] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <main className="wrap" style={{ padding: "28px 28px 72px", maxWidth: 920 }}>
      <button className="btn-ghost btn sm" onClick={() => go("mentors")} style={{ marginLeft: -8, marginBottom: 18 }}>
        <Icon name="chevronRight" size={15} style={{ transform: "rotate(180deg)" }} /> All mentors
      </button>

      <div className="card" style={{ overflow: "hidden" }}>
        {/* light header band — no dark navy */}
        <div style={{ height: 96, background: "var(--accent-soft)", borderBottom: "1px solid var(--accent-line)" }} />
        <div style={{ padding: "0 28px 28px" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 20, marginTop: -42, flexWrap: "wrap" }}>
            <div className="ph avatar" style={{ width: 96, height: 96, border: "3px solid var(--surface)", boxShadow: "var(--sh)" }}>photo</div>
            <div style={{ flex: 1, paddingBottom: 4 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <h1 className="display" style={{ fontSize: 28 }}>{m.name}</h1>
                {m.top && <span className="chip accent">Top mentor</span>}
              </div>
              <p style={{ color: "var(--ink-2)", marginTop: 3 }}>{m.position} · {m.company}</p>
            </div>
            <button className="btn lg" disabled={!m.spots} style={!m.spots ? { opacity: .45, cursor: "not-allowed" } : {}} onClick={() => setModal(true)}>
              Send request
            </button>
          </div>

          <div style={{ display: "flex", gap: 22, flexWrap: "wrap", margin: "22px 0", fontSize: 13.5, color: "var(--ink-2)" }}>
            <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><Icon name="star" size={15} style={{ color: "var(--star)" }} /> {m.rating} ({m.reviews} reviews)</span>
            <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><Icon name="pin" size={15} /> {m.location}</span>
            <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><Icon name="clock" size={15} /> Responds {m.responds}</span>
            {m.website && <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><Icon name="globe" size={15} /> {m.website}</span>}
          </div>

          <hr className="hr" />
          <h3 className="display" style={{ fontSize: 19, margin: "22px 0 10px" }}>About</h3>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--ink-2)" }}>{m.about}</p>

          <h3 className="display" style={{ fontSize: 19, margin: "24px 0 12px" }}>Skills</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>{m.skills.map((s) => <span key={s} className="tag">{s}</span>)}</div>

          <div className="card pad" style={{ background: "var(--surface-2)", marginTop: 26, border: "1px solid var(--line)" }}>
            <h3 className="display" style={{ fontSize: 19, marginBottom: 8 }}>Mentorship plan</h3>
            <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.6, marginBottom: 16 }}>{m.plan}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {m.benefits.map((b) => (
                <div key={b} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14.5 }}>
                  <span style={{ width: 22, height: 22, borderRadius: 999, background: "var(--success-soft)", color: "var(--success)", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Icon name="check" size={13} /></span>
                  {b}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 18, padding: "12px 16px", background: "var(--success-soft)", borderRadius: 10, fontSize: 13.5, color: "var(--success)" }}>
            <Icon name="message" size={16} /> Free chat unlocks once {m.name.split(" ")[0]} accepts your request.
          </div>

          <hr className="hr" style={{ margin: "26px 0 22px" }} />
          <h3 className="display" style={{ fontSize: 19, marginBottom: 16 }}>What mentees say</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {REVIEWS_FOR_MENTOR.map((r, i) => (
              <div key={i} className="card pad" style={{ boxShadow: "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontWeight: 600 }}>{r.name}</span>
                  <span style={{ fontSize: 12.5, color: "var(--ink-3)" }}>{r.when}</span>
                </div>
                <Stars value={r.rating} size={14} />
                <p style={{ fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.55, marginTop: 8 }}>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {modal && (
        <div onClick={() => { setModal(false); setSent(false); }} style={{ position: "fixed", inset: 0, background: "rgba(31,27,23,.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 60, padding: 20 }}>
          <div className="card pad" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 420, width: "100%", padding: 28, boxShadow: "var(--sh-lg)" }}>
            {!sent ? (
              <React.Fragment>
                <h3 className="display" style={{ fontSize: 22, marginBottom: 8 }}>Request {m.name.split(" ")[0]} as your mentor</h3>
                <p style={{ fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.55, marginBottom: 18 }}>Add a short note about what you're hoping to get help with.</p>
                <textarea className="input" rows={4} placeholder="Hi! I'm a 5th-semester CS student hoping to…" style={{ marginBottom: 18, resize: "none" }} />
                <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                  <button className="btn-secondary btn" onClick={() => setModal(false)}>Cancel</button>
                  <button className="btn" onClick={() => setSent(true)}>Send request</button>
                </div>
              </React.Fragment>
            ) : (
              <div style={{ textAlign: "center", padding: "8px 0" }}>
                <span style={{ width: 52, height: 52, borderRadius: 999, background: "var(--success-soft)", color: "var(--success)", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}><Icon name="check" size={26} /></span>
                <h3 className="display" style={{ fontSize: 22, marginBottom: 8 }}>Request sent!</h3>
                <p style={{ fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.55, marginBottom: 18 }}>{m.name.split(" ")[0]} usually responds {m.responds}. We'll email you when they reply.</p>
                <button className="btn btn-block" onClick={() => { setModal(false); setSent(false); }}>Done</button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

Object.assign(window, { MentorsBrowsing, MentorProfile });
