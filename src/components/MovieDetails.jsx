import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getSingleMovie } from "../features/movieSlice";
import Genres from "./Genres";

const MovieDetails = () => {
  const { movie, isLoading, isError, message } = useSelector(
    (state) => state.movies
  );
  const { movieId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(getSingleMovie(movieId));
  }, []);

  if (isLoading) {
    return (
      <h1 className="text-2xl font-bold text-white">Loading details....</h1>
    );
  }

  const formatRuntime = (seconds) => {
    if (!seconds) return "N/A";
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const formatType = (type) => {
    const typeMap = {
      movie: "Movie",
      tvSeries: "TV Series",
      tvMiniSeries: "Mini Series",
      tvMovie: "TV Movie",
    };
    return typeMap[type] || type;
  };

  const getRatingColor = (rating) => {
    if (rating >= 8) return "text-green-400";
    if (rating >= 6) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <>
      {isLoading ? (
        <h1>Loading details...</h1>
      ) : (
        <div className="min-h-screen bg-[#0f2a28] text-white">
          {/* Back Button */}
          <div className="container mx-auto px-4 py-6">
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
          </div>

          {/* Hero Section */}
          <div className="bg-[#183230]">
            <div className="container mx-auto px-4 py-8">
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Poster */}
                <div className="flex-shrink-0">
                  <img
                    src={movie?.primaryImage?.url}
                    alt={movie?.primaryTitle}
                    className="md:w-80 w-full h-120 object-cover bg-[#183230] rounded-2xl shadow-2xl"
                  />
                </div>

                {/* Movie Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-4xl lg:text-5xl font-bold mb-2">
                        {movie?.primaryTitle}
                      </h1>
                      <div className="flex items-center space-x-4 text-gray-300 mb-4">
                        <span>{movie?.startYear}</span>
                        <span>•</span>
                        <span>{movie?.type}</span>
                        <span>•</span>
                        <span>{formatRuntime(movie?.runtimeSeconds)}</span>
                      </div>
                    </div>

                    {movie.rating && (
                      <div className="text-right">
                        <div
                          className={`text-3xl font-bold ${getRatingColor(
                            movie?.rating?.aggregateRating
                          )}`}
                        >
                          {movie?.rating?.aggregateRating}/10
                        </div>
                        <div className="text-sm text-gray-400">
                          {movie?.rating?.voteCount.toLocaleString()} votes
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Genres */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {movie?.genres?.map((genre) => (
                      <Genres key={genre} genre={genre} />
                    ))}
                  </div>

                  {/* Plot */}
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-3">Synopsis</h3>
                    <p className="text-gray-300 leading-relaxed">
                      {movie?.plot}
                    </p>
                  </div>

                  {/* Quick Facts */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-green-400">Countrys</h4>
                      <p>
                        {movie?.originCountries
                          ?.map((country) => country.name)
                          .join(", ") || "Not specified"}{" "}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-green-400">Language</h4>
                      <p>
                        {movie?.spokenLanguages
                          ?.map((country) => country.name)
                          .join(", ") || "Not specified"}{" "}
                      </p>{" "}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-4">
                    <button className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-semibold transition-colors">
                      Add to Watchlist
                    </button>
                    <button className="border border-green-600 text-green-400 hover:bg-green-600 hover:text-white px-6 py-3 rounded-xl font-semibold transition-colors">
                      Rate This Title
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Casts Section */}
          <div className="container mx-auto px-4 py-12">
            {/* Directors */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Directors</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {movie?.directors?.map((director) => (
                  <div
                    key={director?.id}
                    className="bg-[#183230] rounded-2xl p-4 flex items-center space-x-4"
                  >
                    <img
                      src={director?.primaryImage?.url}
                      alt={director?.displayName}
                      className="w-17 h-17 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold">{director?.displayName}</h3>
                      <p className="text-sm text-gray-400">Director</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Writers */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Writers</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {movie?.writers?.map((writer) => (
                  <div
                    key={writer?.id}
                    className="bg-[#183230] rounded-2xl p-4"
                  >
                    <h3 className="font-semibold mb-2">
                      {writer?.displayName}
                    </h3>
                    <p className="text-sm text-gray-400">Writer</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Stars */}

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Cast</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {movie?.stars?.map((star) => (
                  <div
                    key={star?.id}
                    className="bg-[#183230] rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-200"
                  >
                    <img
                      src={star?.primaryImage?.url}
                      alt={star?.displayName}
                      className="w-full h-80 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-sm mb-1">
                        {star?.displayName}
                      </h3>
                      <p className="text-xs text-gray-400">Actor</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Additional Details */}
            <section className="bg-[#183230] rounded-2xl p-6">
              <h2 className="text-2xl font-bold mb-6">
                Additional Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-green-400 mb-3">
                    Technical Details
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Type:</span>
                      <span>{formatType(movie.type)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Runtime:</span>
                      <span>{formatRuntime(movie.runtimeSeconds)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Release Year:</span>
                      <span>{movie.startYear}</span>
                    </div>
                    {/* <div className="flex justify-between">
                      <span className="text-gray-400">Content Rating:</span>
                      <span>TV-MA</span>
                    </div> */}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-green-400 mb-3">
                    Production
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Country:</span>
                      <span>
                        {movie?.originCountries?.map((c) => c.name).join(", ")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Language:</span>
                      <span>
                        {movie?.spokenLanguages?.map((l) => l?.name).join(", ")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Genre Tags:</span>
                      <span>{movie?.genres?.join(", ")}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}
    </>
  );
};

export default MovieDetails;
