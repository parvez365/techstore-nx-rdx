"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import { FiSearch, FiShoppingCart } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";

import Container from "../layer/Container";
import Flex from "../layer/Flex";

import Hover_product from "./HoverMenu/Hover_product";
import Hover_slider from "./HoverMenu/Hover_slider";

import Menu_cart from "./MiniCart/MenuCart";
import Menu_search from "./Menu_search";
import Menu_user from "./Menu_user";
import Menu_data from "./Menu_data";

import Logo from "@/assets/logo/Logo.png";
import prvz from "@/assets/images/prvz.png";

const Navbar = () => {
  let navbarMenu = Menu_data;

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
    <nav>
      <Container className="relative bg-white">
        <Flex className="my-1.5 items-center justify-between">
          <Link href="/" className="px-1 py-2">
            <Image src={Logo} alt="Navbar Logo" />
          </Link>
          <div className={`flex items-center justify-between ${showSearch ? "hidden" : "block"}`}>
            <ul className="flex items-center justify-between">
              {navbarMenu.map((item) => (
                <li key={item.id} className="group">
                  <Link href={item.path} className="mx-1.5 px-1.5 py-5 font-semibold text-sm text-black">
                    {item.name}
                  </Link>

                  {/* Hover Menu Part  */}
                  {item.hoveredMenuList && 
                    (<div >
                      <div className="grid grid-cols-8 grid-rows-7 border-1 border-borderTone drop-shadow-mk group-hover:opacity-100 opacity-0 group-hover:visible invisible absolute top-15 left-0 w-full h-dvh bg-white z-20">
                        <div className="col-span-2 row-span-5 border-r border-[#cccccc]">
                          <ul>
                            {item.hoveredMenuList.map((i) => (
                              <li key={i.id} className="w-full px-4 py-3 hover:bg-[#F5F7FF] transition-colors cursor-pointer">
                                <Link href={i.path} className="font-semibold text-sm lgx:text-base text-black">
                                  {i.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="col-span-6 row-span-5 lg:px-3 lg:py-6 lgx:px-6 lgx:py-5">
                          <Hover_product />
                        </div>

                        {/* Hover BrandLogo slider part */}
                        <div className="col-span-8 row-span-2 p-4 border-t border-[#cccccc]">
                          <Hover_slider />
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              ))}
              <button className="ml-2 px-5 py-1.5 cursor-pointer border-2 border-secondary rounded-4xl font-semibold capitalize text-sm text-secondary">our deals</button>
            </ul>
          </div>
          <Flex className="items-center gap-6">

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
                  <Menu_search />
                </div>
              )}
            </div>

            {/* Shopping Cart Part */}
            <div className="mt-1.5 relative" ref={cartRef}>
              <span className="absolute -top-2 -right-3 w-4 h-4 rounded-full bg-secondary text-white text-xs flex items-center justify-center">2</span>
              <button onClick={() => setCart(!cart)} >
                <FiShoppingCart className="text-xl hover:text-secondary transition-colors cursor-pointer" />
                { cart && <Menu_cart />}
              </button>
            </div>

            {/* Profile Account Part */}
            <div className="ml-2 flex items-center justify-center w-9 h-9 rounded-full border-3 border-borderTone" ref={userRef}>
              <button onClick={() => setUser(!user)} >
                <Image src={prvz} alt="User Profile" className="w-8.75 h-8.75 rounded-full p-0.5 cursor-pointer" />
                { user && <Menu_user /> }
              </button>
            </div>
          </Flex>
        </Flex>
      </Container>
    </nav>
  );
};

export default Navbar;
