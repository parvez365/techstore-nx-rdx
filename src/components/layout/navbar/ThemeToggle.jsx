'use client';
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

const ThemeToggle = () => {
  const [mounted, setMounted] = useState(false);
  const {theme, setTheme} = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleToggle = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  if (!mounted) {
    return <div className="w-5 h-5 transition"></div>;
  }
  
  return (
    <button className="hidden xsl:block w-5 h-5 transition" onClick={handleToggle} suppressHydrationWarning>
      { theme === "dark" ? (
        <FaSun size={20} className="text-fieldCuz lg:text-darkCuz cursor-pointer" />
      ) : ( 
        <FaMoon size={18} className="text-fieldCuz lg:text-darkCuz cursor-pointer" />
        )
      }
    </button>
  );
};

export default ThemeToggle;
