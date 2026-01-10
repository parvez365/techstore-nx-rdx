"use client";
import React, { useCallback } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { clearSearch, setSearchQuery } from "./searchSlice";

const MenuSearch = () => {
  const dispatch = useDispatch();
  const searchQuery = useSelector((state) => state.search?.query || "");
  
  const handleSearchChange = useCallback((e) => {
    dispatch(setSearchQuery(e.target.value));
  }, [dispatch]);

  const handleClearSearch = useCallback(() => {
    dispatch(clearSearch());
  }, [dispatch]);

  return (
    <div className="relative my-2 lg:my-0 lg:mr-12 xl:mr-16">
      <input 
        type="text"
        value={searchQuery || ""}
        onChange={handleSearchChange}
        placeholder="Search for Products, Brands..."
        className="w-44 xsl:w-46 xs:w-54 sm:w-60 md:w-128 lg:w-190 xl:w-230 h-10 pl-4 md:pl-5 pr-10 md:pr-16 rounded-4xl bg-gray-200 outline-0 placeholder:font-normal placeholder:text-sm placeholder:text-hoverCuz focus:text-sm focus:text-black focus:bg-white focus:border focus:border-blue-400 transition-all"
      />
      <div className="absolute right-3 md:right-4 top-1/2 transform -translate-y-1/2">
        {searchQuery ? (
          <button 
            onClick={handleClearSearch}
            className="text-gray-500 hover:text-gray-700 text-sm font-medium"
            aria-label="Clear search"
          >
            <FiX className="mt-2 font-medium text-xl text-darkCuz"/>
          </button>
         ) : (
          <FiSearch className="font-medium text-xl text-gray-400" />
        )}
      </div>
    </div>
  );
};

export default MenuSearch;