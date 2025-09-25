import React, { useEffect, useState } from "react";
import MovieList from "./MovieList";
import { useDispatch, useSelector } from "react-redux";
import { getAllMovies } from "../features/movieSlice";

const MovieGroup = () => {
  const { movies, isLoading, isError } = useSelector((state) => state.movies);
  const dispatch = useDispatch();

  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");

  useEffect(() => {
    dispatch(getAllMovies());
  }, [dispatch]);

  // 🔹 Filtered movies logic
  const filteredMovies = movies.filter((movie) => {
    const matchYear = year ? movie.startYear == year : true;
    const matchGenre = genre ? movie.genres?.includes(genre) : true;
    const matchRating = rating ? movie?.rating?.aggregateRating >= rating : true;
    return matchYear && matchGenre && matchRating;
  });

  const handleClear =()=>{
    setGenre("")
    setYear("")
    setRating("")
  }

  return (
    <div className="px-6 pb-10">
      {/* Filter Bar */}
      <div className="flex flex-wrap gap-4 bg-[#0F2A28] p-4 rounded-lg mb-6 mt-4">
        {/* Year Filter */}
        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="px-3 py-2 rounded bg-[#183230] text-white"
        />

        {/* Genre Filter */}
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="px-3 py-2 rounded bg-[#183230] text-white"
        >
          <option value="">All Genres</option>
          <option value="Drama">Drama</option>
          <option value="Action">Action</option>
          <option value="Comedy">Comedy</option>
          <option value="Romance">Romance</option>
        </select>

        {/* Rating Filter */}
        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="px-3 py-2 rounded bg-[#183230] text-white"
        >
          <option value="">All Ratings</option>
          <option value="9">9+</option>
          <option value="8">8+</option>
          <option value="7">7+</option>
          <option value="6">6+</option>
        </select>

        <button onClick={handleClear} className=" border px-4 rounded-xl">clear</button>
      </div>

      {/* Movies Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {filteredMovies.map((movie) => (
          <MovieList key={movie.id} movie={movie} />
        ))}
      </section>
    </div>
  );
};

export default MovieGroup;
