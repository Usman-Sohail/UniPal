import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Navbar from "../components/Navbar";

const FAQS = [
  {
    question: "How do I register on UniPal?",
    answer:
      "Sign up with your email address and a password. That's it , you can start browsing teacher and course reviews right away. Your profile can be filled out later.",
  },
  {
    question: "Can I rate my professors?",
    answer:
      "Yes. Go to the Teachers section, find your professor, and submit a review. You score across seven dimensions including teaching methodology, clarity, and grading style. A weighted overall score is calculated automatically.",
  },
  {
    question: "How do course reviews work?",
    answer:
      "Navigate to Courses, search by name, and submit a review with difficulty, workload, materials quality, pros and cons, and whether you'd recommend the course.",
  },
  {
    question: "Is there a mentorship program?",
    answer:
      "Yes. Browse mentor profiles under the Mentorship section. Each profile shows their background, skills, availability, and mentorship plan. Send a request and a free chat opens once the mentor accepts.",
  },
  {
    question: "Can I donate or receive textbooks?",
    answer:
      "Yes. Go to Book Donation to browse what other students are offering, or log in and use your dashboard to donate a book you no longer need.",
  },
  {
    question: "How do I ask a question in the forum?",
    answer:
      "Open the Discussion Forum from the navigation menu and click New post. Your question will be visible to all students and you can receive replies and upvotes.",
  },
  {
    question: "Who can become a mentor?",
    answer:
      "Any professional or senior student can sign up as a mentor. Use the Mentor sign up page to create your account, then fill in your profile via the Mentor Dashboard.",
  },
  {
    question: "Is UniPal available on mobile?",
    answer:
      "Yes. The interface is responsive and works on any screen size through the browser.",
  },
  {
    question: "How do I report inappropriate content?",
    answer:
      "We are still building out the report flow. For now, reach out to us directly at unipal@gmail.com.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-[720px] mx-auto px-7 py-10">
        <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent mb-2">
          Help
        </p>
        <h1 className="font-display font-semibold text-[36px] text-ink leading-tight mb-2">
          Frequently asked questions
        </h1>
        <p className="text-ink-2 mb-8">
          Common questions about using UniPal. Can't find what you're looking for? Email us at unipal@gmail.com.
        </p>

        <div className="space-y-2">
          {FAQS.map((faq, i) => {
            const isOpen = activeIndex === i;
            return (
              <div
                key={i}
                className="bg-surface border border-line rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-s2 transition-colors"
                >
                  <span className="font-semibold text-[14.5px] text-ink">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={17}
                    className={`shrink-0 text-ink-3 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 border-t border-line-2">
                    <p className="text-ink-2 text-[14px] leading-relaxed pt-3">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
