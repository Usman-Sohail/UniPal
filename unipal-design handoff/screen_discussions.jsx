/* Discussion forum — compact thread list + thread detail. Working votes & replies (in-session). */

const SEED_THREADS = [
  { id: 1, title: "Best resources for learning React in 2026?", author: "Alishba", year: "CS '26", when: "2 days ago",
    tags: ["React", "Frontend"], votes: 14, body: "Starting my FYP frontend and the React ecosystem moves so fast. What's actually worth learning right now vs. what's outdated? Docs, courses, YouTube — drop your go-tos.",
    replies: [
      { author: "Bilal", year: "CS '25", when: "2 days ago", votes: 8, text: "The official react.dev docs are genuinely the best starting point now — the new tutorial is excellent. Skip the 2019 Udemy courses." },
      { author: "Sana", year: "SE '27", when: "1 day ago", votes: 3, text: "Build something small end-to-end before any course. You learn 10x faster fixing your own bugs." },
    ] },
  { id: 2, title: "How do I prep for SE internships at FAST?", author: "Hamza", year: "CS '27", when: "4 days ago",
    tags: ["Careers", "Internships"], votes: 9, body: "5th semester and panicking a bit. When should I start applying, and what do companies here actually test? DSA grind or projects?",
    replies: [
      { author: "Zainab", year: "Alumni", when: "3 days ago", votes: 11, text: "Both, but projects get you the interview and DSA gets you through it. Have 2 solid projects on GitHub before you apply." },
    ] },
  { id: 3, title: "Worth taking OS and Computer Networks the same semester?", author: "Faisal", year: "CS '26", when: "5 days ago",
    tags: ["Courses", "Advice"], votes: 7, body: "Both are 'tough exam' courses according to the reviews here. Is it survivable together or am I asking for pain?",
    replies: [
      { author: "Noor", year: "CS '25", when: "4 days ago", votes: 5, text: "Did it last year. Doable if you don't also overload with a heavy elective. OS eats your time near projects." },
    ] },
  { id: 4, title: "Tips for surviving first semester?", author: "Ayesha", year: "CS '29", when: "1 week ago",
    tags: ["Freshman"], votes: 21, body: "Just got my admit! Anything you wish someone told you before your first semester at FAST?",
    replies: [
      { author: "Usman", year: "CS '26", when: "6 days ago", votes: 9, text: "Go to office hours. Seriously. Half the class never does and it's the easiest way to recover a grade." },
      { author: "Maria", year: "SE '27", when: "6 days ago", votes: 6, text: "Find your people early. The friends you study with carry you through the rough weeks." },
    ] },
];

function VoteControl({ votes, vote, onUp, onDown, size = "md" }) {
  const big = size === "md";
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, width: big ? 46 : 38, flexShrink: 0 }}>
      <button onClick={(e) => { e.stopPropagation(); onUp(); }} aria-label="Upvote" style={{ background: "none", border: "none", cursor: "pointer", color: vote === "up" ? "var(--accent)" : "var(--ink-3)", lineHeight: 0, padding: 2 }}>
        <Icon name="chevronDown" size={big ? 19 : 16} style={{ transform: "rotate(180deg)" }} stroke={2.2} />
      </button>
      <span className="tnum" style={{ fontSize: big ? 14 : 13, fontWeight: 700, color: vote ? "var(--accent)" : "var(--ink)" }}>{votes}</span>
      <button onClick={(e) => { e.stopPropagation(); onDown(); }} aria-label="Downvote" style={{ background: "none", border: "none", cursor: "pointer", color: vote === "down" ? "var(--danger)" : "var(--ink-3)", lineHeight: 0, padding: 2 }}>
        <Icon name="chevronDown" size={big ? 19 : 16} stroke={2.2} />
      </button>
    </div>
  );
}

function useVote(initial) {
  const [votes, setVotes] = useState(initial);
  const [vote, setVote] = useState(null);
  const up = () => { if (vote === "up") { setVotes(votes - 1); setVote(null); } else { setVotes(votes + (vote === "down" ? 2 : 1)); setVote("up"); } };
  const down = () => { if (vote === "down") { setVotes(votes + 1); setVote(null); } else { setVotes(votes - (vote === "up" ? 2 : 1)); setVote("down"); } };
  return { votes, vote, onUp: up, onDown: down };
}

function ThreadRow({ t, onOpen }) {
  const v = useVote(t.votes);
  return (
    <div onClick={() => onOpen(t)} style={{ display: "flex", gap: 16, padding: "18px 20px", cursor: "pointer", alignItems: "flex-start" }} className="thread-row">
      <VoteControl {...v} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 7 }}>
          {t.tags.map((tag) => <span key={tag} className="chip accent" style={{ fontSize: 11.5 }}>{tag}</span>)}
        </div>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: 19, marginBottom: 5, lineHeight: 1.25 }}>{t.title}</h3>
        <p style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.5, marginBottom: 10, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{t.body}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 12.5, color: "var(--ink-3)" }}>
          <span>{t.author} · {t.year}</span>
          <span>{t.when}</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><Icon name="message" size={13} /> {t.replies.length} {t.replies.length === 1 ? "reply" : "replies"}</span>
        </div>
      </div>
    </div>
  );
}

