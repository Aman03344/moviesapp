import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full px-6 py-4 border-b-2 bg-[#0F2A28] border-[#16615c] flex items-center justify-center">
      <Link to={"/"} className="text-2xl font-semibold text-white">MovieApp</Link>
    
    </nav>
  );
};

export default Navbar;
