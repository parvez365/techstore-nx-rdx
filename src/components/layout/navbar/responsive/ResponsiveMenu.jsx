"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import { FiShoppingCart } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
import { FaBars } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";

import Container from "@/components/layer/Container";
import Flex from "@/components/layer/Flex";

// import HoverSlider from "../HoverMenu/HoverSlider";
import MenuSearch from "../MenuSearch";
import MenuCart from "../MiniCart/MenuCart";
import MenuUser from "../MenuUser";
import MenuData from "../MenuData";

import prvz from "@/assets/images/prvz.png";

const ResponsiveMenu = () => {
  let navbarMenu = MenuData;
  
  let [resMenu, setResMenu] = useState(false);
  let [cart, setCart] = useState(false);
  let [user, setUser] = useState(false);
  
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
    <div className="block lg:hidden">
      <nav className="sticky top-0 border-b border-borderTone z-40 bg-blue-600">
        <Container className="py-4 relative">
            
          <div className="flex items-center justify-between gap-4">
            <div className="sm:ml-1 text-xl text-white" onClick={() => setResMenu(!resMenu)}>
              {resMenu == true ? <RxCross2 /> : <FaBars />}
            </div>
            <Flex className="items-center justify-between">
              <ul className={`flex flex-col gap-4 py-2.75 invisible absolute ${resMenu == true ? "w-48 visible top-18.25 left-0" : "w-48 top-18.25 -left-48"} bg-sky-300 duration-700 ease-in-out`}>
                {navbarMenu.map((item) => (
                  <li key={item.id} className="group w-full">
                    <Link href={item.path} className="px-4 py-3 font-semibold !text-sm text-black cursor-pointer">
                      {item.name}
                    </Link>

                    {/* Hover Menu Part Start  */}
                    {item.hoverMenuList && (
                      <div className="w-55.5 group-hover:opacity-100 opacity-0 group-hover:visible invisible absolute top-0 left-48 bg-red-300">
                          <ul>
                            {item.hoverMenuList.map((i) => (
                              <li key={i.id} className="group/inner_01 w-full my-3.75">
                                <Link href={i.path} className="px-4 py-3 hover:bg-[#F5F7FF] transition-colors font-semibold text-sm text-black cursor-pointer">
                                  {i.name}
                                </Link>

                                {/* Inner Hover Menu Part Start - 01 */}
                                {i.innerHoverMenuList_01 && (
                                  <div className="w-50 group-hover/inner_01:opacity-100 opacity-0 group-hover/inner_01:visible invisible absolute top-0 left-55.5 bg-red-600">
                                      <ul>
                                        {i.innerHoverMenuList_01.map((inner_01) => (
                                          <li key={inner_01.id} className="group/inner_02 w-full my-3.75">
                                            <Link href={inner_01.path} className="px-4 py-3 hover:bg-[#F5F7FF] transition-colors font-semibold text-sm lgx:text-base text-black cursor-pointer">
                                              {inner_01.name}
                                            </Link>

                                            {/* Inner Hover Menu Part Start - 02 */}
                                            {inner_01.innerHoverMenuList_02 && (
                                              <div className="w-44 group-hover/inner_02:opacity-100 opacity-0 group-hover/inner_02:visible invisible absolute top-0 left-50 bg-blue-400">
                                                <ul>
                                                  {inner_01.innerHoverMenuList_02.map((inner_02) => (
                                                    <li key={inner_02.id} className="w-full my-3.75">
                                                      <Link href={inner_02.path} className="px-4 py-3 hover:bg-[#F5F7FF] transition-colors font-semibold text-sm lgx:text-base text-black cursor-pointer">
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
                                )}
                                {/* Inner Hover Menu Part End - 01 */}
                              </li>
                            ))}
                          </ul>
                        {/* Hover BrandLogo slider part */}
                        {/* <div className="p-4 border-t border-[#cccccc]">
                          <HoverSlider />
                        </div> */}
                      </div>
                    )}
                    {/* Hover Menu Part End  */}

                  </li>
                ))}
                <button className="w-40 mt-2 ml-2 px-5 py-1.5 cursor-pointer border-2 border-secondary rounded-4xl font-semibold capitalize text-sm text-secondary">our deals</button>
              </ul>
            </Flex>

            {/* Search bar */}
             <MenuSearch />

            <Flex className="items-center gap-4">
              {/* Shopping Cart Part */}
              <div className="mt-1.5 relative" ref={cartRef}>
                <span className="absolute -top-2 -right-3 w-4 h-4 rounded-full bg-white text-secondary text-xs flex items-center justify-center">2</span>
                <button onClick={() => setCart(!cart)} >
                  <FiShoppingCart className="text-xl text-white hover:text-blue-500 transition-colors cursor-pointer" />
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
  )
}

export default ResponsiveMenu;