/* Auth , login & signup, one shared card/form style, Student/Mentor role toggle. */

function Seg({ value, set, options }) {
  return (
    <div style={{ display: "flex", background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: 10, padding: 3, gap: 3 }}>
      {options.map((o) => {
        const on = value === o;
        return (
          <button key={o} onClick={() => set(o)} style={{
            flex: 1, padding: "8px 0", borderRadius: 7, border: "none", cursor: "pointer", fontSize: 13.5, fontWeight: 600,
            background: on ? "var(--surface)" : "transparent", color: on ? "var(--ink)" : "var(--ink-2)",
            boxShadow: on ? "var(--sh-sm)" : "none",
          }}>{o}</button>
        );
      })}
    </div>
  );
}

function Auth({ go, params }) {
  const [mode, setMode] = useState((params && params.mode) || "login");
  const [role, setRole] = useState("Student");
  useEffect(() => { if (params && params.mode) setMode(params.mode); }, [params]);
  const isLogin = mode === "login";

  return (
    <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr" }} className="auth-split">
      {/* brand panel */}
      <div className="auth-brand" style={{ background: "var(--accent)", color: "#fff", padding: "56px 56px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div onClick={() => go("home")} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
          <span style={{ width: 30, height: 30, borderRadius: 8, background: "rgba(255,255,255,.18)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 18 }}>U</span>
          <span className="display" style={{ fontSize: 21, fontWeight: 600 }}>UniPal</span>
        </div>
        <div>
          <p className="display" style={{ fontSize: 32, lineHeight: 1.18, fontWeight: 500 }}>
            “The seniors I never had , finally in one place.”
          </p>
          <p style={{ marginTop: 20, fontSize: 14.5, color: "rgba(255,255,255,.8)" }}>Join 35,000+ FAST students sharing honest reviews, mentorship and books.</p>
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "rgba(255,255,255,.6)" }}>FAST-NUCES · Lahore</div>
      </div>

      {/* form */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "48px 28px", background: "var(--bg)" }}>
        <div style={{ width: "100%", maxWidth: 380 }}>
          <h1 className="display" style={{ fontSize: 30, marginBottom: 6 }}>{isLogin ? "Welcome back" : "Create your account"}</h1>
          <p className="muted" style={{ fontSize: 14.5, marginBottom: 24 }}>
            {isLogin ? "Log in to pick up where you left off." : "Free forever , no credit card, ever."}
          </p>

          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink-2)", marginBottom: 8 }}>I'm a</div>
            <Seg value={role} set={setRole} options={["Student", "Mentor"]} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {!isLogin && <div className="field"><label>Full name</label><input className="input" placeholder="Ali Bhatti" /></div>}
            <div className="field"><label>Email</label><input className="input" placeholder={role === "Mentor" ? "you@company.com" : "you@nu.edu.pk"} /></div>
            <div className="field"><label>Password</label><input className="input" type="password" placeholder="••••••••" /></div>
            {!isLogin && <div className="field"><label>Confirm password</label><input className="input" type="password" placeholder="••••••••" /></div>}
          </div>

          {isLogin && <div style={{ textAlign: "right", margin: "10px 0 0" }}><a style={{ fontSize: 13, color: "var(--accent)", fontWeight: 600, cursor: "pointer" }}>Forgot password?</a></div>}

          <button className="btn btn-block lg" style={{ marginTop: 18 }} onClick={() => go("dashboard")}>
            {isLogin ? "Log in" : "Create account"}
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "18px 0", color: "var(--ink-3)", fontSize: 12.5 }}>
            <hr className="hr" style={{ flex: 1 }} /> or <hr className="hr" style={{ flex: 1 }} />
          </div>
          <button className="btn-secondary btn btn-block">
            <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700, marginRight: 2 }}>G</span> Continue with Google
          </button>

          <p style={{ textAlign: "center", fontSize: 14, color: "var(--ink-2)", marginTop: 22 }}>
            {isLogin ? "New to UniPal? " : "Already have an account? "}
            <a onClick={() => setMode(isLogin ? "signup" : "login")} style={{ color: "var(--accent)", fontWeight: 600, cursor: "pointer" }}>
              {isLogin ? "Create an account" : "Log in"}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Auth });