function ThreadDetail({ t, onBack }) {
  const v = useVote(t.votes);
  const [replies, setReplies] = useState(t.replies);
  const [text, setText] = useState("");
  const post = () => { if (!text.trim()) return; setReplies([...replies, { author: "You", year: "CS '27", when: "just now", votes: 0, text: text.trim() }]); setText(""); };
  return (
    <main className="wrap" style={{ padding: "28px 28px 72px", maxWidth: 760 }}>
      <button className="btn-ghost btn sm" onClick={onBack} style={{ marginLeft: -8, marginBottom: 18 }}>
        <Icon name="chevronRight" size={15} style={{ transform: "rotate(180deg)" }} /> All discussions
      </button>
      <div className="card pad" style={{ padding: 26 }}>
        <div style={{ display: "flex", gap: 18 }}>
          <VoteControl {...v} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 10 }}>
              {t.tags.map((tag) => <span key={tag} className="chip accent" style={{ fontSize: 11.5 }}>{tag}</span>)}
            </div>
            <h1 className="display" style={{ fontSize: 27, lineHeight: 1.2, marginBottom: 8 }}>{t.title}</h1>
            <div style={{ fontSize: 13, color: "var(--ink-3)", marginBottom: 16 }}>{t.author} · {t.year} · {t.when}</div>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--ink-2)" }}>{t.body}</p>
          </div>
        </div>
      </div>

      <h2 className="display" style={{ fontSize: 20, margin: "28px 0 14px" }}>{replies.length} {replies.length === 1 ? "reply" : "replies"}</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {replies.map((r, i) => <ReplyRow key={i} r={r} />)}
      </div>

      <div className="card pad" style={{ padding: 20, marginTop: 18 }}>
        <div className="field">
          <label>Add your reply</label>
          <textarea className="input" rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Share what you know…" style={{ resize: "none" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 12 }}>
          <button className="btn" onClick={post}>Post reply</button>
        </div>
      </div>
    </main>
  );
}

function ReplyRow({ r }) {
  const v = useVote(r.votes);
  return (
    <div className="card pad" style={{ display: "flex", gap: 14, padding: 18, boxShadow: "none" }}>
      <VoteControl {...v} size="sm" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, color: "var(--ink-3)", marginBottom: 6 }}><b style={{ color: "var(--ink)" }}>{r.author}</b> · {r.year} · {r.when}</div>
        <p style={{ fontSize: 15, lineHeight: 1.55, color: "var(--ink-2)" }}>{r.text}</p>
      </div>
    </div>
  );
}

function DiscussionForum({ go }) {
  const [threads, setThreads] = useState(SEED_THREADS);
  const [open, setOpen] = useState(null);
  const [composing, setComposing] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [q, setQ] = useState("");

  const submit = () => {
    if (!title.trim()) return;
    const nt = { id: Date.now(), title: title.trim(), author: "You", year: "CS '27", when: "just now", tags: ["General"], votes: 1, body: body.trim() || "—", replies: [] };
    setThreads([nt, ...threads]); setTitle(""); setBody(""); setComposing(false);
  };

  if (open) return <ThreadDetail t={open} onBack={() => setOpen(null)} />;

  const list = threads.filter((t) => (t.title + t.tags.join(" ")).toLowerCase().includes(q.toLowerCase()));
  return (
    <main className="wrap" style={{ padding: "40px 28px 72px", maxWidth: 800 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, marginBottom: 24, flexWrap: "wrap" }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 10 }}>Community</div>
          <h1 className="display" style={{ fontSize: 36 }}>Discussion forum</h1>
          <p className="muted" style={{ fontSize: 15, marginTop: 6 }}>Ask the awkward questions. Get honest answers from people who've been there.</p>
        </div>
        <button className="btn" onClick={() => setComposing((c) => !c)}><Icon name="plus" size={16} /> New post</button>
      </div>

      {composing && (
        <div className="card pad" style={{ padding: 22, marginBottom: 20 }}>
          <div className="field" style={{ marginBottom: 14 }}><label>Title</label><input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What do you want to ask?" /></div>
          <div className="field"><label>Details</label><textarea className="input" rows={3} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Add context so people can actually help…" style={{ resize: "none" }} /></div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 14 }}>
            <button className="btn-ghost btn" onClick={() => setComposing(false)}>Cancel</button>
            <button className="btn" onClick={submit}>Post discussion</button>
          </div>
        </div>
      )}

      <div className="input-search" style={{ maxWidth: 420, marginBottom: 20 }}>
        <Icon name="search" size={18} />
        <input className="input" placeholder="Search discussions or tags…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {list.length ? (
        <div className="card" style={{ overflow: "hidden" }}>
          {list.map((t, i) => (
            <div key={t.id} style={{ borderTop: i ? "1px solid var(--line-2)" : "none" }}>
              <ThreadRow t={t} onOpen={setOpen} />
            </div>
          ))}
        </div>
      ) : (
        <EmptyState icon="message" title={`No discussions match "${q}"`} sub="Be the first — start a new post about it." />
      )}
    </main>
  );
}

Object.assign(window, { DiscussionForum });
