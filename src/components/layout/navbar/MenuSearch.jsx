import React from "react";
import { FiSearch } from "react-icons/fi";

const MenuSearch = () => {
  return (
    <div className="relative lg:mr-15 lgx:mr-20 duration-700 ease-in-out">
      <input
        className="xsl:w-20 sm:w-60 md:w-150 lg:w-190 lgx:w-240 h-10 pl-5 pr-16 rounded-4xl bg-[#F5F7FF] outline-0 placeholder:font-DM placeholder:font-normal placeholder:text-sm placeholder:text-[#A2A6B0]"
        type="text" placeholder="Search entire store here..."
      />
      <button className="cursor-pointer">
        <FiSearch className="text-xl absolute top-1/2 -translate-y-1/2 right-6" />
      </button>
    </div>
  );
};

export default MenuSearch;
