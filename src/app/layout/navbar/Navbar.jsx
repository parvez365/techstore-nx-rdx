"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiSearch, FiShoppingCart } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { toggleMiniCart, closeMiniCart } from "@/features/miniCart/miniCartSlice";

import Header from "../header/Header";
import HoverMenu from "./HoverMenu/HoverMenuCom";
import ResponsiveMenu from "./ResponsiveMenu";
import ThemeToggle from "./ThemeToggle";
import MenuSearch from "@/features/search/MenuSearch";
import MiniCart from "@/features/miniCart/MiniCart";
import MenuUser from "./MenuUser";
import MenuData from "./MenuData";

import Flex from "@/components/layer/Flex";
import Logo from "@/assets/logo/Logo.png";
import prvz from "@/assets/images/prvz.png";

const Navbar = () => {
  let navbarMenu = MenuData;

  const [showSearch, setShowSearch] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const cart = useSelector((state) => state.productsCart?.cartItems);
  const miniCartOpen = useSelector((state) => state.miniCart?.isMiniCartOpen);

  const dispatch = useDispatch();
  const pathname = usePathname();

  const isActive = (path) => {
    return pathname === path || (path !== "/" && pathname.startsWith(path))
  }

  const handleSearch = () => {
    setShowSearch(!showSearch)
  }

  const userRef = useRef(null)
  const cartRef = useRef(null)

  useEffect(()=>{
    const handleCloseUserMenu = function (e) {
      if (userRef.current && !userRef.current.contains(e.target)) {
        setShowUserMenu(false)
      }
    }
    document.addEventListener("mousedown", handleCloseUserMenu);
    return () => {
      document.removeEventListener("mousedown", handleCloseUserMenu);
    };
  },[]);

  const handleCartClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    
    if (showUserMenu) {
      setShowUserMenu(false);
    }
    
    dispatch(toggleMiniCart());
  };

  const handleUserClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    
    if (miniCartOpen) {
      dispatch(closeMiniCart());
    }
    
    setShowUserMenu(!showUserMenu);
  }

  return (
   <>
    <div className="fixed top-0 w-full z-40">
      <Header />
      {/* Navbar Part Start */}
      <nav className="bg-secondary lg:bg-fieldCuz border-t border-b border-borderCuz">
        <div className="max-w-7xl mx-auto px-1 relative">
          <div className="py-1.5 flex items-center justify-between">
            <Link href="/" className="hidden lg:block px-1 py-2">
              <Image src={Logo} alt="Navbar Logo" />
            </Link>
            <div className={`flex items-center justify-between ${showSearch ? "hidden" : "block"}`}>
              <div className="hidden lg:block">
                <ul className="flex items-center justify-between">
                  {navbarMenu.map((item) => (
                    <li key={item.id} className="group">
                      <Link href={item.path}
                        className={`mx-1.5 px-0.75 lgx:px-1.5 py-4 font-semibold text-[13px] lgx:text-sm text-black ${ isActive(item.path) ? 'text-secondary' : '' } cursor-pointer inline-block`}
                      >
                        {item.name}
                      </Link>
                      {/* Hover Menu Part */}
                      <div className="w-full h-142.5 absolute left-0 top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                        <HoverMenu item={item} />
                      </div>
                      
                    </li>
                  ))}
                  <button className="hidden lgx:block lgx:ml-2 px-3 lgx:px-5 py-1.5 border-3 border-secondary rounded-4xl font-semibold capitalize text-xs lgx:text-sm text-secondary cursor-pointer">
                    our deals
                  </button>
                </ul>
              </div>
              {/* Mobile Menu Part */}
              <ResponsiveMenu />

            </div>
            <Flex className="items-center gap-2.5 xs:gap-4 lgx:gap-6">
              {/* Search Bar Part */}
              <div className="hidden lg:block relative">
                { !showSearch ? ( 
                  <button onClick={handleSearch} aria-label="Open search">
                    <FiSearch size={22} className="absolute top-0.5 right-0 text-black cursor-pointer" />
                  </button>
                ) : (
                  <div className="flex items-center">
                    <button onClick={handleSearch} aria-label="Close search">
                      <IoCloseSharp size={22} className="absolute top-2.25 right-0 text-black cursor-pointer" />
                    </button>
                    <MenuSearch />
                  </div>
                )}
              </div>
              {/* Mobile Search bar  */}
              <div className="block lg:hidden">
                <MenuSearch />
              </div>

              {/* Dark ThemeToggle Part */}
              <ThemeToggle />

              {/* Shopping Cart Part */}
              <div className="mt-2 relative">
                <span className="absolute -top-2 -right-3 w-4 h-4 rounded-full bg-fieldCuz lg:bg-secondary flex items-center justify-center font-medium text-xs text-secondary lg:text-white">
                  {cart.length}
                </span>
                <button
                  ref={cartRef}
                  onClick={handleCartClick} 
                  className="inline-block relative z-10"
                  data-cart-button="true"
                >
                  <FiShoppingCart className="text-xl text-white lg:text-black cursor-pointer" />
                </button>
                {miniCartOpen && <MiniCart />}
              </div>

              {/* Profile Account Part */}
              <div className="ml-2 relative" ref={userRef}>
                <div className="flex items-center justify-center w-9 h-9 rounded-full border-3 border-borderCuz">
                  <button 
                    onClick={handleUserClick}
                    aria-label="User menu"
                  >
                    <Image src={prvz} alt="User Profile" className="w-8.75 h-8.75 rounded-full p-0.5 cursor-pointer" />
                  </button>
                </div>
                {showUserMenu && <MenuUser />}
              </div>
            </Flex>
          </div>
        </div>
      </nav>
    </div> 
   </> 
  );
};

export default Navbar;