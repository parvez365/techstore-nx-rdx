"use client"
import React, { useState } from "react";
import Container from "../layer/Container";
import Flex from "../layer/Flex";
import Link from "next/link";
import {FaAngleDown, FaFacebookSquare, FaInstagramSquare} from "react-icons/fa";
import Shop_info from "./Shop_info";

const Header = () => {
  const [showInfo, setShowInfo] = useState(false)
  return (
    <div className="bg-[#020202]">
      <Container className="py-3">
        <Flex className="items-center justify-between">
          <div className="relative">
            <h4 className="flex items-center gap-1.5 font-semibold text-xs text-[#A2A6B0]">
              Mon-Thu : <span className="text-white">9:00 AM - 5:30 PM</span>
              <button onClick={()=>(setShowInfo(!showInfo))} >
                <FaAngleDown className="text-sm text-white cursor-pointer" />
                { showInfo &&(
                  <div className='w-72 py-5 border-1 border-borderTone drop-shadow-mk bg-white absolute left-30 top-6 translate-y-1.5 z-30'>
                    <Shop_info />
                  </div>
                )}
              </button>
            </h4>
          </div>
          <Flex className="items-center justify-center gap-1.5">
            <p className="font-semibold text-xs text-[#ACACAC]">Visit our showroom in Equria Keranigonj, Dhaka-1311</p>
            <div className="relative">
              <Link href="/contact" className="font-semibold text-xs text-white">
                <span className="absolute w-17 h-0.5 rounded-sm bg-white bottom-0 "></span>
                Contact Us
              </Link>
            </div>
          </Flex>
          <Flex className="items-center gap-2">
            <h4 className="font-semibold text-xs text-white">
              Call Us: <Link href="tel:+8809696365626">+8809696365626</Link>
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
        </Flex>
      </Container>
    </div>
  );
};

export default Header;
