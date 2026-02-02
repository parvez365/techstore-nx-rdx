import React from "react";
import Image from "next/image";
import clock from "@/assets/icons/clock.png";
import location from "@/assets/icons/location.png";

const ShopInformation = () => {
  return (
    <div className="w-72 py-5 text-start border border-borderCuz bg-fieldCuz absolute top-7 lg:top-7.5 left-6 xsl:left-16 md:left-21 lg:left-30 z-50">
      <div className="shape w-3 h-3 rounded-sm border-t border-l border-borderCuz bg-fieldCuz rotate-45 absolute -top-1.5 left-49 xsl:left-45.5 md:left-47.5 lg:left-15.5"></div>
      <div className="time px-3 pb-5 flex border-b-2 border-borderCuz">
        <Image src={clock} alt="clock icon" className="w-8.75 h-8.75"/>
        <div className="ml-2">
          <p className="mt-0.5 mb-2.5 font-medium text-sm leading-6 text-black"> We are open : </p>
          <h3 className="font-semibold text-sm text-black">
            Mon-Thu: <span className="ml-1 text-black">9:00 AM - 5:30 PM</span>
          </h3>
          <h3 className="my-2 font-semibold text-sm text-black">
            Fri: <span className="ml-1 text-black">9:00 AM - 6:00 PM</span>
          </h3>
          <h3 className="font-semibold text-sm text-black">
            Sat: <span className="ml-1 text-black">11:00 AM - 5:00 PM</span>
          </h3>
        </div>
      </div>
      <div className="location px-3.75 py-4 flex border-b-2 border-borderCuz">
        <Image src={location} alt="location icon" className="w-8.75 h-8.75"/>
        <div className="ml-2">
          <h4 className="mt-0.5 mb-1.5 font-medium text-sm leading-6 text-black">
            Address :{" "}
          </h4>
          <p className="font-semibold text-sm text-black">South Keranigonj, Dhaka-1310</p>
        </div>
      </div>
      <div className="ml-3 mt-5 px-4">
        <h3 className="font-medium text-sm text-black">
          Phone :{" "}
          <a href="tel:+8809696365626" className="font-normal text-secondary">+8809696365626</a>
        </h3>
        <h3 className="mt-1.5 font-medium text-sm text-black">
          E-mail :{" "}
          <a href="mailto:parvez.devp@gmail.com" className="font-normal text-secondary">parvez.devp@gmail.com</a>
        </h3>
      </div>
    </div>
  );
};

export default ShopInformation;
