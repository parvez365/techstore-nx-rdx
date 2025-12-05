"use client";
import React from 'react';
import Link from "next/link";
import Image from "next/image";

import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import Container from "@/components/layer/Container";

import BannerImg_01 from "@/assets/images/Banner_01.png";
import BannerImg_02 from "@/assets/images/Banner_02.jpg";
import BannerImg_03 from "@/assets/images/Banner_03.jpg";

function SampleNextArrow(props) {
  const { onClick } = props;
  return (
    <div
      className="absolute top-1/2 right-0 -translate-y-1/2 text-white cursor-pointer w-8 h-10 rounded-tl-3xl rounded-bl-3xl flex items-center justify-center bg-[#517DD4]/50"
      onClick={onClick}
    >
      <FaChevronRight />
    </div>
  );
}

function SamplePrevArrow(props) {
  const { onClick } = props;
  return (
    <div
      className="absolute top-1/2 left-0 -translate-y-1/2 text-white z-10 cursor-pointer w-8 h-10 rounded-tr-3xl rounded-br-3xl flex items-center justify-center bg-[#517DD4]/50"
      onClick={onClick}
    >
      <FaChevronLeft />
    </div>
  );
}

const Banner = () => {
  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    appendDots: (dots) => (
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "16px",
          transform: "translateX(-50%)",
        }}
      >
        <ul className="flex items-center justify-center gap-0 sm:gap-4"> {dots} </ul>
      </div>
    ),
    customPaging: (i) => (
      <div className="active w-3 sm:w-5 h-3 sm:h-5 text-[0px] rounded-full border-2 sm:border-3 border-[#517DD4] bg-transparent">
        {i + 1}
      </div>
    ),
  };

  let sliderImage = [
    { id: 1, title: "MSI-Gaming Pc", src: BannerImg_01, href: "/msi", alt: "Banner Image_01" },
    { id: 2, title: "A-315 Desktop", src: BannerImg_02, href: "/apple", alt: "Banner Image_02" },
    { id: 3, title: "hp-440 Laptop", src: BannerImg_03, href: "/hp", alt: "Banner Image_03" }
  ];
  return (
    <>
     <Container>
        <Slider {...settings}>
          {sliderImage.map((item) => (
            <div key={item.id}>
              <Link href={item.href} className="block relative after:content-[''] after:absolute after:top-0 after:left-0 after:w-full after:h-full after:bg-black/50 after:z-10 -z-10">
                <Image className="w-full h-96" src={item.src} alt={item.alt} />
                <h3 className="font-poppins font-bold text-sm sm:text-2xl text-white absolute bottom-4 left-2 sm:left-12 lg:left-40 lgx:left-56 z-20">
                  {item.title}
                </h3>
              </Link>
            </div>
          ))}
        </Slider>
      </Container>
    </>
  )
}

export default Banner;