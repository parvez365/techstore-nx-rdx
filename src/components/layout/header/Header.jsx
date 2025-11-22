"use client"
import React, { useState, useRef, useEffect } from "react";
import {FaAngleDown, FaFacebookSquare, FaInstagramSquare} from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import ShopInformation from "./ShopInformation";

import Logo from "@/assets/logo/mobLogo.png";
import Container from "@/components/layer/Container";
import Flex from "@/components/layer/Flex";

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

  return (
    <div className="bg-[#020202] z-50">
      <Container className="py-3 relative">
        <div className="block lg:hidden w-16 h-16 rounded-full bg-blue-600 absolute top-3 left-5 z-30">
          <Link href="/" className="mt-4 flex items-center justify-center">
            <Image src={Logo} alt="Navbar Logo" />
          </Link>
        </div>
        <Flex className="items-center justify-between">
          <div className="relative">
            <h4 className="ml-25 lg:ml-0 flex items-center gap-1.5 font-semibold text-xs text-[#A2A6B0]">
              Mon-Thu : <span className="text-white">9:00 AM - 5:30 PM</span>
              <button onClick={()=>(setShopInfo(!shopInfo))} ref={shopInfoRef}>
                <FaAngleDown className="text-sm text-white cursor-pointer" />
                { shopInfo && <ShopInformation /> }
              </button>
            </h4>
          </div>
          <div className="hidden md:flex items-center justify-center gap-1.5">
            <p className="hidden lg:block font-semibold text-xs text-[#ACACAC]">Visit our showroom in South Keranigonj, Dhaka-1310</p>
            <div className="relative">
              <Link href="/contact" className="font-semibold text-xs text-white">
                <span className="absolute w-17 h-0.5 rounded-sm bg-white bottom-0 "></span>
                Contact Us
              </Link>
            </div>
          </div>
          <div className="hidden lg:block ">
           <Flex className="items-center gap-3">
            <h4 className="font-semibold text-xs text-white">
              Call : <Link href="tel:+8809696365626">+8809696365626</Link>
            </h4>
            <ul className="flex gap-1.5">
              <li>
                <a href="/" target="_blank" className="text-xl text-white hover:text-[#A2A6B0]">
                  <FaFacebookSquare />
                </a>
              </li>
              <li>
                <a href="/" target="_blank" className="text-xl text-white hover:text-[#A2A6B0]">
                  <FaInstagramSquare />
                </a>
              </li>
            </ul>
           </Flex>
          </div>
        </Flex>
      </Container>
    </div>
  );
};

export default Header;
