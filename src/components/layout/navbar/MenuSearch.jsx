import React from "react";
import { FiSearch } from "react-icons/fi";

const MenuSearch = () => {
  return (
    <div className="relative lg:mr-12 lgx:mr-20 duration-700 ease-in-out">
      <input
        type="text" id="text" name="text" placeholder="Search for Products, Brands..."
        className="w-48 xs:w-54 sm:w-60 md:w-128 lg:w-190 xl:w-230 h-10 pl-4 md:pl-5 pr-10 md:pr-16 rounded-4xl bg-gray-200 outline-0 placeholder:font-normal placeholder:text-sm placeholder:text-hoverCuz focus:text-sm focus:text-black"
      />
      <button className="cursor-pointer">
        <FiSearch className="absolute top-1/2 -translate-y-1/2 right-4 md:right-6 text-xl text-black" />
      </button>
    </div>
  );
};

export default MenuSearch;
