import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { ChevronLeft, Copy, Check } from "lucide-react";
import axios from "axios";
import Navbar from "../../components/Navbar";

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [copied, setCopied] = useState({ email: false, phone: false });

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/donation/DonatedBooks/${id}`)
      .then((res) => setBook(res.data))
      .catch((err) => console.error("Error fetching book:", err));
  }, [id]);

  if (!book) {
    return (
      <div className="min-h-screen bg-bg">
        <Navbar />
        <div className="flex justify-center items-center h-64">
          <p className="text-ink-2">Loading…</p>
        </div>
      </div>
    );
  }

  const email = book.EmailAddress || book.email || "";
  const phone = book.PhoneNumber || book.phone || "";

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied((prev) => ({ ...prev, [type]: true }));
    setTimeout(() => setCopied((prev) => ({ ...prev, [type]: false })), 2000);
  };

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-[720px] mx-auto px-7 py-10">
        {/* Back */}
        <button
          onClick={() => navigate("/bookdonation")}
          className="flex items-center gap-1.5 bg-transparent text-ink font-semibold px-3 py-2 rounded-lg hover:bg-s2 transition-colors mb-6 -ml-3"
        >
          <ChevronLeft size={18} />
          All books
        </button>

        {/* Main card */}
        <div className="bg-surface border border-line rounded-xl p-7 mb-5">
          <h1 className="font-display font-semibold text-[30px] text-ink leading-tight mb-1">
            {book.title}
          </h1>
          <p className="text-ink-2 italic text-[15px] mb-5">by {book.author}</p>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-[13px] font-medium text-ink-3 w-28 shrink-0">Condition</span>
              <span className="text-ink text-[14px]">{book.condition}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[13px] font-medium text-ink-3 w-28 shrink-0">Availability</span>
              <span
                className={`inline-flex items-center text-[12.5px] font-semibold px-2.5 py-0.5 rounded-full ${
                  book.availability === "Available"
                    ? "text-success bg-success-soft"
                    : "text-ink-3 bg-s2"
                }`}
              >
                {book.availability}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[13px] font-medium text-ink-3 w-28 shrink-0">Donated by</span>
              <span className="text-ink text-[14px]">{book.donatedBy || "Anonymous"}</span>
            </div>
          </div>
        </div>

        {/* Contact card */}
        <div className="bg-surface border border-line rounded-xl p-7">
          <h2 className="font-display font-semibold text-[19px] text-ink mb-4">
            Contact donor
          </h2>

          <div className="space-y-3">
            {email && (
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[12.5px] font-medium text-ink-3 mb-0.5">Email</p>
                  <p className="text-ink text-[14px]">{email}</p>
                </div>
                <button
                  onClick={() => handleCopy(email, "email")}
                  className="shrink-0 flex items-center gap-1.5 bg-surface border border-line text-ink-2 font-semibold text-[13px] px-3 py-2 rounded-lg hover:bg-s2 transition-colors"
                >
                  {copied.email ? (
                    <><Check size={14} className="text-success" /> Copied</>
                  ) : (
                    <><Copy size={14} /> Copy</>
                  )}
                </button>
              </div>
            )}

            {phone && (
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[12.5px] font-medium text-ink-3 mb-0.5">Phone</p>
                  <p className="text-ink text-[14px]">{phone}</p>
                </div>
                <button
                  onClick={() => handleCopy(phone, "phone")}
                  className="shrink-0 flex items-center gap-1.5 bg-surface border border-line text-ink-2 font-semibold text-[13px] px-3 py-2 rounded-lg hover:bg-s2 transition-colors"
                >
                  {copied.phone ? (
                    <><Check size={14} className="text-success" /> Copied</>
                  ) : (
                    <><Copy size={14} /> Copy</>
                  )}
                </button>
              </div>
            )}

            {book.preferredContactMethod && (
              <div>
                <p className="text-[12.5px] font-medium text-ink-3 mb-0.5">Preferred method</p>
                <p className="text-ink text-[14px]">{book.preferredContactMethod}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
