/* Design System spec , the token/handoff sheet. */

function Swatch({ name, varName, hex, dark }) {
  return (
    <div className="card" style={{ overflow: "hidden" }}>
      <div style={{ height: 64, background: hex }} />
      <div style={{ padding: "10px 12px" }}>
        <div style={{ fontSize: 13.5, fontWeight: 600 }}>{name}</div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--ink-3)" }}>{hex}</div>
      </div>
    </div>
  );
}

function Spec({ title, children, mono }) {
  return (
    <section style={{ marginBottom: 44 }}>
      <h2 style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 18 }}>{title}</h2>
      {children}
    </section>
  );
}

function DesignSystem({ go }) {
  const tw = `// tailwind.config.js , UniPal "The Ledger"
export default {
  theme: {
    extend: {
      colors: {
        bg:      '#FAF7F2',
        surface: '#FFFFFF',
        ink:     { DEFAULT:'#1F1B17', 2:'#5C5249', 3:'#8C7E6E' },
        line:    { DEFAULT:'#E7DFD3', 2:'#EFE7DA' },
        accent:  { DEFAULT:'#3C5A86', ink:'#2E466B',
                   soft:'#ECF0F7', line:'#CFD9E9' },
        star:    '#D9A52B',
      },
      fontFamily: {
        display: ['Fraunces','serif'],
        sans:    ['Inter','system-ui','sans-serif'],
        mono:    ['JetBrains Mono','monospace'],
      },
      borderRadius: { DEFAULT:'8px', lg:'12px', xl:'16px' },
    },
  },
}

// index.html  , Google Fonts
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..700&family=Inter:wght@400..700&family=JetBrains+Mono:wght@400..600&display=swap" rel="stylesheet">`;

  return (
    <main className="wrap" style={{ padding: "44px 28px 80px", maxWidth: 980 }}>
      <div style={{ marginBottom: 38 }}>
        <div className="eyebrow" style={{ marginBottom: 12 }}>Design system · handoff</div>
        <h1 className="display" style={{ fontSize: 40, lineHeight: 1.05 }}>The Ledger</h1>
        <p className="muted" style={{ fontSize: 16, marginTop: 10, maxWidth: 560 }}>
          One typeface pairing, one accent, one button / card / input , applied across every screen. Editorial, warm, student-made. These are the tokens your team ports into Tailwind.
        </p>
      </div>

      <Spec title="Color">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }} className="ds-grid">
          <Swatch name="Background" hex="#FAF7F2" />
          <Swatch name="Surface" hex="#FFFFFF" />
          <Swatch name="Surface 2" hex="#F4EFE7" />
          <Swatch name="Ink" hex="#1F1B17" />
          <Swatch name="Ink 2" hex="#5C5249" />
          <Swatch name="Accent (slate)" hex="#3C5A86" />
          <Swatch name="Accent ink" hex="#2E466B" />
          <Swatch name="Accent soft" hex="#ECF0F7" />
          <Swatch name="Success" hex="#2F6B4F" />
          <Swatch name="Star gold" hex="#D9A52B" />
        </div>
      </Spec>

      <Spec title="Typography">
        <div className="card pad" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16, borderBottom: "1px solid var(--line-2)", paddingBottom: 14 }}>
            <span className="display" style={{ fontSize: 44 }}>Aa</span>
            <div><div style={{ fontWeight: 600 }}>Fraunces</div><div className="muted" style={{ fontSize: 13 }}>Display / headings , warm editorial serif</div></div>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16, borderBottom: "1px solid var(--line-2)", paddingBottom: 14 }}>
            <span style={{ fontSize: 40, fontWeight: 600 }}>Aa</span>
            <div><div style={{ fontWeight: 600 }}>Inter</div><div className="muted" style={{ fontSize: 13 }}>Body & UI , readable grotesque, 16px base</div></div>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 34 }}>Aa</span>
            <div><div style={{ fontWeight: 600 }}>JetBrains Mono</div><div className="muted" style={{ fontSize: 13 }}>Labels, codes, tabular numbers</div></div>
          </div>
        </div>
        <div className="card pad" style={{ padding: 28, marginTop: 14 }}>
          <div className="display" style={{ fontSize: 44, lineHeight: 1.05 }}>Display 44 / Fraunces</div>
          <div className="display" style={{ fontSize: 30, marginTop: 10 }}>Heading 30 / Fraunces</div>
          <div style={{ fontSize: 18, fontWeight: 600, marginTop: 12 }}>Subhead 18 / Inter 600</div>
          <div style={{ fontSize: 16, marginTop: 8, color: "var(--ink-2)", maxWidth: 560 }}>Body 16 / Inter 400 , long-form copy stays comfortable to read at this size with 1.5 line-height.</div>
          <div className="eyebrow" style={{ marginTop: 12 }}>Eyebrow 12 / Mono uppercase</div>
        </div>
      </Spec>

      <Spec title="Buttons">
        <div className="card pad" style={{ padding: 28, display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
          <button className="btn lg">Primary</button>
          <button className="btn">Primary</button>
          <button className="btn sm">Primary</button>
          <button className="btn-secondary btn">Secondary</button>
          <button className="btn-ghost btn">Ghost</button>
          <button className="btn" disabled style={{ opacity: .45 }}>Disabled</button>
        </div>
      </Spec>

      <Spec title="Inputs">
        <div className="card pad" style={{ padding: 28, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }} className="ds-grid2">
          <div className="field"><label>Text field</label><input className="input" placeholder="Placeholder text" /></div>
          <div className="field"><label>Select</label><select className="input"><option>Option one</option></select></div>
          <div className="input-search"><Icon name="search" size={18} /><input className="input" placeholder="Search…" /></div>
          <div className="field"><label>Focused</label><input className="input" defaultValue="Active state" style={{ borderColor: "var(--accent)", boxShadow: "0 0 0 3px var(--accent-soft)" }} /></div>
        </div>
      </Spec>

      <Spec title="Cards · tags · chips · rating">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }} className="ds-grid2">
          <div className="card card-link pad">
            <h3 className="display" style={{ fontSize: 19, marginBottom: 4 }}>Card</h3>
            <p className="muted" style={{ fontSize: 14 }}>Flat, hairline border, micro-shadow. Hover lifts the border to accent , no scale.</p>
          </div>
          <div className="card pad" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
              <span className="tag">Skill tag</span><span className="tag">React</span>
              <span className="chip ok"><Icon name="check" size={13} /> 86% recommend</span>
              <span className="chip accent">Top mentor</span><span className="chip bad">Fully booked</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}><Stars value={4} /><span className="tnum" style={{ fontWeight: 600 }}>4.0</span></div>
            <RatingBar value={4.3} />
          </div>
        </div>
      </Spec>

      <Spec title="Tailwind handoff">
        <pre style={{ background: "var(--ink)", color: "#E9E2D8", padding: 22, borderRadius: 12, fontFamily: "var(--font-mono)", fontSize: 12.5, lineHeight: 1.6, overflowX: "auto", margin: 0 }}>{tw}</pre>
      </Spec>
    </main>
  );
}

Object.assign(window, { DesignSystem });
