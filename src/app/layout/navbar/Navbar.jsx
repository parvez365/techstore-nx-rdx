"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiSearch, FiShoppingCart } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { closeMiniCart, toggleMiniCart } from "@/features/miniCart/miniCartSlice";

import Header from "../header/Header";
import ResponsiveMenu from "./ResponsiveMenu";
import ProductCard from "@/features/products/ProductCard";
import HoverSlider from "./HoverMenu/HoverSlider";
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
  const [user, setUser] = useState(false);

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

  const cartRef = useRef(null)
  const userRef = useRef(null)

  useEffect(()=>{
    const handleClose = function (e) {
      const miniCartElement = document.querySelector('.miniCartComponent');
      if (cartRef.current && !cartRef.current.contains(e.target) &&
          miniCartElement && !miniCartElement.contains(e.target)) {
        dispatch(closeMiniCart());
      }
      if (userRef.current && !userRef.current.contains(e.target)) {
        setUser(false)
      }
    }
    document.addEventListener("mousedown", handleClose);
    return () => {
      document.removeEventListener("mousedown", handleClose);
    };
  },[dispatch]);

  const handleCartClick = () => {
    dispatch(toggleMiniCart());
    setUser(false);
  };

  const handleUserClick = () => {
    setUser(!user)
    if (!user) {
      dispatch(closeMiniCart());
    }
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
                        className={`mx-1.5 px-0.75 lgx:px-1.5 py-6 font-semibold text-[13px] lgx:text-sm text-black cursor-pointer ${ isActive(item.path) ? 'text-secondary' : '' }`}
                      >
                        {item.name}
                      </Link>

                      {/* Hover Menu Part Start  */}
                      {item.hoverMenuList && (
                        <div className="grid grid-cols-8 grid-rows-7 w-full h-142.5 border-1 border-borderCuz bg-fieldCuz group-hover:opacity-100 opacity-0 group-hover:visible invisible absolute top-17.25 left-0 z-50">
                          <div className="col-span-2 row-span-5 border-r border-borderCuz">
                            <ul>
                              {item.hoverMenuList.map((i) => (
                                <li key={i.id} className="group/inner_01 w-full p-4 hover:bg-gray-100">
                                  <Link href={i.path} 
                                    className={`font-semibold text-[13px] lgx:text-sm text-black cursor-pointer ${ isActive(i.path) ? 'text-secondary' : '' }`}
                                  >
                                    {i.name}
                                  </Link>

                                  {/* Inner Hover Menu Part Start - 01 */}
                                  {i.innerHoverMenuList_01 && (
                                    <div className="grid grid-cols-8 grid-rows-4 w-189 lgx:w-239.5 h-101.5 bg-fieldCuz group-hover/inner_01:opacity-100 opacity-0 group-hover/inner_01:visible invisible absolute top-0 left-63 lgx:left-79.75 z-30">
                                      <div className="col-span-3 lgx:col-span-2 row-span-4 bg-fieldCuz border-r border-borderCuz">
                                        <ul>
                                          {i.innerHoverMenuList_01.map((inner_01) => (
                                            <li key={inner_01.id} className="group/inner_02 w-full p-4 hover:bg-gray-100 relative">
                                              <Link href={inner_01.path} 
                                                className={`font-semibold text-[13px] lgx:text-sm text-black cursor-pointer ${ isActive(inner_01.path) ? 'text-secondary' : '' }`}
                                              >
                                                {inner_01.name}
                                              </Link>

                                              {/* Inner Hover Menu Part Start - 02 */}
                                              {inner_01.innerHoverMenuList_02 && (
                                                <div className="grid grid-cols-6 grid-rows-2 w-120.25 lgx:w-179.25 h-101.5 bg-fieldCuz group-hover/inner_02:opacity-100 opacity-0 group-hover/inner_02:visible invisible absolute top-0 left-69 lgx:left-59.75 z-30">
                                                  <div className="col-span-3 lgx:col-span-2 row-span-2 bg-fieldCuz border-l border-r border-borderCuz">
                                                    <ul>
                                                      {inner_01.innerHoverMenuList_02.map((inner_02) => (
                                                        <li key={inner_02.id} className="p-4 hover:bg-gray-100">
                                                          <Link href={inner_02.path} 
                                                            className={`font-semibold text-[13px] lgx:text-sm text-black cursor-pointer ${ isActive(inner_02.path) ? 'text-secondary' : '' }`}
                                                          >
                                                            {inner_02.name}
                                                          </Link>
                                                        </li>
                                                      ))}
                                                    </ul>
                                                  </div>
                                                  <div className="col-span-3 lgx:col-span-4 row-span-2">
                                                    <ProductCard startLimit={2} endLimit={4} showCount={1} flexGap="gap-3.25" MarginY="my-1.5" widthCuz="w-56" paddingCuz="p-4" imageWidth={138} imageHeight={120} paddingY="py-4" textCuz="text-lg" leadingCuz="leading-7" sortHidden="hidden" pagingHidden="hidden" />
                                                  </div>
                                                </div>
                                              )}
                                              {/* Inner Hover Menu Part End - 02 */}
                                                
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                      <div className="col-span-5 lgx:col-span-6 row-span-4">
                                        <ProductCard startLimit={1} endLimit={4} showCount={2} flexGap="gap-3.25" MarginY="my-1.5" widthCuz="w-56" paddingCuz="p-4" imageWidth={138} imageHeight={120} paddingY="py-4" textCuz="text-lg" leadingCuz="leading-7" sortHidden="hidden" pagingHidden="hidden" />
                                      </div>
                                    </div>
                                  )}
                                  {/* Inner Hover Menu Part End - 01 */}

                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="col-span-6 row-span-5">
                            <ProductCard startLimit={0} endLimit={4} showCount={3} flexGap="gap-3.25" MarginY="my-1.5" widthCuz="w-56" paddingCuz="p-4" imageWidth={138} imageHeight={120} paddingY="py-4" textCuz="text-lg" leadingCuz="leading-7" sortHidden="hidden" pagingHidden="hidden" />
                          </div>

                          {/* Hover BrandLogo slider part */}
                          <div className="col-span-8 row-span-2 p-4 border-t border-borderCuz">
                            <HoverSlider />
                          </div>
                        </div>
                      )}
                      {/* Hover Menu Part End  */}

                    </li>
                  ))}
                  <button className="hidden lgx:block lgx:ml-2 px-3 lgx:px-5 py-1.5 border-3 border-secondary rounded-4xl font-semibold capitalize text-xs lgx:text-sm text-secondary cursor-pointer">
                    our deals
                  </button>
                </ul>
              </div>
              {/* Mobile Menu  */}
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
              <div className="mt-2 relative" ref={cartRef}>
                <span className="absolute -top-2 -right-3 w-4 h-4 rounded-full bg-fieldCuz lg:bg-secondary flex items-center justify-center font-medium text-xs text-secondary lg:text-white">
                  {cart.length}
                </span>
                <button
                  onClick={handleCartClick} 
                  className="inline-block relative z-10"
                >
                  <FiShoppingCart className="text-xl text-white lg:text-black cursor-pointer" />
                </button>
                { miniCartOpen && <MiniCart /> }
              </div>

              {/* Profile Account Part */}
              <div className="ml-2 relative" ref={userRef}>
                <div className="flex items-center justify-center w-9 h-9 rounded-full border-3 border-borderCuz">
                  <button onClick={handleUserClick}>
                    <Image src={prvz} alt="User Profile" className="w-8.75 h-8.75 rounded-full p-0.5 cursor-pointer" />
                  </button>
                </div>
                {user && <MenuUser />}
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