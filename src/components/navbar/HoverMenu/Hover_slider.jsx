"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

import Slider from "react-slick";

import brandLogo_01 from "@/assets/logo/brandLogo_01.png";
import brandLogo_02 from "@/assets/logo/brandLogo_02.png";
import brandLogo_03 from "@/assets/logo/brandLogo_03.png";
import brandLogo_04 from "@/assets/logo/brandLogo_04.png";
import brandLogo_05 from "@/assets/logo/brandLogo_05.png";
import brandLogo_06 from "@/assets/logo/brandLogo_06.png";
import brandLogo_07 from "@/assets/logo/brandLogo_07.png";

const Hover_slider = () => {

   const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    // responsive: [
    //   {
    //     breakpoint: 1024,
    //     settings: {
    //       slidesToShow: 5,
    //     }
    //   },
    //   {
    //     breakpoint: 768,
    //     settings: {
    //       slidesToShow: 3,
    //     }
    //   },
    //   {
    //     breakpoint: 480,
    //     settings: {
    //       slidesToShow: 2,
    //     }
    //   }
    // ]
  };

  const hoverMenuLogo = [
    { id: 1, src: brandLogo_01, href: "/roccat", alt: "Roccat Logo" },
    { id: 2, src: brandLogo_02, href: "/msi", alt: "MSI Logo" },
    { id: 3, src: brandLogo_03, href: "/razer", alt: "Razer Logo" },
    { id: 4, src: brandLogo_04, href: "/rmaltake", alt: "Thermaltake Logo" },
    { id: 5, src: brandLogo_05, href: "/adata", alt: "ADATA Logo" },
    { id: 6, src: brandLogo_06, href: "/hp", alt: "HP Logo" },
    { id: 7, src: brandLogo_07, href: "/gigabyte", alt: "Gigabyte Logo" }
  ];

  return (
    <>
      <Slider {...settings}>
        {hoverMenuLogo.map((item) => (
          <div key={item.id} className="px-2">
            <Link href={item.href} className="w-38.5 h-20 px-4">
              <Image src={item.src} alt={item.alt}  />
            </Link>
          </div>
        ))}
      </Slider>
    </>
  );
};

export default Hover_slider;
