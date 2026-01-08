import React, { useContext } from "react";
import { FaUserCircle } from "react-icons/fa";
import { TitleContext } from "../context/TitleContext";

const Navbar = () => {
  const { title } = useContext(TitleContext);

  return (
    <header className="h-16 bg-slate-800 text-white border-b flex items-center justify-between px-6 shadow-sm">

      {/* Center - Dynamic Title */}
      <div className="text-lg font-medium text-white">
        {title}
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 cursor-pointer">
        <FaUserCircle className="text-3xl text-white" />
        <span className="text-sm font-medium text-white">
          Shreyash
        </span>
      </div>
    </header>
  );
};

export default Navbar;
