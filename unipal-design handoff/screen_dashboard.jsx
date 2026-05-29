/* Student Dashboard , Tailwind-equivalent rewrite of the MUI version.
   Light sidebar (no purple gradient), collapsible on mobile. Internal view state. */

function DashNav({ view, setView, onLogout, items }) {
  return (
    <nav style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
      {items.map((it) => {
        const on = view === it.k;
        return (
          <button key={it.k} onClick={() => setView(it.k)} style={{
            display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 8,
            border: "none", textAlign: "left", fontSize: 14.5, fontWeight: on ? 600 : 500, cursor: "pointer",
            background: on ? "var(--accent-soft)" : "transparent",
            color: on ? "var(--accent)" : "var(--ink-2)",
          }}>
            <Icon name={it.icon} size={18} /> {it.label}
          </button>
        );
      })}
      <div style={{ flex: 1 }} />
      <button onClick={onLogout} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 8, border: "none", background: "transparent", color: "var(--ink-2)", fontSize: 14.5, fontWeight: 500, cursor: "pointer" }}>
        <Icon name="logout" size={18} /> Log out
      </button>
    </nav>
  );
}

function StatTile({ num, label, icon }) {
  return (
    <div className="card pad">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div className="display tnum" style={{ fontSize: 34, fontWeight: 600, lineHeight: 1 }}>{num}</div>
        <span style={{ width: 36, height: 36, borderRadius: 9, background: "var(--accent-soft)", color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name={icon} size={18} /></span>
      </div>
      <div style={{ fontSize: 13.5, color: "var(--ink-2)", marginTop: 10 }}>{label}</div>
    </div>
  );
}

function DashHome({ go }) {
  return (
    <div>
      <h1 className="display" style={{ fontSize: 30, marginBottom: 4 }}>Welcome back, Ali</h1>
      <p className="muted" style={{ marginBottom: 26 }}>Here's what's happening with your contributions.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, marginBottom: 26 }} className="dash-stats">
        <StatTile num="7" label="Reviews written" icon="star" />
        <StatTile num="2" label="Mentors connected" icon="users" />
        <StatTile num="3" label="Books donated" icon="book" />
      </div>
      <div className="card pad">
        <h3 className="display" style={{ fontSize: 19, marginBottom: 4 }}>Recent activity</h3>
        <p className="muted" style={{ fontSize: 13.5, marginBottom: 16 }}>Your latest contributions to the community.</p>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {[
            ["star", "You reviewed Sir Usman Tariq", "2 days ago"],
            ["book", "You donated “Introduction to Algorithms”", "5 days ago"],
            ["users", "Zainab Qureshi accepted your mentorship request", "1 week ago"],
          ].map(([ic, txt, when], i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderTop: i ? "1px solid var(--line-2)" : "none" }}>
              <span style={{ width: 34, height: 34, borderRadius: 999, background: "var(--surface-2)", color: "var(--ink-2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Icon name={ic} size={16} /></span>
              <span style={{ flex: 1, fontSize: 14.5 }}>{txt}</span>
              <span style={{ fontSize: 12.5, color: "var(--ink-3)" }}>{when}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DashProfile() {
  return (
    <div style={{ maxWidth: 560 }}>
      <h1 className="display" style={{ fontSize: 30, marginBottom: 4 }}>Profile</h1>
      <p className="muted" style={{ marginBottom: 26 }}>This is how you appear to mentors and on your reviews.</p>
      <div className="card pad" style={{ padding: 26 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div className="ph avatar" style={{ width: 64, height: 64 }}>AB</div>
          <button className="btn-secondary btn sm">Change photo</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="field"><label>Full name</label><input className="input" defaultValue="Ali Bhatti" /></div>
          <div className="field"><label>Email</label><input className="input" defaultValue="ali.bhatti@nu.edu.pk" /></div>
          <div className="field"><label>Program</label>
            <select className="input"><option>BS Computer Science</option><option>BS Electrical Engineering</option><option>BS Software Engineering</option></select>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <button className="btn">Save changes</button>
            <button className="btn-ghost btn">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Toggle({ on }) {
  const [v, setV] = useState(on);
  return (
    <button onClick={() => setV(!v)} style={{ width: 42, height: 24, borderRadius: 999, border: "none", cursor: "pointer", background: v ? "var(--accent)" : "var(--line)", position: "relative", transition: "background .15s" }}>
      <span style={{ position: "absolute", top: 3, left: v ? 21 : 3, width: 18, height: 18, borderRadius: 999, background: "#fff", transition: "left .15s", boxShadow: "0 1px 2px rgba(0,0,0,.2)" }} />
    </button>
  );
}
function DashSettings() {
  const rows = [
    ["Email me when a mentor replies", true],
    ["Email me about new reviews on my courses", false],
    ["Weekly community digest", true],
  ];
  return (
    <div style={{ maxWidth: 560 }}>
      <h1 className="display" style={{ fontSize: 30, marginBottom: 4 }}>Settings</h1>
      <p className="muted" style={{ marginBottom: 26 }}>Manage notifications and your account.</p>
      <div className="card pad" style={{ padding: 26, marginBottom: 18 }}>
        <h3 className="display" style={{ fontSize: 18, marginBottom: 16 }}>Notifications</h3>
        {rows.map(([l, on], i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderTop: i ? "1px solid var(--line-2)" : "none" }}>
            <span style={{ fontSize: 14.5 }}>{l}</span><Toggle on={on} />
          </div>
        ))}
      </div>
      <div className="card pad" style={{ padding: 26 }}>
        <h3 className="display" style={{ fontSize: 18, marginBottom: 16 }}>Account</h3>
        <div className="field" style={{ marginBottom: 14 }}><label>Change password</label><input className="input" type="password" defaultValue="placeholder" /></div>
        <button className="btn-secondary btn sm">Update password</button>
      </div>
    </div>
  );
}

function DashDonate() {
  return (
    <div style={{ maxWidth: 620 }}>
      <h1 className="display" style={{ fontSize: 30, marginBottom: 4 }}>Donate a book</h1>
      <p className="muted" style={{ marginBottom: 26 }}>List a textbook for another student to pick up , free.</p>
      <div className="card pad" style={{ padding: 26 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="donate-grid">
          <div className="field" style={{ gridColumn: "1 / -1" }}><label>Book title</label><input className="input" placeholder="Introduction to Algorithms" /></div>
          <div className="field"><label>Author</label><input className="input" placeholder="Cormen et al." /></div>
          <div className="field"><label>Condition</label><select className="input"><option>Like new</option><option>Good</option><option>Worn but usable</option></select></div>
          <div className="field"><label>Availability</label><select className="input"><option>Available now</option><option>After finals</option></select></div>
          <div className="field"><label>Preferred contact</label><select className="input"><option>Email</option><option>Phone</option><option>WhatsApp</option></select></div>
          <div className="field"><label>Email</label><input className="input" placeholder="you@nu.edu.pk" /></div>
          <div className="field"><label>Phone (optional)</label><input className="input" placeholder="03xx-xxxxxxx" /></div>
        </div>
        <div style={{ marginTop: 20 }}><button className="btn">List my book</button></div>
      </div>
    </div>
  );
}

function Dashboard({ go, onLogout }) {
  const [view, setView] = useState("home");
  const [open, setOpen] = useState(false);
  const items = [
    { k: "home", label: "Dashboard", icon: "home" },
    { k: "profile", label: "Profile", icon: "user" },
    { k: "settings", label: "Settings", icon: "settings" },
    { k: "donate", label: "Donate a Book", icon: "book" },
  ];
  const body = view === "home" ? <DashHome go={go} /> : view === "profile" ? <DashProfile /> : view === "settings" ? <DashSettings /> : <DashDonate />;
  const sidebar = (
    <div style={{ width: 244, background: "var(--surface)", borderRight: "1px solid var(--line)", padding: "22px 16px", display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ padding: "0 4px 22px" }}><Logo onClick={() => go("home")} /></div>
      <DashNav view={view} setView={(k) => { setView(k); setOpen(false); }} onLogout={onLogout || (() => go("home"))} items={items} />
    </div>
  );
  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 0px)", background: "var(--bg)" }}>
      {/* desktop sidebar */}
      <aside className="dash-side" style={{ position: "sticky", top: 0, height: "100vh", flexShrink: 0 }}>{sidebar}</aside>
      {/* mobile drawer */}
      {open && (
        <div className="dash-drawer" style={{ position: "fixed", inset: 0, zIndex: 50 }}>
          <div onClick={() => setOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(31,27,23,.4)" }} />
          <div style={{ position: "absolute", left: 0, top: 0, height: "100%" }}>{sidebar}</div>
        </div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="dash-topbar" style={{ display: "none", alignItems: "center", gap: 12, padding: "14px 20px", borderBottom: "1px solid var(--line)", background: "var(--surface)" }}>
          <button onClick={() => setOpen(true)} style={{ background: "none", border: "1px solid var(--line)", borderRadius: 8, padding: 7, cursor: "pointer", color: "var(--ink)" }}><Icon name="menu" /></button>
          <Logo size={26} />
        </div>
        <main style={{ padding: "36px 36px 64px", maxWidth: 980 }} className="dash-main">{body}</main>
      </div>
    </div>
  );
}

Object.assign(window, { Dashboard });
