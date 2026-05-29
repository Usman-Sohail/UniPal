/* Teachers , list (cards with bar rating) + detail (7 dimensions). */

function TeacherCard({ t, go }) {
  return (
    <div className="card card-link pad" onClick={() => go("teacherDetail", { teacher: t })}>
      <div>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: 21, marginBottom: 2 }}>{t.name}</h3>
        <p style={{ fontSize: 13, color: "var(--ink-3)" }}>{t.dept}</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, margin: "16px 0 10px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span className="display tnum" style={{ fontSize: 30, fontWeight: 600 }}>{t.rating.toFixed(1)}</span>
          <span style={{ fontSize: 13, color: "var(--ink-3)" }}>/ 5 overall</span>
        </div>
        <span className="chip ok" style={{ flexShrink: 0 }}>{t.recommend}% recommend</span>
      </div>
      <RatingBar value={t.rating} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "16px 0" }}>
        {t.tags.slice(0, 3).map((tag) => <span key={tag} className="tag">{tag}</span>)}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--line-2)", paddingTop: 13, fontSize: 13, color: "var(--ink-2)" }}>
        <span>Rated by <b style={{ color: "var(--ink)" }}>{t.reviews} students</b></span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "var(--accent)", fontWeight: 600 }}>View <Icon name="chevronRight" size={15} /></span>
      </div>
    </div>
  );
}

function TeacherList({ go }) {
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 650); return () => clearTimeout(t); }, []);
  const list = TEACHERS.filter((t) => (t.name + t.dept).toLowerCase().includes(q.toLowerCase()));
  return (
    <main className="wrap" style={{ padding: "40px 28px 72px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, marginBottom: 28, flexWrap: "wrap" }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 10 }}>Professor reviews</div>
          <h1 className="display" style={{ fontSize: 36 }}>Find your professors</h1>
          <p className="muted" style={{ fontSize: 15, marginTop: 6 }}>Honest ratings from students who actually took the class.</p>
        </div>
        <button className="btn" onClick={() => go("addReview")}><Icon name="plus" size={16} /> Add a review</button>
      </div>

      <div className="input-search" style={{ maxWidth: 460, marginBottom: 28 }}>
        <Icon name="search" size={18} />
        <input className="input" placeholder="Search a professor or department…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {loading ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="card-grid">
          {[0, 1, 2, 3, 4, 5].map((i) => <SkeletonCard key={i} />)}
        </div>
      ) : list.length ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="card-grid">
          {list.map((t) => <TeacherCard key={t.id} t={t} go={go} />)}
        </div>
      ) : (
        <EmptyState title={`No professors match "${q}"`} sub="Try a name or department , or add the first review for them." />
      )}
    </main>
  );
}

function Dim({ label, value }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "180px 1fr 36px", gap: 14, alignItems: "center" }} className="dim-row">
      <span style={{ fontSize: 14, color: "var(--ink-2)" }}>{label}</span>
      <RatingBar value={value} />
      <span className="tnum" style={{ fontSize: 13.5, fontWeight: 600, textAlign: "right" }}>{value.toFixed(1)}</span>
    </div>
  );
}

function TeacherDetail({ go, params }) {
  const t = (params && params.teacher) || TEACHERS[0];
  const dims = [
    ["Marking style", t.rating], ["Grading fairness", Math.min(5, t.rating + .1)], ["Teaching methodology", t.rating - .2],
    ["Student engagement", t.rating - .1], ["Clarity", t.rating + .2], ["Timeliness", t.rating - .3], ["Classroom environment", t.rating],
  ];
  return (
    <main className="wrap" style={{ padding: "28px 28px 72px", maxWidth: 920 }}>
      <button className="btn-ghost btn sm" onClick={() => go("teachers")} style={{ marginLeft: -8, marginBottom: 18 }}>
        <Icon name="chevronRight" size={15} style={{ transform: "rotate(180deg)" }} /> All professors
      </button>

      <div className="card pad" style={{ padding: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20, flexWrap: "wrap" }}>
          <div>
            <h1 className="display" style={{ fontSize: 32 }}>{t.name}</h1>
            <p style={{ color: "var(--ink-3)", marginTop: 4 }}>{t.dept}</p>
            <div style={{ display: "flex", gap: 7, marginTop: 14, flexWrap: "wrap" }}>
              {t.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="display tnum" style={{ fontSize: 52, fontWeight: 600, lineHeight: 1 }}>{t.rating.toFixed(1)}</div>
            <Stars value={t.rating} size={18} />
            <div style={{ fontSize: 13, color: "var(--ink-2)", marginTop: 6 }}>{t.reviews} reviews</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, margin: "22px 0", flexWrap: "wrap" }}>
          <span className="chip ok"><Icon name="check" size={14} /> {t.recommend}% recommend</span>
          <span className="chip accent">{t.takeAgain}% would take again</span>
        </div>

        <hr className="hr" />
        <h3 className="display" style={{ fontSize: 19, margin: "22px 0 18px" }}>Rating breakdown</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
          {dims.map(([l, v]) => <Dim key={l} label={l} value={Math.max(0, Math.min(5, v))} />)}
        </div>

        <hr className="hr" style={{ margin: "24px 0" }} />
        <h3 className="display" style={{ fontSize: 19, marginBottom: 10 }}>Latest remark</h3>
        <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--ink-2)", fontStyle: "italic" }}>“{t.remark}”</p>

        <div style={{ display: "flex", gap: 12, marginTop: 26 }}>
          <button className="btn" onClick={() => go("addReview")}><Icon name="plus" size={16} /> Add your review</button>
        </div>
      </div>
    </main>
  );
}

Object.assign(window, { TeacherList, TeacherDetail });
