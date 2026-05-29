import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AboutUs = () => (
  <div className="min-h-screen flex flex-col bg-bg">
    <Navbar />

    <div className="flex-1 max-w-[760px] mx-auto px-7 py-14 w-full">
      <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent mb-2">
        About
      </p>
      <h1 className="font-display font-semibold text-[36px] text-ink leading-tight mb-10">
        About UniPal
      </h1>

      <div className="space-y-8 text-[15px] text-ink-2 leading-relaxed">

        <section>
          <h2 className="font-display font-semibold text-[20px] text-ink mb-3">Where it started</h2>
          <p>
            UniPal started from a simple frustration: every FAST-NUCES student had opinions
            about professors and courses, but none of it was written down anywhere useful.
            Which teacher gives fair marks? Which course is actually difficult? Who can mentor
            you into your first job? The answers existed — spread across WhatsApp groups, senior
            conversations, and word of mouth. We wanted to put them in one place.
          </p>
        </section>

        <section>
          <h2 className="font-display font-semibold text-[20px] text-ink mb-3">What UniPal does</h2>
          <p>
            UniPal lets FAST-NUCES Lahore students rate professors across teaching quality,
            marking style, and clarity — the things that actually affect your GPA. It lets you
            review courses for difficulty, workload, and whether they matter in the real world.
            It connects you with mentors working in your field. And it helps pass on textbooks
            you no longer need to students who do.
          </p>
        </section>

        <section>
          <h2 className="font-display font-semibold text-[20px] text-ink mb-3">Who built it</h2>
          <p>
            This is a student project built at FAST-NUCES Lahore. It was designed, developed,
            and is maintained by students. The platform runs on a React frontend, a Node.js
            backend with PostgreSQL, and a chatbot powered by Groq's free-tier Llama model
            with live data pulled from UniPal's own database and the FAST-NUCES website.
          </p>
        </section>

        <section>
          <h2 className="font-display font-semibold text-[20px] text-ink mb-3">Contact</h2>
          <p>
            Questions, feedback, or want to contribute? Reach us at{" "}
            <a
              href="mailto:unipal@gmail.com"
              className="text-accent font-medium hover:underline"
            >
              unipal@gmail.com
            </a>
            .
          </p>
        </section>

      </div>
    </div>

    <Footer />
  </div>
);

export default AboutUs;
