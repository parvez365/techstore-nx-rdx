"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaPlus, FaMinus, FaBars, FaXmark } from "react-icons/fa6";

import Flex from "@/components/layer/Flex";
import MenuData from "../MenuData";

const ResponsiveMenu = () => {
  let navbarMenu = MenuData;
  
  const [menu, setMenu] = useState(false);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [contentHeights, setContentHeights] = useState({});

  const pathname = usePathname();

  const isActive = (path) => {
    return pathname === path || (path !== "/" && pathname.startsWith(path))
  }

  const contentRefs = useRef({});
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
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClose);
    return () => {
      document.removeEventListener("mousedown", handleClose);
    };
  },[setMenu]);

  const handleMenuClick = () => {
    setMenu(!menu)
  }

  const handleMenuToggle = (menuId) => {
    setOpenMenuId(openMenuId === menuId ? null : menuId);
  };
    
  return (
    <div className="block lg:hidden">
      {/* Navbar Part Start */}
      <nav className="my-2.5">
          <Flex className="items-center justify-between md:gap-4">
            <button 
              onClick={handleMenuClick}
              className="menu-toggle text-xl text-white cursor-pointer"
            >
              {menu ? <FaXmark /> : <FaBars />}
            </button>
            <Flex className="items-center justify-between w-full">
              {/* Menu Items Part */}
              <ul ref={menuRef} className={`flex flex-col py-3 border border-borderCuz bg-fieldCuz invisible absolute duration-700 ease-in-out ${menu ? "w-62 visible top-17 left-0" : "w-62 top-17 -left-62"} `}>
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

          </Flex>
      </nav>
    </div> 
  )
}

export default ResponsiveMenu;