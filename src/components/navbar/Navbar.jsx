"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import { FiSearch, FiShoppingCart } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";
import { FaStar } from "react-icons/fa";

import Container from "../layer/Container";
import Flex from "../layer/Flex";

import Product_item from "../reusable/Product_item";
import Hover_slider from "./HoverMenu/Hover_slider";
import Menu_cart from "./MiniCart/MenuCart";
import Menu_search from "./Menu_search";
import Menu_user from "./Menu_user";
import Menu_data from "./Menu_data";

import Logo from "@/assets/logo/Logo.png";
import prvz from "@/assets/images/prvz.png";

import Stock from '@/assets/icons/stock.png';
import Check from '@/assets/icons/check.png';

import Laptop_01 from '@/assets/images/Laptop_01.png';
import Cpu_01 from '@/assets/images/Cpu_01.png';
import Tab_01 from '@/assets/images/Tab_01.png';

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
    <nav className="border-b border-borderTone bg-white">
      <Container className="relative">
        <Flex className="my-1.5 items-center justify-between">
          <Link href="/" className="px-1 py-2">
            <Image src={Logo} alt="Navbar Logo" />
          </Link>
          <div className={`flex items-center justify-between ${showSearch ? "hidden" : "block"}`}>
            <ul className="flex items-center justify-between">
              {navbarMenu.map((item) => (
                <li key={item.id} className="group">
                  <Link href={item.path} className="mx-1.5 px-1.5 py-6 font-semibold text-sm text-black">
                    {item.name}
                  </Link>

                  {/* Hover Menu Part Start  */}
                  {item.hoverMenuList && (
                    <div className="grid grid-cols-8 grid-rows-7 w-full h-screen border-1 border-borderTone drop-shadow-mk group-hover:opacity-100 opacity-0 group-hover:visible invisible absolute top-15.75 left-0 bg-white z-20">
                      <div className="col-span-2 row-span-5 border-r border-[#cccccc]">
                        <ul>
                          {item.hoverMenuList.map((i) => (
                            <li key={i.id} className="group/inner_01 w-full px-4 py-3 hover:bg-[#F5F7FF] transition-colors">
                              <Link href={i.path} className="font-semibold text-sm lgx:text-base text-black cursor-pointer">
                                {i.name}
                              </Link>

                              {/* Inner Hover Menu Part Start - 01 */}
                              {i.innerHoverMenuList_01 && (
                                <div className="grid grid-cols-8 grid-rows-4 xl:w-236 2xl:w-239.75 h-112.75 group-hover/inner_01:opacity-100 opacity-0 group-hover/inner_01:visible invisible absolute top-0 left-79.75 bg-white z-30">
                                  <div className="col-span-2 row-span-4 border-r border-[#cccccc]">
                                    <ul>
                                      {i.innerHoverMenuList_01.map((inner_01) => (
                                        <li key={inner_01.id} className="group/inner_02 w-full px-4 py-3 hover:bg-[#F5F7FF] transition-colors">
                                          <Link href={inner_01.path} className="font-semibold text-sm lgx:text-base text-black cursor-pointer">
                                            {inner_01.name}
                                          </Link>

                                          {/* Inner Hover Menu Part Start - 02 */}
                                          {inner_01.innerHoverMenuList_02 && (
                                            <div className="xl:w-58 2xl:w-59.75 h-112.75 group-hover/inner_02:opacity-100 opacity-0 group-hover/inner_02:visible invisible absolute top-0 left-59.75 bg-white z-40">
                                              <ul>
                                                {inner_01.innerHoverMenuList_02.map((inner_02) => (
                                                  <li key={inner_02.id} className="w-full px-4 py-3 hover:bg-[#F5F7FF] transition-colors">
                                                    <Link href={inner_02.path} className="font-semibold text-sm lgx:text-base text-black cursor-pointer">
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
                                  <div className="col-span-4 row-span-4 lg:px-3 lg:py-6 lgx:px-6 lgx:py-5">
                                    <Flex className="justify-between">
                                      <Product_item stock={Stock} src={Tab_01} alt={"Tab image"} icon={FaStar} review="Reviews (4)" text="EX DISPLAY : MSI Pro 16 Flex-036AU 15.6 MULTITOUCH All-In-On" thrPrice="$499.00" price="$480.00" />
                                      <Product_item stock={Stock} src={Tab_01} alt={"Tab image"} icon={FaStar} review="Reviews (4)" text="EX DISPLAY : MSI Pro 16 Flex-036AU 15.6 MULTITOUCH All-In-On" thrPrice="$499.00" price="$480.00" />
                                    </Flex>
                                  </div>
                                </div>
                              )}
                              {/* Inner Hover Menu Part End - 01 */}

                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="col-span-6 row-span-5 lg:px-3 lg:py-6 lgx:px-6 lgx:py-5">
                        <Flex className="justify-between">
                          <Product_item stock={Stock} src={Laptop_01} alt={"Laptop image"} icon={FaStar} review="Reviews (4)" text="EX DISPLAY : MSI Pro 16 Flex-036AU 15.6 MULTITOUCH All-In-On" thrPrice="$499.00" price="$480.00" />
                          <Product_item stock={Check} src={Cpu_01} alt={"Cpu image"} icon={FaStar} review="Reviews (4)" text="EX DISPLAY : MSI Pro 16 Flex-036AU 15.6 MULTITOUCH All-In-On" thrPrice="$499.00" price="$480.00" />
                          <Product_item stock={Stock} src={Laptop_01} alt={"Laptop image"} icon={FaStar} review="Reviews (4)" text="EX DISPLAY : MSI Pro 16 Flex-036AU 15.6 MULTITOUCH All-In-On" thrPrice="$499.00" price="$480.00" />
                          <Product_item stock={Stock} src={Cpu_01} alt={"Cpu image"} icon={FaStar} review="Reviews (4)" text="EX DISPLAY : MSI Pro 16 Flex-036AU 15.6 MULTITOUCH All-In-On" thrPrice="$499.00" price="$480.00" />
                        </Flex>
                      </div>

                      {/* Hover BrandLogo slider part */}
                      <div className="col-span-8 row-span-2 p-4 border-t border-[#cccccc]">
                        <Hover_slider />
                      </div>
                    </div>
                  )}
                  {/* Hover Menu Part End  */}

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
