"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { FiSearch, FiShoppingCart } from "react-icons/fi";
import { IoCloseSharp } from "react-icons/io5";

import Container from "../layer/Container";
import Flex from "../layer/Flex";
import Menu_cart from "./MiniCart/MenuCart";
import Menu_data from "./Menu_data";
import Menu_user from "./Menu_user";

import Logo from "@/assets/logo/Logo.png";
import prvz from "@/assets/images/prvz.png";

const Navbar = () => {
  let navbarMenu = Menu_data;

  let [cart, setCart] = useState(false);
  let [view, setView] = useState(false);

  return (
    <>
      <Container className="relative bg-white">
        <Flex className="my-1.5 items-center justify-between">
          <Link href="/" className="px-2 py-4">
            <Image src={Logo} alt="Navbar_logo" />
          </Link>
          <div className="ml-7.5 mr-44">
            <ul className="flex items-center justify-between">
              {navbarMenu.map((item) => (
                <li key={item.id} className="group">
                  <Link href={item.path} className="mx-1.5 px-1.5 py-4 font-semibold text-sm text-black">
                    {item.name}
                  </Link>
                </li>
              ))}
              <button className="ml-2 px-5 py-1.5 cursor-pointer border-2 border-secondary rounded-4xl font-semibold capitalize text-sm text-secondary">our deals</button>
            </ul>
          </div>
          <Flex className="items-center gap-6">

            {/* Search Bar Part */}
            <button >
              <FiSearch className="text-xl hover:text-secondary transition-colors cursor-pointer" />
              {/* <IoCloseSharp className="text-xl hover:text-blue transition-colors cursor-pointer" /> */}
            </button>

            {/* Shopping Cart Part */}
            <div className="mt-1.5 relative">
              <span className="absolute -top-2 -right-3 w-4 h-4 rounded-full bg-secondary text-white text-xs flex items-center justify-center">2</span>
              <button onClick={() => setCart(!cart)} >
                <FiShoppingCart className="text-xl hover:text-secondary transition-colors cursor-pointer" />
                { cart &&(
                  <Menu_cart />
                )}
              </button>
            </div>

            {/* Profile Account Part */}
            <div className="ml-2 flex items-center justify-center w-9 h-9 rounded-full border-3 border-borderTone">
              <button onClick={() => setView(!view)}>
                <Image src={prvz} alt="User Profile" className="w-8.75 h-8.75 rounded-full p-0.5 cursor-pointer" />
                { view &&(
                  <Menu_user />
                )}
              </button>
            </div>
          </Flex>
        </Flex>
      </Container>
    </>
  );
};

export default Navbar;
