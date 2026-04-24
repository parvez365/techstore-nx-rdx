"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaSquareFacebook, FaLinkedin } from "react-icons/fa6";

import Flex from '@/components/layer/Flex';
import FooterData from './FooterData';
import TopFooter from './topFooter/TopFooter';
import ResponsiveFooter from './ResponsiveFooter';

import paypal from "@/assets/images/paypal.png";
import visa from "@/assets/images/visa.png";
import master from "@/assets/images/master.png";
import express from "@/assets/images/express.png";

const Footer = () => {
  const footerMenu = FooterData;
  const [email, setEmail] = useState('');

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Subscribed email:', email);
    setEmail('');
  }

  return (
    <>
      <TopFooter />
      <div className="pt-12 bg-darkCuz">
        <div className='max-w-7xl mx-auto px-1'>
          <div className="pb-11 lg:flex items-center justify-between">
            <div className='text-center lg:text-start'>
              <h2 className="font-medium text-2xl xs:text-3xl lgx:text-4xl leading-12 text-white">Sign up to our newsletter.</h2>
              <p className="mt-2 font-light text-sm xs:text-base text-white">Be the first to hear about the latest offers.</p>
            </div>
            <form onSubmit={handleSubmit} className='flex items-center justify-center mt-6'>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={handleEmailChange} 
                placeholder="Your mail"
                required
                className="w-47 xsl:w-56 xs:w-64 sm:w-84 lgx:w-96 h-12 pl-3 border-2 border-white rounded-sm outline-0 placeholder:font-normal placeholder:text-base placeholder:leading-5 placeholder:text-hoverCuz focus:text-base focus:text-white"
              />
              <button className="ml-2 lgx:ml-6 px-6 lgx:px-8 py-4 rounded-full bg-secondary cursor-pointer font-semibold text-sm text-white">Subscribe</button>
            </form>
          </div>
          <div className='hidden xl:block'>
            <div className="pb-11">
              <ul className='flex gap-10.5'>
                { footerMenu.map((item) => (
                  <li key={item.id} >
                    <h4 className="font-medium text-lg text-white/50">
                      {item.name}
                    </h4>
                    {item.footerMenuList && item.footerMenuList.length > 0 && (
                      <ul className="mt-8 ">
                        {item.footerMenuList.map((subItem) => ( 
                          <li key={subItem.id} className="my-2">
                            <Link href={subItem.path} className="font-medium text-[15px] text-white">
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}  
                  </li>
                ))}
                <div className="w-80">
                  <h4 className="font-medium text-xl text-white/50">Address</h4>
                  <div className="mt-8 ">
                    <h4 className="my-2 font-semibold text-[15px] text-white">
                      Address: <span className="ml-1 font-medium"> South keranigonj, Dhaka-1310</span>
                    </h4>
                    <h4 className="my-2 font-semibold text-[15px] text-white">
                      E-mail: <span className="ml-1 font-medium text-secondary"><Link href="mailto:parvez.devp@gmail.com"> parvez.devp@gmail.com</Link></span>
                    </h4>
                    <h4 className="my-2 font-semibold text-[15px] text-white">
                      Phone: <span className="ml-1 font-medium text-secondary"><Link href="tel:+8809696365626"> +8809696365626</Link></span>
                    </h4>
                    <div>
                      <p className="font-semibold text-base text-white"><u>We are open:</u></p>
                      <h3 className="my-2 font-medium text-[15px] text-white/50">
                        Monday-Thursday: <span className="ml-1 text-white">9:00 AM - 5:30 PM</span>
                      </h3>
                      <h3 className="my-2 font-medium text-[15px] text-white/50">
                        Friday: <span className="ml-1 text-white">9:00 AM - 6:00 PM</span>
                      </h3>
                      <h3 className="my-2 font-medium text-[15px] text-white/50">
                        Saturday: <span className="ml-1 text-white">11:00 AM - 5:00 PM</span>
                      </h3>
                    </div>
                  </div>
                </div>  
              </ul>
            </div>
          </div>
          
          {/*responsive footer*/}
          <ResponsiveFooter />
        </div>

        <div className="border-t border-white/20">
          <div className="py-4.5 px-1 max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <Flex className="items-center gap-2">
                <Link href="https://www.facebook.com/parvezz365" target="_blank" className="text-xl text-white/50">
                  <FaSquareFacebook />
                </Link>
                <Link href="https://www.linkedin.com/in/parvez365" target="_blank" className="text-xl text-white/50">
                  <FaLinkedin />
                </Link>
              </Flex>
              <ul className="hidden md:flex items-center gap-2">
                <Link href="/" className="w-8.5 h-5.5 rounded-sm bg-white flex items-center justify-center">
                  <Image src={paypal} alt='Paypal'  width={30} height={20} className='w-auto h-auto'/>
                </Link>
                <Link href="/" className="w-8.5 h-5.5 rounded-sm bg-white flex items-center justify-center">
                  <Image src={visa} alt='visa'  width={30} height={20} className='w-auto h-auto'/>
                </Link>
                <Link href="/" className="w-8.5 h-5.5 rounded-sm bg-white flex items-center justify-center">
                  <Image src={master} alt='master'  width={30} height={20} className='w-auto h-auto'/>
                </Link>
                <Link href="/" className="w-8.5 h-5.5 rounded-sm bg-white flex items-center justify-center">
                  <Image src={express} alt='express' width={30} height={20} className='w-auto h-auto'/>
                </Link>
              </ul>
              <Flex className="items-center justify-center gap-2">
                <p className="font-medium text-xs text-white/60">Developed by 
                  <Link href="https://github.com/parvez365/" target="_blank" className="ml-1 text-white font-semibold underline">
                    Parvez365
                  </Link>
                </p>
              </Flex>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer;