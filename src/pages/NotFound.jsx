import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function NotFound() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-grow flex items-center justify-center bg-[#f7f2d5] py-16 px-4">
        <div className="text-center">
          <h1 className="text-6xl sm:text-8xl font-bold text-gray-900 mb-4">
            404
          </h1>
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">
            Page Not Found
          </h2>
          <p className="text-gray-600 mb-8">
            The page you are looking for doesn&apos;t exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:bg-gray-700"
          >
            Back to Home
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default NotFound;
