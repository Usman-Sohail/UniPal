/* UniPal shared UI — icons, logo, navbar, footer, rating + state primitives.
   Exports to window for use across screen files. */

const { useState, useEffect, useRef } = React;

/* ---------------- Icons (simple stroke set) ---------------- */
const P = (d, fill) => ({ d, fill });
function Icon({ name, size = 18, stroke = 1.8, style, className }) {
  const paths = {
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
    chevronDown: "M6 9l6 6 6-6",
    chevronRight: "M9 6l6 6-6 6",
    arrowRight: "M5 12h14M13 6l6 6-6 6",
    menu: "M3 6h18M3 12h18M3 18h18",
    x: "M6 6l12 12M18 6L6 18",
    check: "M20 6L9 17l-5-5",
    book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM19 3v16",
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13A4 4 0 0 1 16 11",
    message: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
    settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 8.3 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H2a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 3.6 8.3a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H8a1.65 1.65 0 0 0 1-1.51V2a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V8a1.65 1.65 0 0 0 1.51 1H22a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
    user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    home: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10",
    logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
    pin: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    briefcase: "M20 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",
    clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
    globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z",
    plus: "M12 5v14M5 12h14",
    layout: "M3 3h18v18H3zM3 9h18M9 21V9",
    bookmark: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
    sliders: "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
    gradCap: "M22 10L12 5 2 10l10 5 10-5zM6 12v5c0 1 2.7 3 6 3s6-2 6-3v-5",
    star: "M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z",
  };
  const filled = name === "star";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"} strokeWidth={stroke} strokeLinecap="round"
      strokeLinejoin="round" style={style} className={className} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

/* ---------------- Logo / wordmark ---------------- */
function Logo({ size = 30, onClick, light = false }) {
  return (
    <div onClick={onClick} style={{ display: "flex", alignItems: "center", gap: 10, cursor: onClick ? "pointer" : "default" }}>
      <span style={{
        width: size, height: size, borderRadius: 8, background: "var(--accent)", color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "var(--font-display)", fontWeight: 600, fontSize: size * 0.6, lineHeight: 1,
      }}>U</span>
      <span className="display" style={{ fontWeight: 600, fontSize: size * 0.7, letterSpacing: "-.01em", color: light ? "#fff" : "var(--ink)" }}>UniPal</span>
    </div>
  );
}

/* ---------------- Rating visuals ---------------- */
function Stars({ value = 0, size = 16 }) {
  return (
    <span className="stars" aria-label={value + " out of 5"}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Icon key={n} name="star" size={size} className={n <= Math.round(value) ? "" : "off"} />
      ))}
    </span>
  );
}
function RatingBar({ value = 0, max = 5 }) {
  return <div className="ratebar"><i style={{ width: (value / max) * 100 + "%" }} /></div>;
}

