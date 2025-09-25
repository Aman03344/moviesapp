import React from "react";

const Genres = ({genre}) => {
  return (
    <span  className="bg-green-600 px-3 py-1 rounded-full text-sm">
      {genre}
    </span>
  );
};

export default Genres;
