"use client"
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import ShopInformation from "./ShopInformation";
import {FaAngleDown, FaFacebookSquare, FaLinkedin} from "react-icons/fa";

import Flex from "@/components/layer/Flex";
import Logo from "@/assets/logo/mobLogo.png";

const Header = () => {
  const [ shopInfo, setShopInfo ] = useState(false);
  const shopInfoRef = useRef(null);

  useEffect(() => {
    const handleClose = function (e) {
      if (shopInfoRef.current && !shopInfoRef.current.contains(e.target)) {
        setShopInfo(false)
      }
    }
    document.addEventListener("click", handleClose);
    return () =>{
      document.removeEventListener("click", handleClose);
    }
  },[])

  const handleShopInfo = () => {
    setShopInfo(!shopInfo);
  }

  return (
    <div className=" bg-darkCuz z-50">
      <div className="py-3 max-w-7xl mx-auto px-1 relative">
        <div className="block lg:hidden w-12 h-12 md:w-15 md:h-15 border-2 border-borderCuz rounded-full bg-secondary absolute top-4.5 md:top-3 left-4 xsl:left-5 md:left-7 z-30">
          <Link href="/" className="mt-2 md:mt-4 flex items-center justify-center">
            <Image src={Logo} alt="Navbar Logo" />
          </Link>
        </div>
        <Flex className="items-center justify-between">
          <div className="relative">
            <h4 className="ml-15 xsl:ml-16 md:ml-23 lg:ml-0 flex items-center gap-1.5 font-semibold text-[10.5px] xsl:text-xs text-hoverCuz">
              Mon-Thu : <span className="text-white">9:00 AM - 5:30 PM</span>
              <button onClick={handleShopInfo} ref={shopInfoRef}>
                <FaAngleDown className="text-sm text-white cursor-pointer" />
                { shopInfo && <ShopInformation /> }
              </button>
            </h4>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <p className="hidden lg:block font-semibold text-xs text-[#ACACAC]">Visit our showroom in South Keranigonj, Dhaka-1310</p>
            <Link href="/contact" className="relative font-semibold text-[10.5px] xsl:text-xs text-white hover:text-fieldCuz">
              <span className="absolute w-15 xsl:w-16.75 h-0.5 -bottom-0.5 xsl:-bottom-1 rounded-sm bg-white"></span>
                Contact Us
            </Link>
          </div>
          <div className="hidden lg:block ">
           <Flex className="items-center gap-3">
            <h4 className="font-semibold text-xs text-white">
              Call : <Link href="tel:+8809696365626">+8809696365626</Link>
            </h4>
            <ul className="flex gap-1.5">
              <li>
                <a href="https://www.facebook.com/parvezz365" target="_blank" className="text-xl text-white hover:text-fieldCuz">
                  <FaFacebookSquare />
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/parvez365" target="_blank" className="text-xl text-white hover:text-fieldCuz">
                  <FaLinkedin />
                </a>
              </li>
            </ul>
           </Flex>
          </div>
        </Flex>
      </div>
    </div>
  );
};

export default Header;
