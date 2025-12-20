"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import React, { useState, useRef, useEffect } from "react";
import { FiSearch, FiShoppingCart } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
import { useSelector } from "react-redux";

import Container from "@/components/layer/Container";
import Flex from "@/components/layer/Flex";

import ResponsiveMenu from "./responsive/ResponsiveMenu";
import HoverProducts from "./HoverMenu/HoverProducts";
import HoverSlider from "./HoverMenu/HoverSlider";
import ThemeToggle from "./ThemeToggle";
import MenuSearch from "./MenuSearch";
import MenuCart from "./MenuCart";
import MenuUser from "./MenuUser";
import MenuData from "./MenuData";

import Logo from "@/assets/logo/Logo.png";
import prvz from "@/assets/images/prvz.png";

const Navbar = () => {
  let navbarMenu = MenuData;

  let [showSearch, setShowSearch] = useState(false);
  let [cart, setCart] = useState(false);
  let [user, setUser] = useState(false);

  const cartQnt = useSelector((state) => state.cart);
  const pathname = usePathname();

  const isActive = (path) => {
    return pathname === path || (path !== "/" && pathname.startsWith(path))
  }

  let handleSearch = () => {
    setShowSearch(!showSearch)
  }

  const cartRef = useRef(null)
  const userRef = useRef(null)

  useEffect(()=>{
    const handleClose = function (e) {
      if (cartRef.current && !cartRef.current.contains(e.target)) {
        setCart(false)
      }
      if (userRef.current && !userRef.current.contains(e.target)) {
        setUser(false)
      }
    }
    document.addEventListener("click", handleClose);
     return () => {
      document.removeEventListener("click", handleClose);
    };
  },[])

  return (
   <>
    <div className="hidden lg:block">
      <nav className="sticky top-0 border-t border-b border-borderCuz z-40">
        <Container className=" relative">
          <div className="py-1.5 flex items-center justify-between">
            <Link href="/" className="px-1 py-2">
              <Image src={Logo} alt="Navbar Logo" />
            </Link>
            <div className={`flex items-center justify-between ${showSearch ? "hidden" : "block"}`}>
              <ul className="flex items-center justify-between">
                {navbarMenu.map((item) => (
                  <li key={item.id} className="group">
                    <Link href={item.path} 
                      className={`mx-1.5 px-0.75 lgx:px-1.5 py-6 font-semibold text-[13px] lgx:text-sm cursor-pointer ${ isActive(item.path) ? 'text-secondary' : '' }`}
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
                                  className={`font-semibold text-[13px] lgx:text-sm leading-0 cursor-pointer ${ isActive(i.path) ? 'text-secondary' : '' }`}
                                >
                                  {i.name}
                                </Link>

                                {/* Inner Hover Menu Part Start - 01 */}
                                {i.innerHoverMenuList_01 && (
                                  <div className="grid grid-cols-8 grid-rows-4 w-239.5 h-101.5 group-hover/inner_01:opacity-100 opacity-0 group-hover/inner_01:visible invisible absolute top-0 left-64 lgx:left-79.75 z-30">
                                    <div className="col-span-2 row-span-4 bg-fieldCuz border-r border-borderCuz">
                                      <ul>
                                        {i.innerHoverMenuList_01.map((inner_01) => (
                                          <li key={inner_01.id} className="group/inner_02 w-full p-4 hover:bg-gray-100 relative">
                                            <Link href={inner_01.path} 
                                              className={`font-semibold text-[13px] lgx:text-sm cursor-pointer ${ isActive(inner_01.path) ? 'text-secondary' : '' }`}
                                            >
                                              {inner_01.name}
                                            </Link>

                                            {/* Inner Hover Menu Part Start - 02 */}
                                            {inner_01.innerHoverMenuList_02 && (
                                              <div className="grid grid-cols-6 grid-rows-2 w-179.25 h-101.5 group-hover/inner_02:opacity-100 opacity-0 group-hover/inner_02:visible invisible absolute top-0 left-59.75 z-30">
                                                <div className="col-span-2 row-span-2 bg-fieldCuz border-l border-r border-borderCuz">
                                                  <ul>
                                                    {inner_01.innerHoverMenuList_02.map((inner_02) => (
                                                      <li key={inner_02.id} className="p-4 hover:bg-gray-100">
                                                        <Link href={inner_02.path} 
                                                          className={`font-semibold text-[13px] lgx:text-sm cursor-pointer ${ isActive(inner_02.path) ? 'text-secondary' : '' }`}
                                                        >
                                                          {inner_02.name}
                                                        </Link>
                                                      </li>
                                                    ))}
                                                  </ul>
                                                </div>
                                                <div className="col-span-4 row-span-2">
                                                  <HoverProducts startLimit={2} endLimit={4} />
                                                </div>
                                              </div>
                                            )}
                                            {/* Inner Hover Menu Part End - 02 */}
                                              
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                    <div className="col-span-6 row-span-4">
                                      <HoverProducts startLimit={1} endLimit={4} />
                                    </div>
                                  </div>
                                )}
                                {/* Inner Hover Menu Part End - 01 */}

                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="col-span-6 row-span-5">
                          <HoverProducts startLimit={0} endLimit={4} />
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
            <Flex className="items-center gap-4 lgx:gap-6">
              {/* Search Bar Part */}
              <div className="relative">
                {! showSearch ? ( 
                  <button onClick={handleSearch} aria-label="Open search">
                    <FiSearch size={22} className="mt-2 cursor-pointer" />
                  </button>
                ) : (
                  <div className="flex items-center">
                    <button onClick={handleSearch} aria-label="Close search">
                      <IoCloseSharp size={24} className="absolute top-1/2 -translate-y-1/2 right-0 cursor-pointer" />
                    </button>
                    <MenuSearch />
                  </div>
                )}
              </div>

              {/* Dark ThemeToggle Part */}
              <ThemeToggle />

              {/* Shopping Cart Part */}
              <div className="mt-1.5 relative" ref={cartRef}>
                <span className="absolute -top-2 -right-3 w-4 h-4 rounded-full bg-secondary flex items-center justify-center text-xs text-white">
                  {cartQnt.cartItems.length}
                </span>
                <div
                  onClick={() => setCart(!cart)} 
                  role="button"
                  tabIndex={0}
                  className="inline-block"
                >
                  <FiShoppingCart className="text-xl cursor-pointer" />
                  { cart && <MenuCart />}
                </div>
              </div>

              {/* Profile Account Part */}
              <div className="ml-2 flex items-center justify-center w-9 h-9 rounded-full border-3 border-borderCuz" ref={userRef}>
                <button onClick={() => setUser(!user)} >
                  <Image src={prvz} alt="User Profile" className="w-8.75 h-8.75 rounded-full p-0.5 cursor-pointer" />
                  { user && <MenuUser /> }
                </button>
              </div>
            </Flex>
          </div>
        </Container>
      </nav>
    </div> 
    
    {/* Mobile menu */}
      <ResponsiveMenu />
   </> 
  );
};

export default Navbar;