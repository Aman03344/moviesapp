import React from "react";
import MovieList from "./MovieList";
import { useLocation, useNavigate } from "react-router-dom";

const SearchedPage = () => {
  const navigate = useNavigate()
  const location = useLocation();
  const { results, query } = location.state || { results: [] };

  // Agar result empty hai
  if (results.length === 0) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-[#183230]">
        <h1 className="text-xl sm:text-2xl text-gray-300 font-medium">
          No movies found "{query}"
        </h1>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#183230]">
      {/* Heading */}
      <div className="w-full p-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-green-400 hover:text-green-300 mb-6 transition-colors"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Results
        </button>
        <h1 className="text-2xl sm:text-3xl text-white font-semibold">
          Search Results
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          {results.length} movie{results.length > 1 && "s"} found
        </p>
      </div>

      {/* Movies Grid */}
      <section className="px-6 pb-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
        {results.map((movie) => (
          <MovieList key={movie.id} movie={movie} />
        ))}
      </section>
    </div>
  );
};

export default SearchedPage;
