'use client';
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { FaMoon, FaSun } from "react-icons/fa";

const ThemeToggle = () => {
  const {theme, setTheme} = useTheme();

  const handleToggle = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };
  
  return (
    <button className="hidden xs:block" onClick={handleToggle} suppressHydrationWarning>
      { theme === "light" ? (
          <FaMoon size={18} className="text-darkCuz cursor-pointer" />
        ) : ( 
          <FaSun size={20} className="text-white cursor-pointer" />
        )
      }
    </button>
  );
};

export default ThemeToggle;
