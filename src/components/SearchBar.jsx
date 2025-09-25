import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import MovieGroup from "./MovieGroup";
import { useNavigate } from "react-router-dom";
import { searchMovies } from "../features/movieSlice";

const SearchBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const {movies} = useSelector((state) => state.movies)

 const handleSub = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    // 🔹 Filter locally
    const filtered = movies.filter((movie) =>
      movie?.originalTitle?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // 🔹 Navigate to /search and pass filtered data
    navigate("/search", { state: { results: filtered, query: searchQuery } });
  };

  return (
    <section className="w-full px-6 py-6">
      <form
        onSubmit={handleSub}
        className="flex flex-col sm:flex-row items-center gap-4 bg-[#0F2A28] p-6 rounded-xl shadow-lg"
      >
        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search movies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full sm:flex-1 px-4 py-3 rounded-lg bg-[#183230] text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-white transition-all duration-200"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-[#183230]  font-semibold rounded-lg border transition-colors duration-200 shadow-md"
        >
          Search
        </button>
      </form>

      {/* 🎬 Movies Group */}
      <MovieGroup />
    </section>
  );
};

export default SearchBar;