/* ---------------- Navbar ---------------- */
const NAV = [
  { k: "home", label: "Home" },
  { k: "teachers", label: "Teachers" },
  { k: "courses", label: "Courses" },
  { k: "mentors", label: "Mentorship" },
  { k: "faq", label: "FAQ" },
];
function Navbar({ route, go, authed }) {
  const [open, setOpen] = useState(false);
  const isPublic = ["home", "teachers", "courses", "mentors", "faq", "mentorProfile", "teacherDetail"].includes(route);
  const activeKey = route === "mentorProfile" ? "mentors" : route === "teacherDetail" ? "teachers" : route;
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 40, background: "rgba(255,255,255,.86)", backdropFilter: "blur(8px)", borderBottom: "1px solid var(--line)" }}>
      <div className="wrap" style={{ height: 68, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <Logo onClick={() => go("home")} />
        <nav style={{ display: "flex", gap: 30 }} className="nav-center">
          {NAV.map((n) => {
            const on = n.k === activeKey;
            return (
              <a key={n.k} onClick={() => go(n.k)} style={{
                fontSize: 14.5, fontWeight: 500, cursor: "pointer", position: "relative",
                color: on ? "var(--ink)" : "var(--ink-2)", paddingBottom: 4,
              }}>
                {n.label}
                {on && <span style={{ position: "absolute", left: 0, right: 0, bottom: -23, height: 2, background: "var(--accent)" }} />}
              </a>
            );
          })}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }} className="nav-auth">
          {authed ? (
            <button className="btn sm" onClick={() => go("dashboard")}>Dashboard</button>
          ) : (
            <React.Fragment>
              <button className="btn-ghost btn sm" onClick={() => go("login")}>Log in</button>
              <button className="btn sm" onClick={() => go("signup")}>Sign up</button>
            </React.Fragment>
          )}
          <button className="nav-burger" onClick={() => setOpen((o) => !o)} aria-label="Menu"
            style={{ display: "none", background: "none", border: "1px solid var(--line)", borderRadius: 8, padding: 7, color: "var(--ink)" }}>
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>
      {open && (
        <div className="wrap" style={{ paddingBottom: 14, display: "flex", flexDirection: "column", gap: 4 }}>
          {NAV.map((n) => (
            <a key={n.k} onClick={() => { go(n.k); setOpen(false); }}
              style={{ padding: "10px 4px", fontWeight: 500, color: n.k === activeKey ? "var(--accent)" : "var(--ink)" }}>{n.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}

/* ---------------- Footer ---------------- */
function Footer({ go }) {
  return (
    <footer style={{ background: "var(--ink)", color: "#E9E2D8", marginTop: 8 }}>
      <div className="wrap" style={{ padding: "52px 28px 36px", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 40 }} className="foot-grid">
        <div>
          <Logo light />
          <p style={{ marginTop: 16, fontSize: 14.5, lineHeight: 1.6, color: "#B3A998", maxWidth: 300 }}>
            A peer community for FAST-NUCES students. Honest reviews, real mentors, free books — made by students, for students.
          </p>
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", color: "#8A8170", marginBottom: 16 }}>Explore</div>
          {[["Teachers", "teachers"], ["Courses", "courses"], ["Mentorship", "mentors"], ["FAQ", "faq"]].map(([l, k]) => (
            <a key={k} onClick={() => go(k)} style={{ display: "block", fontSize: 14.5, padding: "5px 0", color: "#D8D0C3", cursor: "pointer" }}>{l}</a>
          ))}
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", color: "#8A8170", marginBottom: 16 }}>Contact</div>
          <p style={{ fontSize: 14.5, lineHeight: 1.7, color: "#D8D0C3" }}>
            FAST-NUCES, Block B<br />Faisal Town, Lahore<br />hello@unipal.pk
          </p>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,.08)" }}>
        <div className="wrap" style={{ padding: "18px 28px", display: "flex", justifyContent: "space-between", fontSize: 12.5, color: "#8A8170" }}>
          <span>© 2026 UniPal — a student project</span>
          <span style={{ fontFamily: "var(--font-mono)" }}>Made in Lahore</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Skeleton + Empty ---------------- */
function SkeletonCard() {
  return (
    <div className="card pad">
      <div className="skel" style={{ height: 22, width: "62%", marginBottom: 10 }} />
      <div className="skel" style={{ height: 13, width: "38%", marginBottom: 18 }} />
      <div className="skel" style={{ height: 30, width: "30%", marginBottom: 14 }} />
      <div className="skel" style={{ height: 7, width: "100%", marginBottom: 16 }} />
      <div className="skel" style={{ height: 13, width: "80%" }} />
    </div>
  );
}
function EmptyState({ icon = "search", title, sub }) {
  return (
    <div className="empty">
      <div className="ic"><Icon name={icon} size={24} /></div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--ink)", marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 14.5, maxWidth: 360, margin: "0 auto" }}>{sub}</div>
    </div>
  );
}

Object.assign(window, { Icon, Logo, Stars, RatingBar, Navbar, Footer, SkeletonCard, EmptyState });
