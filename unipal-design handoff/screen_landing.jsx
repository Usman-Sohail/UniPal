/* Landing — hero + stats + ONE consolidated feature section + closing CTA.
   (Original had 3 redundant feature sections; merged per brief §8.) */

function Stat({ num, label }) {
  return (
    <div style={{ flex: 1, padding: "26px 32px", borderRight: "1px solid var(--line)" }} className="stat-cell">
      <div className="display tnum" style={{ fontWeight: 600, fontSize: 40, letterSpacing: "-.02em", lineHeight: 1 }}>{num}</div>
      <div style={{ fontSize: 14, color: "var(--ink-2)", marginTop: 6 }}>{label}</div>
    </div>
  );
}

function Feature({ icon, title, body, onClick }) {
  return (
    <div onClick={onClick} style={{ padding: "4px 0", cursor: onClick ? "pointer" : "default" }}>
      <div style={{ width: 42, height: 42, borderRadius: 10, background: "var(--accent-soft)", color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
        <Icon name={icon} size={21} />
      </div>
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, marginBottom: 6 }}>{title}</h3>
      <p style={{ fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.55, maxWidth: 300 }}>{body}</p>
    </div>
  );
}

function Landing({ go }) {
  return (
    <main>
      {/* Hero */}
      <section className="wrap hero-sec" style={{ display: "grid", gridTemplateColumns: "1.05fr .95fr", gap: 56, alignItems: "center", padding: "72px 28px 64px" }} >
        <div className="hero-copy">
          <div className="eyebrow" style={{ marginBottom: 20 }}>By students, for students · FAST-NUCES</div>
          <h1 className="display" style={{ fontSize: 54, lineHeight: 1.08, marginBottom: 24 }}>
            University life,<br />made <em style={{ fontStyle: "italic", color: "var(--accent)" }}>a little easier.</em>
          </h1>
          <p style={{ fontSize: 18.5, lineHeight: 1.55, color: "var(--ink-2)", maxWidth: 460, marginBottom: 30 }}>
            Honest professor and course reviews, mentors from your own field, and a community that actually answers your questions.
          </p>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <button className="btn lg" onClick={() => go("signup")}>Get started</button>
            <button className="btn-secondary btn lg" onClick={() => go("teachers")}>Browse reviews</button>
          </div>
        </div>
        <div style={{ position: "relative" }} className="hero-art">
          <div className="ph" style={{ height: 392, borderRadius: 16, border: "1px solid var(--line)" }}>campus · students studying</div>
          <div className="card pad" style={{ position: "absolute", bottom: -22, left: -22, padding: "14px 18px", boxShadow: "var(--sh-lg)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Stars value={5} size={15} />
              <span className="display" style={{ fontSize: 22, fontWeight: 600 }}>4.6</span>
            </div>
            <div style={{ fontSize: 12.5, color: "var(--ink-2)", marginTop: 2 }}>avg. professor rating, 150+ reviews</div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="wrap" style={{ padding: "0 28px" }}>
        <div style={{ display: "flex", border: "1px solid var(--line)", borderRadius: 14, overflow: "hidden", background: "var(--surface)" }} className="stat-row">
          <Stat num="150+" label="Honest reviews" />
          <Stat num="250+" label="Active mentors" />
          <div style={{ flex: 1, padding: "26px 32px" }}>
            <div className="display tnum" style={{ fontWeight: 600, fontSize: 40, letterSpacing: "-.02em", lineHeight: 1 }}>35,000+</div>
            <div style={{ fontSize: 14, color: "var(--ink-2)", marginTop: 6 }}>Students helped</div>
          </div>
        </div>
      </section>

      {/* ONE consolidated feature section */}
      <section className="wrap" style={{ padding: "80px 28px 24px" }}>
        <div style={{ maxWidth: 560, marginBottom: 48 }}>
          <div className="eyebrow" style={{ marginBottom: 14 }}>What you get</div>
          <h2 className="display" style={{ fontSize: 38, lineHeight: 1.08 }}>Everything you need to navigate campus, in one place.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "44px 40px" }} className="feature-grid">
          <Feature icon="star" title="Professor reviews" body="Real ratings across seven teaching dimensions — not just a single star." />
          <Feature icon="book" title="Course reviews" body="Difficulty, workload and materials, so you know before you enrol." />
          <Feature icon="users" title="Find a mentor" body="Seniors and working professionals from your own field, ready to help." />
          <Feature icon="bookmark" title="Free book exchange" body="Donate the textbooks you're done with, borrow the ones you need." />
          <Feature icon="message" title="Discussion forum" body="Ask the awkward questions and get honest answers from peers." onClick={() => go("discussions")} />
          <Feature icon="gradCap" title="FAQ & guides" body="The practical stuff no one tells freshmen until it's too late." />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="wrap" style={{ padding: "64px 28px 84px" }}>
        <div style={{ background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: 16, padding: "52px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 32, flexWrap: "wrap" }} className="cta-band">
          <div>
            <h2 className="display" style={{ fontSize: 34, lineHeight: 1.1, marginBottom: 8 }}>Pick your courses like<br />someone told you the truth.</h2>
            <p style={{ fontSize: 16, color: "var(--ink-2)" }}>Free, forever. Built by students who wished this existed.</p>
          </div>
          <button className="btn lg" onClick={() => go("signup")}>Join UniPal <Icon name="arrowRight" size={17} /></button>
        </div>
      </section>
    </main>
  );
}

Object.assign(window, { Landing });
