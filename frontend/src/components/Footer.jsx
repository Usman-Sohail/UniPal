import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#1F1B17]">
      <div className="max-w-[1180px] mx-auto px-7 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Col 1 — brand */}
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-[30px] h-[30px] rounded-lg bg-white/10 flex items-center justify-center text-white font-display font-semibold text-lg">
              U
            </div>
            <span className="font-display font-semibold text-white text-xl">UniPal</span>
          </div>
          <p className="text-[#B3A998] text-[14.5px] mt-4 leading-relaxed">
            Built by FAST-NUCES students. Rate professors, review courses,
            find a mentor, and pass on books you no longer need.
          </p>
        </div>

        {/* Col 2 — navigation */}
        <div>
          <p className="font-mono text-[11px] tracking-[.12em] uppercase text-[#8A8170] mb-4">
            Explore
          </p>
          <ul className="space-y-0.5">
            {[
              { to: "/",               label: "Home" },
              { to: "/teachers",       label: "Teachers" },
              { to: "/courses",        label: "Courses" },
              { to: "/mentorsbrowsing",label: "Mentorship" },
              { to: "/faq",            label: "FAQ" },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="block text-[#D8D0C3] text-[14.5px] py-1 hover:text-white transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 — contact */}
        <div>
          <p className="font-mono text-[11px] tracking-[.12em] uppercase text-[#8A8170] mb-4">
            Contact
          </p>
          <address className="not-italic text-[#D8D0C3] text-[14.5px] leading-[1.7]">
            FAST-NUCES<br />
            Lahore, Pakistan<br />
            <a href="mailto:unipal@gmail.com" className="hover:text-white transition-colors">
              unipal@gmail.com
            </a>
          </address>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1180px] mx-auto px-7 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span className="text-[#8A8170] text-[12.5px]">
            © {new Date().getFullYear()} UniPal · a student project
          </span>
          <span className="text-[#8A8170] text-[12.5px] font-mono">
            Made in Lahore
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
