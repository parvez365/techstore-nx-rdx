"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import { FiSearch, FiShoppingCart } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";

import Container from "@/components/layer/Container";
import Flex from "@/components/layer/Flex";

// import HoverProductsFour from "./HoverMenu/HoverProductsFour";
import ResponsiveMenu from "./responsive/ResponsiveMenu";
import HoverSlider from "./HoverMenu/HoverSlider";
import MenuSearch from "./MenuSearch";
import MenuCart from "./MiniCart/MenuCart";
import MenuUser from "./MenuUser";
import MenuData from "./MenuData";

import Logo from "@/assets/logo/Logo.png";
import prvz from "@/assets/images/prvz.png";

const Navbar = () => {
  let navbarMenu = MenuData;

  let [showSearch, setShowSearch] = useState(false);
  let [cart, setCart] = useState(false);
  let [user, setUser] = useState(false);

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
      <nav className="sticky top-0 border-b border-borderTone z-40">
        <Container className=" relative">
          <div className="py-1.5 flex items-center justify-between">
            <Link href="/" className="px-1 py-2">
              <Image src={Logo} alt="Navbar Logo" />
            </Link>
            <div className={`flex items-center justify-between ${showSearch ? "hidden" : "block"}`}>
              <ul className="flex items-center justify-between">
                {navbarMenu.map((item) => (
                  <li key={item.id} className="group">
                    <Link href={item.path} className="mx-1.5 px-0.75 lgx:px-1.5 py-6 font-semibold text-[13px] lgx:text-sm text-black">
                      {item.name}
                    </Link>

                    {/* Hover Menu Part Start  */}
                    {item.hoverMenuList && (
                      <div className="grid grid-cols-8 grid-rows-7 w-full h-142.5 border-1 border-borderTone drop-shadow-mk group-hover:opacity-100 opacity-0 group-hover:visible invisible absolute top-17.5 left-0 bg-white z-20">
                        <div className="col-span-2 row-span-5 border-r border-[#cccccc]">
                          <ul>
                            {item.hoverMenuList.map((i) => (
                              <li key={i.id} className="group/inner_01 w-full px-4 py-3 hover:bg-[#F5F7FF] transition-colors">
                                <Link href={i.path} className="font-semibold text-[13px] lgx:text-sm text-black cursor-pointer">
                                  {i.name}
                                </Link>

                                {/* Inner Hover Menu Part Start - 01 */}
                                {i.innerHoverMenuList_01 && (
                                  <div className="grid grid-cols-8 grid-rows-4 w-190 lgx:w-239.75 h-101.5 group-hover/inner_01:opacity-100 opacity-0 group-hover/inner_01:visible invisible absolute top-0 left-64 lgx:left-79.75 bg-white z-30">
                                    <div className="col-span-2 row-span-4 border-r border-[#cccccc]">
                                      <ul>
                                        {i.innerHoverMenuList_01.map((inner_01) => (
                                          <li key={inner_01.id} className="group/inner_02 w-full px-4 py-3 hover:bg-[#F5F7FF] transition-colors">
                                            <Link href={inner_01.path} className="font-semibold text-[13px] lgx:text-sm text-black cursor-pointer">
                                              {inner_01.name}
                                            </Link>

                                            {/* Inner Hover Menu Part Start - 02 */}
                                            {inner_01.innerHoverMenuList_02 && (
                                              <div className="w-46.75 lgx:w-59.75 h-101.5 group-hover/inner_02:opacity-100 opacity-0 group-hover/inner_02:visible invisible absolute top-0 left-47.75 lgx:left-59.75 bg-white z-40">
                                                <ul>
                                                  {inner_01.innerHoverMenuList_02.map((inner_02) => (
                                                    <li key={inner_02.id} className="w-full px-4 py-3 hover:bg-[#F5F7FF] transition-colors">
                                                      <Link href={inner_02.path} className="font-semibold text-[13px] lgx:text-sm text-black cursor-pointer">
                                                        {inner_02.name}
                                                      </Link>
                                                    </li>
                                                  ))}
                                                </ul>
                                              </div>
                                            )}
                                            {/* Inner Hover Menu Part End - 02 */}
                                              
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                    <div className="col-span-2 row-span-4 border-r border-[#cccccc]"></div>
                                    <div className="col-span-4 row-span-4">
                                      {/* <HoverProductsFour /> */}
                                    </div>
                                  </div>
                                )}
                                {/* Inner Hover Menu Part End - 01 */}

                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="col-span-6 row-span-5">
                          {/* <ProductSection /> */}
                        </div>

                        {/* Hover BrandLogo slider part */}
                        <div className="col-span-8 row-span-2 p-4 border-t border-[#cccccc]">
                          <HoverSlider />
                        </div>
                      </div>
                    )}
                    {/* Hover Menu Part End  */}

                  </li>
                ))}
                <button className="ml-0 lgx:ml-2 px-3 lgx:px-5 py-1.5 cursor-pointer border-2 border-secondary rounded-4xl font-semibold capitalize text-xs lgx:text-sm text-secondary">our deals</button>
              </ul>
            </div>
            <Flex className="items-center gap-4 lgx:gap-6">

              {/* Search Bar Part */}
              <div className="relative">
                {! showSearch ? ( 
                  <button onClick={handleSearch} aria-label="Open search">
                    <FiSearch className="mt-1.5  text-xl hover:text-secondary transition-colors cursor-pointer" />
                  </button>
                ) : (
                  <div className="flex items-center">
                    <button onClick={handleSearch} aria-label="Close search">
                      <IoCloseSharp className="text-xl hover:text-secondary transition-colors absolute top-1/2 -translate-y-1/2 right-0 cursor-pointer" />
                    </button>
                    <MenuSearch />
                  </div>
                )}
              </div>

              {/* Shopping Cart Part */}
              <div className="mt-1.5 relative" ref={cartRef}>
                <span className="absolute -top-2 -right-3 w-4 h-4 rounded-full bg-secondary text-white text-xs flex items-center justify-center">2</span>
                <button onClick={() => setCart(!cart)} >
                  <FiShoppingCart className="text-xl hover:text-secondary transition-colors cursor-pointer" />
                  { cart && <MenuCart />}
                </button>
              </div>

              {/* Profile Account Part */}
              <div className="ml-2 flex items-center justify-center w-9 h-9 rounded-full border-3 border-borderTone" ref={userRef}>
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
    
    {/* Mobile menu start here */}
      <ResponsiveMenu />
   </> 
  );
};

export default Navbar;