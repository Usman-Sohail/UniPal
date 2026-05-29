/* Courses — list + detail. */

function CourseCard({ c, go }) {
  return (
    <div className="card card-link pad" onClick={() => go("courseDetail", { course: c })}>
      <div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--accent)", letterSpacing: ".04em" }}>{c.code}</span>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, margin: "4px 0 2px", lineHeight: 1.15 }}>{c.name}</h3>
        <p style={{ fontSize: 13, color: "var(--ink-3)" }}>{c.credits} credit hours</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 9, margin: "14px 0 4px" }}>
        <span className="display tnum" style={{ fontSize: 26, fontWeight: 600, lineHeight: 1 }}>{c.rating.toFixed(1)}</span>
        <Stars value={c.rating} size={14} />
        <span style={{ fontSize: 13, color: "var(--ink-3)" }}>/ 5 overall</span>
      </div>
      <div style={{ margin: "16px 0 6px", display: "flex", justifyContent: "space-between", fontSize: 12.5, color: "var(--ink-2)" }}>
        <span>Difficulty</span><span className="tnum">{c.difficulty.toFixed(1)} / 5</span>
      </div>
      <RatingBar value={c.difficulty} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "16px 0" }}>
        {c.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--line-2)", paddingTop: 13, fontSize: 13, color: "var(--ink-2)" }}>
        <span className="chip ok">{c.recommend}% recommend</span>
        <span style={{ color: "var(--ink-3)" }}>{c.reviews} reviews</span>
      </div>
    </div>
  );
}

function CourseList({ go }) {
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 650); return () => clearTimeout(t); }, []);
  const list = COURSES.filter((c) => (c.name + c.code).toLowerCase().includes(q.toLowerCase()));
  return (
    <main className="wrap" style={{ padding: "40px 28px 72px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, marginBottom: 28, flexWrap: "wrap" }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 10 }}>Course reviews</div>
          <h1 className="display" style={{ fontSize: 36 }}>Choose your courses</h1>
          <p className="muted" style={{ fontSize: 15, marginTop: 6 }}>Difficulty, workload and materials — straight from students who took it.</p>
        </div>
        <button className="btn" onClick={() => go("addReviewCourse")}><Icon name="plus" size={16} /> Add a review</button>
      </div>

      <div className="input-search" style={{ maxWidth: 460, marginBottom: 28 }}>
        <Icon name="search" size={18} />
        <input className="input" placeholder="Search a course or code…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {loading ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="card-grid">
          {[0, 1, 2, 3, 4, 5].map((i) => <SkeletonCard key={i} />)}
        </div>
      ) : list.length ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="card-grid">
          {list.map((c) => <CourseCard key={c.id} c={c} go={go} />)}
        </div>
      ) : (
        <EmptyState icon="book" title={`No courses match "${q}"`} sub="Try a course name or code like CS201." />
      )}
    </main>
  );
}

function Meter({ label, value }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--ink-2)", marginBottom: 7 }}>
        <span>{label}</span><span className="tnum" style={{ fontWeight: 600, color: "var(--ink)" }}>{value.toFixed(1)}</span>
      </div>
      <RatingBar value={value} />
    </div>
  );
}

function CourseDetail({ go, params }) {
  const c = (params && params.course) || COURSES[0];
  return (
    <main className="wrap" style={{ padding: "28px 28px 72px", maxWidth: 920 }}>
      <button className="btn-ghost btn sm" onClick={() => go("courses")} style={{ marginLeft: -8, marginBottom: 18 }}>
        <Icon name="chevronRight" size={15} style={{ transform: "rotate(180deg)" }} /> All courses
      </button>
      <div className="card pad" style={{ padding: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20, flexWrap: "wrap" }}>
          <div>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--accent)" }}>{c.code} · {c.program}</span>
            <h1 className="display" style={{ fontSize: 32, marginTop: 6 }}>{c.name}</h1>
            <div style={{ display: "flex", gap: 7, marginTop: 14, flexWrap: "wrap" }}>
              {c.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
              <span className="tag">{c.credits} credits</span>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="display tnum" style={{ fontSize: 52, fontWeight: 600, lineHeight: 1 }}>{c.rating.toFixed(1)}</div>
            <Stars value={c.rating} size={18} />
            <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 6 }}>{c.reviews} reviews</div>
          </div>
        </div>

        <div style={{ margin: "22px 0" }}><span className="chip ok"><Icon name="check" size={14} /> {c.recommend}% would recommend</span></div>
        <hr className="hr" />
        <h3 className="display" style={{ fontSize: 19, margin: "22px 0 18px" }}>How students rated it</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px 40px" }} className="meter-grid">
          <Meter label="Difficulty" value={c.difficulty} />
          <Meter label="Workload / length" value={c.length} />
          <Meter label="Course materials" value={c.materials} />
          <Meter label="Overall" value={c.rating} />
        </div>

        <hr className="hr" style={{ margin: "24px 0" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }} className="meter-grid">
          <div>
            <h4 style={{ fontFamily: "var(--font-display)", fontSize: 17, marginBottom: 10, color: "var(--success)" }}>Pros</h4>
            {["Strong projects you can show off", "Clear, well-paced lectures", "Useful in interviews"].map((p) => (
              <div key={p} style={{ display: "flex", gap: 9, fontSize: 14.5, color: "var(--ink-2)", marginBottom: 8 }}>
                <Icon name="check" size={16} style={{ color: "var(--success)", flexShrink: 0, marginTop: 2 }} />{p}
              </div>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: "var(--font-display)", fontSize: 17, marginBottom: 10, color: "var(--danger)" }}>Cons</h4>
            {["Heavy on assignments", "Tight deadlines near midterms"].map((p) => (
              <div key={p} style={{ display: "flex", gap: 9, fontSize: 14.5, color: "var(--ink-2)", marginBottom: 8 }}>
                <Icon name="x" size={16} style={{ color: "var(--danger)", flexShrink: 0, marginTop: 2 }} />{p}
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 26 }}>
          <button className="btn" onClick={() => go("addReviewCourse")}><Icon name="plus" size={16} /> Add your review</button>
        </div>
      </div>
    </main>
  );
}

Object.assign(window, { CourseList, CourseDetail });
