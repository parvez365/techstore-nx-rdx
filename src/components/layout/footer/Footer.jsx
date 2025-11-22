import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaSquareFacebook, FaLinkedin } from "react-icons/fa6";

import Container from '../../layer/Container';
import Flex from '../../layer/Flex';

import paypal from "@/assets/images/paypal.png";
import visa from "@/assets/images/visa.png";
import master from "@/assets/images/master.png";
import express from "@/assets/images/express.png";

const Footer = () => {
  return (
    <>
      <div className="pt-12 bg-[#020203]">
        <Container>
          <Flex className="pb-11 items-center justify-between">
            <div>
              <h2 className="font-poppins font-medium text-4xl leading-12 text-white">Sign Up To Our Newsletter.</h2>
              <p className="mt-2 font-poppins font-light text-base text-white">Be the first to hear about the latest offers.</p>
            </div>
            <div>
              <input
                type="email"
                className="w-96 h-12 pl-3 border-2 border-white rounded-sm outline-0 placeholder:font-DM placeholder:font-normal placeholder:text-base placeholder:leading-5 placeholder:capitalize placeholder:text-white focus:text-base focus:text-white"
                placeholder="Your mail"
              />
              <button className="ml-6 px-8 py-4 rounded-full bg-secondary cursor-pointer font-poppins font-semibold text-sm text-white">Subscribe</button>
            </div>
          </Flex>
          <Flex className="pb-11 justify-between">
            <div className="w-50">
              <h4 className="font-poppins font-medium text-lg text-white/50">Information</h4>
              <ul className="mt-8 ">
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">About Us</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">About Zip</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Privacy Policy</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Search Product</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Terms & Condition</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Orders and Returns</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Contact Us</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Advanced Search</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Newsletter Subscription</Link></li>
              </ul>
            </div>
            <div className="w-70">
              <h4 className="font-poppins font-medium text-lg text-white/50">PC Parts</h4>
              <ul className="mt-8 ">
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">CPUS</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Add On Cards</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Hard Drives (Internal)</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Graphic Cards</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Keyboards / Mice</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Cases / Power Supplies / Cooling</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">RAM (Memory)</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Speakers / Headsets</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Motherboards</Link></li>
              </ul>
            </div>
            <div className="w-42">
              <h4 className="font-poppins font-medium text-lg text-white/50">Desktop PCs</h4>
              <ul className="mt-8 ">
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Custom PCs</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Servers PCs</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">MSI All-In-One PCs</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">HP / Compaq PCs</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">ASUS PCs</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Tecs PCs</Link></li>
              </ul>
            </div>
            <div className="w-56">
              <h4 className="font-poppins font-medium text-lg text-white/50">Laptops</h4>
              <ul className="mt-8 ">
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Everyday Use Notebooks</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">MSI Workstation Series</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">MSI Prestige Series</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Tablets and Pads</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Netbooks</Link></li>
                <li className="my-2"><Link href="/" className="font-poppins font-medium text-[15px] text-white">Infinity Gaming Notebooks</Link></li>
              </ul>
            </div>
            <div className="w-84">
              <h4 className="font-poppins font-medium text-xl text-white/50">Address</h4>
              <div className="mt-8 ">
                <h4 className="my-2 font-poppins font-semibold text-[15px] text-white">
                  Address: <span className="ml-1 font-medium"> South Keranigonj, Dhaka-1310</span>
                </h4>
                <h4 className="my-2 font-poppins font-semibold text-[15px] text-white">
                  E-mail: <span className="ml-1 font-medium text-secondary"><Link href="mailto:parvez.devp@gmail.com"> parvez.devp@gmail.com</Link></span>
                </h4>
                <h4 className="my-2 font-poppins font-semibold text-[15px] text-white">
                  Phones: <span className="ml-1 font-medium text-secondary"><Link href="tel:+8809696365626"> +8809696365626</Link></span>
                </h4>
                <div>
                  <p className="font-poppins font-semibold text-base text-white"><u>We are open:</u></p>
                  <h3 className="my-2 font-poppins font-medium text-[15px] text-white/50">
                    Monday-Thursday: <span className="ml-1 text-white">9:00 AM - 5:30 PM</span>
                  </h3>
                  <h3 className="my-2 font-poppins font-medium text-[15px] text-white/50">
                    Friday: <span className="ml-1 text-white">9:00 AM - 6:00 PM</span>
                  </h3>
                  <h3 className="my-2 font-poppins font-medium text-[15px] text-white/50">
                    Saturday: <span className="ml-1 text-white">11:00 AM - 5:00 PM</span>
                  </h3>
                </div>
              </div>
            </div>  
          </Flex>
        </Container>
        <Container className="border-t border-white/20">
        <div className="py-4.5">
          <Flex className="items-center justify-between">
            <Flex className="flex items-center gap-2">
              <Link href="https://www.facebook.com/" className="text-xl text-white/50">
                <FaSquareFacebook />
              </Link>
              <Link href="https://www.linkedin.com/" className="text-xl text-white/50">
                <FaLinkedin />
              </Link>
            </Flex>
            <Flex className="items-center gap-2">
              <Link href="/" className="w-8.5 h-5.5 rounded-sm bg-white flex items-center justify-center">
               <Image src={paypal} alt='Paypal'/>
              </Link>
              <Link href="/" className="w-8.5 h-5.5 rounded-sm bg-white flex items-center justify-center">
               <Image src={visa} alt='visa'/>
              </Link>
              <Link href="/" className="w-8.5 h-5.5 rounded-sm bg-white flex items-center justify-center">
               <Image src={master} alt='master'/>
              </Link>
              <Link href="/" className="w-8.5 h-5.5 rounded-sm bg-white flex items-center justify-center">
               <Image src={express} alt='express'/>
              </Link>
            </Flex>
            <Flex className="flex items-center gap-2">
              <Link href="/" className="font-poppins font-medium text-xs text-white/60">
                <p>Copyright © 2025 prvz-it.Ltd</p>
              </Link>
            </Flex>
          </Flex>
        </div>
        </Container>
      </div>
    </>
  )
}

export default Footer;