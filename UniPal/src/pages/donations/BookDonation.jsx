import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from '../../components/Navbar';
import axios from 'axios';

const BookDonation = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [books, setBooks] = useState([]);

  // Fetch books on component mount
  useEffect(() => {
    console.log("Fetching books...",);
    const fetchBooks = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/donation/DonatedBooks');
        setBooks(res.data);
      } catch (err) {
        console.error("Error fetching books:", err);
      }
    };

    fetchBooks();
  }, []);

  // Filtered books based on search
  const filteredBooks = books.filter((book) =>
    [book.title, book.author, book.donatedBy?.name].some(field =>
      field?.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <>
      <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
        <Navbar />
      </div>

      <div
        className="min-h-screen flex flex-col items-center p-10 pt-24"
        style={{
          background: "linear-gradient(to right, #a1c4fd, #c2e9fb)",
        }}
      >
        <h1 className="text-4xl font-extrabold mb-8 text-gray-800">
          📚 Donated Books
        </h1>

        <input
          type="text"
          placeholder="🔍 Search by title, author, or donor..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full max-w-3xl px-4 py-2 mb-6 text-gray-700 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => (
              <div
                key={book._id}
                onClick={() => navigate(`/books/${book._id}`, { state: book })}
                className="cursor-pointer border border-gray-200 p-6 rounded-xl shadow-lg bg-white/50 backdrop-blur-md hover:shadow-2xl transition-transform transform hover:scale-105"
              >
                <h2 className="text-xl font-semibold text-gray-900">{book.title}</h2>
                <p className="text-gray-700 italic">by {book.author}</p>
                <p className="text-sm mt-3 text-gray-800 mb-2">
                  <strong>Condition:</strong> {book.condition}
                </p>
                <p className="text-sm">
                  <strong>Availability:</strong>{" "}
                  <span
                    className={`px-3 py-1 rounded text-sm font-semibold ${
                      book.availability === "Available"
                        ? "bg-green-200 text-green-800"
                        : "bg-red-200 text-red-800"
                    }`}
                  >
                    {book.availability}
                  </span>
                </p>
                <p className="text-gray-700 mt-2">📌 Donated by: {book.donatedBy?.name}</p>
              </div>
            ))
          ) : (
            <p className="text-lg text-gray-700 col-span-full mt-4">
              ❌ No matching books found.
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default BookDonation;
