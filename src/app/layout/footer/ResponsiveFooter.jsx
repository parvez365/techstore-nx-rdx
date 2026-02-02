"use client"
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { FaPlus, FaMinus } from "react-icons/fa6";

import FooterData from "./FooterData";

const ResponsiveFooter = () => {
  let footerMenu = FooterData;
 
  const [openMenuId, setOpenMenuId] = useState(null);
  const [contentHeights, setContentHeights] = useState({});

  const contentRefs = useRef({});
  
  useEffect(() => {
    const newHeights = {};
    footerMenu.forEach(item => {
      if (contentRefs.current[item.id]) {
        newHeights[item.id] = openMenuId === item.id ? contentRefs.current[item.id].scrollHeight : 0;
      }
    });
    setContentHeights(newHeights);
  }, [openMenuId]);

   const handleMenuToggle = (menuId) => {
    setOpenMenuId(openMenuId === menuId ? null : menuId);
  };
  return (
    <div className='block xl:hidden'>
      <div className="md:flex items-baseline justify-between pb-10">
        <ul className={`flex flex-col w-full`}>
          {footerMenu.map((item) => (
            <li key={item.id} className="mb-2 border border-borderCuz first:border-t">
              <button onClick={() => handleMenuToggle(item.id)} className="w-full border-b border-borderCuz flex items-center justify-between">
                <Link href={item.path} className="ml-4 py-3 font-semibold text-sm text-white cursor-pointer">
                  {item.name}
                </Link>
                <div className="mr-4 text-white cursor-pointer">
                  {openMenuId === item.id ?  <FaMinus /> : <FaPlus />}
                </div>
              </button>

              {item.footerMenuList && (
                <div
                  ref={el => contentRefs.current[item.id] = el}
                  style={{ height: `${contentHeights[item.id] || 0}px` }}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${openMenuId === item.id ? "opacity-100" : "opacity-0"}`}
                >
                  <div className="font-normal text-xs leading-5.5 tracking-[-2%]">
                    {item.footerMenuList && item.footerMenuList.length > 0 && (
                      <ul>
                        {item.footerMenuList.map((subItem) => (
                          <li key={subItem.id} className="w-full px-6 py-2">
                            <Link href={subItem.path} className="font-semibold text-sm text-white cursor-pointer">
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
        </ul>
        <div className="md:w-135 lg:w-112 mt-8 md:mt-0 ml-2 md:ml-8">
          <h4 className="hidden lgx:block font-medium text-xl text-white/50">Address</h4>
          <div className="mt-0 lgx:mt-8 ">
            <h4 className="my-2 font-semibold text-[15px] text-white">
              Address: <span className="ml-1 font-medium text-sm"> South Keranigonj, Dhaka-1310</span>
            </h4>
            <h4 className="my-2 font-semibold text-[15px] text-white">
              E-mail: <span className="ml-1 font-medium text-sm text-secondary"><Link href="mailto:parvez.devp@gmail.com"> parvez.devp@gmail.com</Link></span>
            </h4>
            <h4 className="my-2 font-semibold text-[15px] text-white">
              Phone: <span className="ml-1 font-medium text-sm text-secondary"><Link href="tel:+8809696365626"> +8809696365626</Link></span>
            </h4>
            <div>
              <p className="font-semibold text-[15px] text-white"><u>We are open:</u></p>
              <h3 className="my-2 font-medium text-[15px] text-white/50">
                Monday-Thursday: <span className="ml-1 text-sm text-white">9:00 AM - 5:30 PM</span>
              </h3>
              <h3 className="my-2 font-medium text-[15px] text-white/50">
                Friday: <span className="ml-1 text-sm text-white">9:00 AM - 6:00 PM</span>
              </h3>
              <h3 className="my-2 font-medium text-[15px] text-white/50">
                Saturday: <span className="ml-1 text-sm text-white">11:00 AM - 5:00 PM</span>
              </h3>
            </div>
          </div>
        </div> 
      </div>
    </div>
  )
}

export default ResponsiveFooter;