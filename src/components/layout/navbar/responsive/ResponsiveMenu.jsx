"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import React, { useState, useRef, useEffect } from "react";
import { FaPlus, FaMinus, FaBars, FaXmark } from "react-icons/fa6";
import { FiShoppingCart } from "react-icons/fi";
import { useSelector } from "react-redux";

import Flex from "@/components/layer/Flex";

import ThemeToggle from "../ThemeToggle";
import MenuSearch from "../MenuSearch";
import MiniCart from "../MiniCart";
import MenuUser from "../MenuUser";
import MenuData from "../MenuData";

import prvz from "@/assets/images/prvz.png";
import Header from "../../header/Header";

const ResponsiveMenu = () => {
  let navbarMenu = MenuData;
  
  const [menu, setMenu] = useState(false);
  const [cart, setCart] = useState(false);
  const [user, setUser] = useState(false);

  const cartQnt = useSelector((state) => state.cart);

  const pathname = usePathname();

  const isActive = (path) => {
    return pathname === path || (path !== "/" && pathname.startsWith(path))
  }

  const [openMenuId, setOpenMenuId] = useState(null);
  const [contentHeights, setContentHeights] = useState({});

  const contentRefs = useRef({});
  const cartRef = useRef(null)
  const userRef = useRef(null)
  const menuRef = useRef(null)
  
  useEffect(() => {
    const newHeights = {};
    navbarMenu.forEach(item => {
      if (contentRefs.current[item.id]) {
        newHeights[item.id] = openMenuId === item.id ? contentRefs.current[item.id].scrollHeight : 0;
      }
    });
    setContentHeights(newHeights);
  }, [openMenuId]);

  useEffect(()=>{
    const handleClose = function (e) {
      if (cartRef.current && !cartRef.current.contains(e.target)) {
        setCart(false)
      }
      if (userRef.current && !userRef.current.contains(e.target)) {
        setUser(false)
      }
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClose);
    return () => {
      document.removeEventListener("mousedown", handleClose);
    };
  },[setCart, setUser, setMenu]);

  const handleCartClick = () => {
    setCart(!cart)
  }

  const handleUserClick = () => {
    setUser(!user)
  }

  const handleMenuClick = () => {
    setMenu(!menu)
  }

  const handleMenuToggle = (menuId) => {
    setOpenMenuId(openMenuId === menuId ? null : menuId);
  };
    
  return (
    <div className="block lg:hidden fixed top-0 w-full z-40">
      <Header />
      {/* Navbar Part Start */}
      <nav className="border-t border-b border-borderCuz bg-secondary">
        <div className="py-4 max-w-7xl mx-auto px-1 relative">
            
          <Flex className="items-center justify-between md:gap-4">
            <button 
              onClick={handleMenuClick} 
              className="menu-toggle text-xl text-black cursor-pointer"
            >
              {menu ? <FaXmark /> : <FaBars />}
            </button>
            <Flex className="items-center justify-between w-full">
              {/* Menu Items Part */}
              <ul ref={menuRef} className={`flex flex-col py-3 border border-borderCuz bg-fieldCuz invisible absolute duration-700 ease-in-out ${menu ? "w-62 visible top-18 left-0" : "w-62 top-18 -left-62"} `}>
                {navbarMenu.map((item) => (
                  <li key={item.id}>
                    <button onClick={() => handleMenuToggle(item.id)} className="flex items-center justify-between w-58 overflow-hidden">
                      <Link href={item.path}
                        className={`px-4 py-3 font-semibold text-sm cursor-pointer ${isActive(item.path) ? 'text-secondary' : 'text-black'}`}
                      >
                        {item.name}
                      </Link>
                      <div className="text-black cursor-pointer">
                        {openMenuId === item.id ? <FaMinus /> : <FaPlus /> }
                      </div>
                    </button>

                    {item.hoverMenuList && (
                      <div
                        ref={el => contentRefs.current[item.id] = el}
                        style={{ height: `${contentHeights[item.id] || 0}px` }}
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${openMenuId === item.id ? "opacity-100" : "opacity-0"}`}
                      >
                        <div className="font-normal text-xs text-black leading-5.5 tracking-[-2%]">
                          {item.hoverMenuList && item.hoverMenuList.length > 0 && (
                            <ul className="scroll-smooth">
                              {item.hoverMenuList.map((subItem) => (
                                <li key={subItem.id} className="w-full px-6 py-2">
                                  <Link 
                                    href={subItem.path} 
                                    onClick={() => {setMenu(false), setOpenMenuId(null)}}
                                    className={`font-semibold text-sm cursor-pointer ${isActive(subItem.path) ? 'text-secondary' : ''}`}
                                  >
                                    {subItem.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    )}
                  </li>
                ))}

                {/* Our deals button */}
                <div className="flex justify-center">
                  <button className="w-48 my-3 px-5 py-1.5 cursor-pointer border-3 border-secondary rounded-4xl font-semibold capitalize text-sm text-secondary">
                    our deals
                  </button>
                </div>
              </ul>
            </Flex>

            <Flex className="items-center gap-2.5">
              {/* Search bar */}
              <MenuSearch />

              {/* Dark ThemeToggle Part */}
              <ThemeToggle />

              {/* Shopping Cart Part */}
              <div className="mt-1.5 relative" ref={cartRef}>
                <span className="absolute -top-2 -right-3 w-4 h-4 rounded-full bg-fieldCuz flex items-center justify-center text-secondary text-xs">
                  {cartQnt.cartItems.length}
                </span>
                <button 
                  onClick={handleCartClick}
                  className="cursor-pointer inline-block"
                >
                  <FiShoppingCart className="text-xl text-black cursor-pointer" />
                </button>
                { cart && <MiniCart />}
              </div>

              {/* Profile Account Part */}
              <div className="ml-2 relative" ref={userRef}>
                <div className="flex items-center justify-center w-9 h-9 rounded-full border-3 border-borderCuz">
                  <button onClick={handleUserClick}>
                    <Image src={prvz} alt="User Profile" className="w-8.75 h-8.75 rounded-full p-0.5 cursor-pointer" />
                  </button>
                </div>
                { user && <MenuUser />}
              </div>
            </Flex>
          </Flex>
        </div>
      </nav>
    </div> 
  )
}

export default ResponsiveMenu;