import React from "react";
import { Link } from "react-router-dom";

const MovieList = ({ movie }) => {
  return (
    <Link to={`/details/${movie?.id}`}>
      <div className="bg-[#0F2A28] rounded-2xl  overflow-hidden hover:scale-105 hover:shadow-xl hover:shadow-emerald-500/20 transition-all duration-300">
        
        {/* Image + Gradient Overlay */}
        <div className="relative w-full h-100">
          <img
            src={movie?.primaryImage?.url}
            alt={movie?.originalTitle}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
          
          {/* Rating Badge */}
          <span className="absolute top-3 left-3 bg-yellow-400 text-black text-xs font-semibold px-2 py-1 rounded-md shadow">
            ⭐ {movie?.rating?.aggregateRating || "N/A"}
          </span>
        </div>

        {/* Content */}
        <div className="p-4">
          <h2 className="text-lg font-semibold truncate text-white">
            {movie?.originalTitle}
          </h2>
          <p className="text-sm text-gray-400">
            Release: {movie?.startYear || "Unknown"}
          </p>

          <div className="flex justify-between items-center mt-3 text-sm">
            <span className="text-gray-300">
              🎬 {movie?.type || "Movie"}
            </span>
            <span className="text-gray-400">
              {movie?.rating?.voteCount.toLocaleString() || "No"} votes
              
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MovieList;
