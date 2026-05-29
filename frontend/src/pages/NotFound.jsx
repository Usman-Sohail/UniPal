import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <div className="flex flex-col items-center justify-center h-[calc(100vh-68px)] text-center px-6">
        <p className="font-mono text-[11px] tracking-[.14em] uppercase text-accent mb-4">404</p>
        <h1 className="font-display font-semibold text-[42px] text-ink leading-tight mb-3">
          Page not found
        </h1>
        <p className="text-ink-2 text-[15px] max-w-[380px] mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-accent text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-accent-ink transition-colors"
        >
          Back to home
        </button>
      </div>
    </div>
  );
};

export default NotFound;
