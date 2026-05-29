import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import Navbar from "../../components/Navbar";
import Pagination from "../../components/Pagination";
import axios from "axios";

const BookDonation = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [books, setBooks]   = useState([]);
  const [page, setPage]     = useState(1);
  const [perPage, setPerPage] = useState(10);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/donation/DonatedBooks`)
      .then((res) => setBooks(res.data))
      .catch((err) => console.error("Error fetching books:", err));
  }, []);

  const filteredBooks = books.filter((book) =>
    [book.title, book.author, book.donatedBy?.name].some((field) =>
      field?.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const pagedBooks = perPage === "All"
    ? filteredBooks
    : filteredBooks.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <div className="max-w-[1100px] mx-auto px-7 py-10">
        {/* Page header */}
        <div className="mb-8">
          <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent mb-2">
            Community
          </p>
          <h1 className="font-display font-semibold text-[36px] text-ink leading-tight">
            Donated books
          </h1>
          <p className="text-ink-2 mt-1">
            Browse books shared by fellow students. Free to a good home.
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-[520px] mb-8">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-3" />
          <input
            type="text"
            placeholder="Search by title, author, or donor…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface border border-line rounded-lg pl-9 pr-3.5 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent-soft"
          />
        </div>

        {/* Book grid */}
        {filteredBooks.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-ink-2 text-[15px]">No matching books found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {pagedBooks.map((book) => (
              <div
                key={book._id}
                onClick={() => navigate(`/books/${book._id}`, { state: book })}
                className="bg-surface border border-line rounded-xl p-5 hover:border-accent-line hover:shadow transition-all cursor-pointer"
              >
                <h2 className="font-display font-semibold text-[18px] text-ink leading-snug mb-0.5">
                  {book.title}
                </h2>
                <p className="text-ink-2 italic text-[14px] mb-3">by {book.author}</p>

                <p className="text-ink-3 text-[13px] mb-3">
                  Condition: <span className="text-ink-2">{book.condition}</span>
                </p>

                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center text-[12.5px] font-semibold px-2.5 py-0.5 rounded-full ${
                      book.availability === "Available"
                        ? "text-success bg-success-soft"
                        : "text-ink-3 bg-s2"
                    }`}
                  >
                    {book.availability}
                  </span>
                  <p className="text-ink-3 text-[12.5px]">
                    Donated by {book.donatedBy?.name ?? "Anonymous"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <Pagination
          total={filteredBooks.length}
          perPage={perPage}
          page={page}
          onPageChange={setPage}
          onPerPageChange={(v) => { setPerPage(v); setPage(1); }}
        />
      </div>
    </div>
  );
};

export default BookDonation;
