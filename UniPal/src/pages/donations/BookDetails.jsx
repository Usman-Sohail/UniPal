import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const BookDetails = () => {
  const { id } = useParams();  // Get book ID from URL
  const [book, setBook] = useState(null);
  const [copied, setCopied] = useState({ email: false, phone: false });

  // Fetch the book data when the component mounts
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/donation/DonatedBooks/${id}`);
        setBook(res.data);  // Set the fetched book data
      } catch (err) {
        console.error("Error fetching book:", err);
      }
    };

    fetchBook();
  }, [id]);  // Re-fetch when `id` changes

  if (!book) return <p className="text-center text-gray-500">Book details not found.</p>;

  const email = book.EmailAddress || book.email || "donator@example.com";
  const phone = book.PhoneNumber || book.phone || "+1 (555) 123-4567";

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied({ ...copied, [type]: true });

    setTimeout(() => {
      setCopied({ ...copied, [type]: false });
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-blue-100 to-blue-300 p-10">
      {/* Book Details Section */}
      <div className="max-w-4xl w-full bg-white/90 backdrop-blur-md shadow-2xl rounded-xl p-10 border border-gray-300">
        <h2 className="text-4xl font-bold text-gray-900 text-center">
          {book.title}
        </h2>
        <p className="text-lg text-gray-700 italic text-center">
          by {book.author}
        </p>

        <div className="mt-6 space-y-4 text-lg">
          <p className="text-gray-800">
            <strong>📖 Condition:</strong> {book.condition}
          </p>
          <p>
            <strong>✅ Availability:</strong>{" "}
            <span
              className={`px-4 py-2 rounded-lg font-semibold text-lg ${
                book.availability === "Available"
                  ? "bg-green-200 text-green-800"
                  : "bg-red-200 text-red-800"
              }`}
            >
              {book.availability}
            </span>
          </p>
        </div>

        {/* Contact Details */}
        <div className="mt-8 p-6 bg-gray-100 rounded-lg shadow-inner">
          <h3 className="text-2xl font-semibold text-gray-900">
            📞 Contact Details
          </h3>

          {/* Email with Copy Button */}
          <div className="flex justify-between items-center text-gray-700 mt-3">
            <p>
              <strong>Email:</strong> {email}
            </p>
            <button
              onClick={() => handleCopy(email, "email")}
              className="px-3 py-1 bg-blue-500 text-white text-sm rounded-lg shadow hover:bg-blue-600 transition"
            >
              {copied.email ? "✅ Copied" : "📋 Copy"}
            </button>
          </div>

          {/* Phone with Copy Button */}
          <div className="flex justify-between items-center text-gray-700 mt-3">
            <p>
              <strong>Phone:</strong> {phone}
            </p>
            <button
              onClick={() => handleCopy(phone, "phone")}
              className="px-3 py-1 bg-blue-500 text-white text-sm rounded-lg shadow hover:bg-blue-600 transition"
            >
              {copied.phone ? "✅ Copied" : "📋 Copy"}
            </button>
          </div>

          <p className="text-gray-700 mt-3">
            <strong>Preferred Contact:</strong>{" "}
            {book.preferredContactMethod || "Email"}
          </p>
        </div>

        <p className="mt-6 text-gray-500 text-lg text-center">
          📌 Donated by: <strong>{book.donatedBy || "Anonymous"}</strong>
        </p>
      </div>
    </div>
  );
};

export default BookDetails;
