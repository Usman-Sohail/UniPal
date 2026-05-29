import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import CountUp from "react-countup";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Chatbot from "../components/Chatbot";
import homepageImg from "../assets/homepageimg.jpg";
import {
  GraduationCap,
  UserCheck,
  BookOpen,
  BookMarked,
  MessageCircle,
  HelpCircle,
} from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Teacher reviews",
    desc: "Score professors across teaching methodology, clarity, grading style, and engagement. See aggregated stats before you register.",
  },
  {
    icon: BookOpen,
    title: "Course reviews",
    desc: "Difficulty, workload, real-world relevance, pros and cons. From students who already sat in that seat.",
  },
  {
    icon: UserCheck,
    title: "Mentorship",
    desc: "Browse professionals working in your field. View full profiles, check available spots, and send a request.",
  },
  {
    icon: BookMarked,
    title: "Book exchange",
    desc: "Pass on textbooks you no longer need. Browse what other students are donating and reach out directly.",
  },
  {
    icon: MessageCircle,
    title: "Discussions",
    desc: "Post questions, share advice, and read answers from students who have already navigated the same decisions.",
  },
  {
    icon: HelpCircle,
    title: "FAQ",
    desc: "Answers to the questions every FAST-NUCES student asks: grading policies, registration tips, and more.",
  },
];

const stats = [
  { end: 150,   suffix: "+", label: "Total Reviews" },
  { end: 250,   suffix: "+", label: "Mentors" },
  { end: 35000, suffix: "+", label: "Total Students" },
];

const HomePage = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) setHasStarted(true);
      },
      { threshold: 0.5 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => { if (statsRef.current) observer.unobserve(statsRef.current); };
  }, [hasStarted]);

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <Navbar />

      {/* Hero */}
      <section className="max-w-[1180px] mx-auto px-7 py-16 md:py-24 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent">
              By students, for students · FAST-NUCES
            </p>
            <h1 className="font-display font-semibold text-[46px] md:text-[54px] leading-[1.08] text-ink">
              Together, we can{" "}
              <span className="italic text-accent">make uni easier.</span>
            </h1>
            <p className="text-ink-2 text-[18px] leading-relaxed">
              Rate your professors, review courses, find a mentor in your field,
              and share what you know with students who come after you.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <Link
                to={localStorage.getItem("token") ? "/dashboard" : "/signup"}
                className="bg-accent text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-accent-ink transition-colors"
              >
                {localStorage.getItem("token") ? "Go to dashboard" : "Get started"}
              </Link>
              <Link
                to="/teachers"
                className="bg-surface text-ink border border-line font-semibold px-5 py-2.5 rounded-lg hover:bg-s2 transition-colors"
              >
                Browse reviews
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-line overflow-hidden shadow">
            <img
              src={homepageImg}
              alt="Students studying"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="max-w-[1180px] mx-auto px-7 pb-16 w-full">
        <div
          ref={statsRef}
          className="bg-surface border border-line rounded-xl grid grid-cols-1 md:grid-cols-3"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-center py-8 px-6 ${
                i < 2 ? "md:border-r border-line" : ""
              }`}
            >
              <span className="font-display font-semibold text-[40px] tracking-tight text-ink">
                {hasStarted ? (
                  <CountUp start={0} end={stat.end} duration={2} separator="," />
                ) : (
                  "0"
                )}
                {stat.suffix}
              </span>
              <span className="text-ink-2 text-sm mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features grid */}
      <section className="max-w-[1180px] mx-auto px-7 pb-24 w-full">
        <div className="text-center mb-12">
          <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent mb-3">
            What UniPal offers
          </p>
          <h2 className="font-display font-semibold text-[34px] text-ink">
            Everything in one place
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-surface border border-line rounded-xl p-6"
            >
              <div className="w-[42px] h-[42px] rounded-[10px] bg-accent-soft text-accent flex items-center justify-center mb-4">
                <Icon size={20} />
              </div>
              <h3 className="font-display font-semibold text-xl text-ink mb-2">
                {title}
              </h3>
              <p className="text-ink-2 text-[14.5px] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <Chatbot />
    </div>
  );
};

export default HomePage;
