/* App — router, public shell (navbar+footer), FAQ, and the prototype jump-menu. */

const { useState: useS } = React;

/* simple FAQ accordion (navbar links here) */
function FAQ() {
  const qa = [
    ["Is UniPal free?", "Yes — completely free for students and mentors. It's a student project, not a business."],
    ["Are reviews anonymous?", "Your reviews show your program and year, but never your name. Mentors only see your name once you connect."],
    ["Who can become a mentor?", "Final-year students and working professionals. Sign up as a mentor and fill out your profile to get listed."],
    ["How does the book exchange work?", "List a textbook you're done with, or browse what others have donated. You arrange pickup directly — no fees."],
    ["Is this affiliated with FAST-NUCES?", "No. UniPal is built by students, for students. It's independent and community-run."],
  ];
  const [open, setOpen] = useS(0);
  return (
    <main className="wrap" style={{ padding: "48px 28px 80px", maxWidth: 760 }}>
      <div className="eyebrow" style={{ marginBottom: 12 }}>Help</div>
      <h1 className="display" style={{ fontSize: 40, marginBottom: 30 }}>Frequently asked</h1>
      <div className="card" style={{ overflow: "hidden" }}>
        {qa.map(([q, a], i) => {
          const on = open === i;
          return (
            <div key={i} style={{ borderTop: i ? "1px solid var(--line-2)" : "none" }}>
              <button onClick={() => setOpen(on ? -1 : i)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, padding: "20px 24px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
                <span style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "var(--ink)" }}>{q}</span>
                <Icon name="chevronDown" size={18} style={{ color: "var(--ink-3)", transform: on ? "rotate(180deg)" : "none", transition: "transform .2s", flexShrink: 0 }} />
              </button>
              {on && <p style={{ padding: "0 24px 22px", fontSize: 15.5, lineHeight: 1.6, color: "var(--ink-2)" }}>{a}</p>}
            </div>
          );
        })}
      </div>
    </main>
  );
}

/* prototype jump-menu — reviewer affordance, clearly scaffolding */
const SCREENS = [
  ["Marketing", [["Landing", "home"], ["Design system", "designsystem"], ["FAQ", "faq"]]],
  ["Reviews", [["Teacher list", "teachers"], ["Teacher detail", "teacherDetail"], ["Review form", "addReview"], ["Course list", "courses"], ["Course detail", "courseDetail"]]],
  ["Mentorship", [["Browse mentors", "mentors"], ["Mentor profile", "mentorProfile"]]],
  ["Community", [["Discussion forum", "discussions"]]],
  ["Account", [["Student dashboard", "dashboard"], ["Log in", "login"], ["Sign up", "signup"]]],
];
function ProtoMenu({ route, go }) {
  const [open, setOpen] = useS(false);
  return (
    <div style={{ position: "fixed", left: 18, bottom: 18, zIndex: 80 }}>
      {open && (
        <div className="card" style={{ position: "absolute", bottom: 52, left: 0, width: 232, padding: 14, boxShadow: "var(--sh-lg)", maxHeight: "70vh", overflowY: "auto" }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--ink-3)", padding: "2px 4px 10px" }}>Prototype · jump to screen</div>
          {SCREENS.map(([grp, items]) => (
            <div key={grp} style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-3)", padding: "6px 6px 3px", textTransform: "uppercase", letterSpacing: ".05em" }}>{grp}</div>
              {items.map(([label, k]) => {
                const on = route === k;
                return (
                  <button key={k} onClick={() => { go(k); setOpen(false); }} style={{
                    display: "block", width: "100%", textAlign: "left", padding: "7px 8px", borderRadius: 6, border: "none", cursor: "pointer",
                    fontSize: 13.5, fontWeight: on ? 600 : 500, background: on ? "var(--accent-soft)" : "transparent", color: on ? "var(--accent)" : "var(--ink-2)",
                  }}>{label}</button>
                );
              })}
            </div>
          ))}
        </div>
      )}
      <button onClick={() => setOpen((o) => !o)} className="btn sm" style={{ boxShadow: "var(--sh-lg)", borderRadius: 999, padding: "10px 16px" }}>
        <Icon name={open ? "x" : "layout"} size={16} /> {open ? "Close" : "Screens"}
      </button>
    </div>
  );
}

function App() {
  const [state, setState] = useS({ route: "home", params: null });
  const [authed, setAuthed] = useS(false);
  const go = (route, params = null) => {
    if (route === "dashboard") setAuthed(true);
    if (route === "login" || route === "signup" || route === "home") { /* keep authed as is */ }
    setState({ route, params });
    window.scrollTo({ top: 0 });
  };
  const logout = () => { setAuthed(false); go("home"); };
  const { route, params } = state;

  const fullscreen = ["dashboard", "login", "signup"].includes(route);
  let body;
  switch (route) {
    case "teachers": body = <TeacherList go={go} />; break;
    case "teacherDetail": body = <TeacherDetail go={go} params={params} />; break;
    case "addReview": body = <ReviewForm go={go} params={{ type: "teacher" }} />; break;
    case "courses": body = <CourseList go={go} />; break;
    case "courseDetail": body = <CourseDetail go={go} params={params} />; break;
    case "addReviewCourse": body = <ReviewForm go={go} params={{ type: "course" }} />; break;
    case "mentors": body = <MentorsBrowsing go={go} />; break;
    case "mentorProfile": body = <MentorProfile go={go} params={params} />; break;
    case "faq": body = <FAQ />; break;
    case "discussions": body = <DiscussionForum go={go} />; break;
    case "designsystem": body = <DesignSystem go={go} />; break;
    case "dashboard": body = <Dashboard go={go} onLogout={logout} />; break;
    case "login": body = <Auth go={go} params={{ mode: "login" }} />; break;
    case "signup": body = <Auth go={go} params={{ mode: "signup" }} />; break;
    default: body = <Landing go={go} />;
  }

  return (
    <React.Fragment>
      {fullscreen ? body : (
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
          <Navbar route={route} go={go} authed={authed} />
          <div style={{ flex: 1 }}>{body}</div>
          <Footer go={go} />
        </div>
      )}
      <ProtoMenu route={route} go={go} />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
