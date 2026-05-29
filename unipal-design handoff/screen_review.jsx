/* Review form — replaces ugly native range sliders with a star select + segmented 1–5.
   Used for both teacher and course reviews. */

function StarSelect({ value, onChange, size = 26 }) {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: "inline-flex", gap: 4 }} onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => {
        const active = (hover || value) >= n;
        return (
          <button key={n} onMouseEnter={() => setHover(n)} onClick={() => onChange(n)}
            style={{ background: "none", border: "none", padding: 0, cursor: "pointer", color: active ? "var(--star)" : "var(--line)", lineHeight: 0 }}>
            <Icon name="star" size={size} />
          </button>
        );
      })}
    </div>
  );
}

function SegSelect({ value, onChange, options }) {
  return (
    <div style={{ display: "inline-flex", border: "1px solid var(--line)", borderRadius: 8, overflow: "hidden" }}>
      {options.map((o, i) => {
        const on = value === o;
        return (
          <button key={o} onClick={() => onChange(o)} style={{
            padding: "8px 16px", border: "none", borderLeft: i ? "1px solid var(--line)" : "none", cursor: "pointer",
            fontSize: 13.5, fontWeight: 600, background: on ? "var(--accent)" : "var(--surface)", color: on ? "#fff" : "var(--ink-2)",
          }}>{o}</button>
        );
      })}
    </div>
  );
}

function DimRate({ label, value, set }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 0", borderTop: "1px solid var(--line-2)" }} className="rate-row">
      <span style={{ fontSize: 14.5, color: "var(--ink-2)" }}>{label}</span>
      <StarSelect value={value} onChange={set} size={22} />
    </div>
  );
}

function ReviewForm({ go, params }) {
  const type = (params && params.type) || "teacher";
  const isTeacher = type === "teacher";
  const dimsT = ["Marking style", "Grading fairness", "Teaching methodology", "Student engagement", "Clarity", "Timeliness", "Classroom environment"];
  const dimsC = ["Difficulty", "Workload / length", "Course materials", "Real-life relevance"];
  const dims = isTeacher ? dimsT : dimsC;
  const [ratings, setRatings] = useState({});
  const [overall, setOverall] = useState(0);
  const [again, setAgain] = useState("Yes");
  const set = (k, v) => setRatings((r) => ({ ...r, [k]: v }));

  return (
    <main className="wrap" style={{ padding: "28px 28px 72px", maxWidth: 720 }}>
      <button className="btn-ghost btn sm" onClick={() => go(isTeacher ? "teachers" : "courses")} style={{ marginLeft: -8, marginBottom: 18 }}>
        <Icon name="chevronRight" size={15} style={{ transform: "rotate(180deg)" }} /> Back
      </button>
      <div className="eyebrow" style={{ marginBottom: 10 }}>{isTeacher ? "New professor review" : "New course review"}</div>
      <h1 className="display" style={{ fontSize: 34, marginBottom: 26 }}>Share an honest review</h1>

      <div className="card pad" style={{ padding: 28, marginBottom: 18 }}>
        <div className="field" style={{ marginBottom: 18 }}>
          <label>{isTeacher ? "Professor name" : "Course name"}</label>
          <input className="input" placeholder={isTeacher ? "Dr. Ayesha Khan" : "Data Structures & Algorithms"} />
        </div>
        <div className="field">
          <label>{isTeacher ? "Department" : "Course code"}</label>
          <input className="input" placeholder={isTeacher ? "Computer Science" : "CS201"} />
        </div>
      </div>

      <div className="card pad" style={{ padding: 28, marginBottom: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <h3 className="display" style={{ fontSize: 19 }}>Overall rating</h3>
          <StarSelect value={overall} onChange={setOverall} />
        </div>
        <p className="muted" style={{ fontSize: 13.5 }}>Then rate each part — tap the stars.</p>
        <div style={{ marginTop: 8 }}>
          {dims.map((d) => <DimRate key={d} label={d} value={ratings[d] || 0} set={(v) => set(d, v)} />)}
        </div>
      </div>

      <div className="card pad" style={{ padding: 28, marginBottom: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18, flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontSize: 14.5, fontWeight: 600 }}>{isTeacher ? "Would you take this professor again?" : "Would you recommend this course?"}</span>
          <SegSelect value={again} onChange={setAgain} options={["Yes", "Maybe", "No"]} />
        </div>
        <div className="field">
          <label>General remarks</label>
          <textarea className="input" rows={4} placeholder="What should other students know?" style={{ resize: "none" }} />
        </div>
        <div className="field" style={{ marginTop: 16 }}>
          <label>Tags <span className="hint">(pick up to 3)</span></label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 4 }}>
            {(isTeacher ? ["Fair grader", "Tough but worth it", "Clear lectures", "Helpful", "Heavy workload"] : ["Beginner-friendly", "Project-based", "Theory-heavy", "Useful", "Time-consuming"]).map((t) => (
              <button key={t} className="tag" style={{ cursor: "pointer" }}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        <button className="btn lg" onClick={() => go(isTeacher ? "teachers" : "courses")}>Submit review</button>
        <button className="btn-ghost btn lg" onClick={() => go(isTeacher ? "teachers" : "courses")}>Cancel</button>
      </div>
    </main>
  );
}

Object.assign(window, { ReviewForm });
