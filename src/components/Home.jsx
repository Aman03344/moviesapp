import React from "react";
import SearchBar from "./SearchBar";

const Home = () => {
  return (
    <main className="w-full min-h-screen bg-[#183230] text-white">
      <SearchBar /> {/* Search + Filters + Movies */}
    </main>
  );
};

export default Home;
