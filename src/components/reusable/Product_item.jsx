import React from "react";
import Link from "next/link";
import Image from "next/image";

import Flex from "../layer/Flex";

const Product_item = ({images, stock, icon: Icon, review, text, thrPrice, price}) => {
  return (
    <>
      <div className="w-59 px-5.5 py-5">
        <div className="">
          <Link href="/">
            <Image src={stock} alt="Stock Icon"/>
          </Link>
        </div>
        <div className="py-3">
          <Link href="/">
            <Image src={images} alt="PC Picture"/>
          </Link>
        </div>
        <Flex className="items-center">
          <ul className="flex justify-between">
            <li>{Icon && <Icon className="text-[#E9A426]" />}</li>
            <li>{Icon && <Icon className="text-[#E9A426]" />}</li>
            <li>{Icon && <Icon className="text-[#E9A426]" />}</li>
            <li>{Icon && <Icon className="text-[#E9A426]" />}</li>
            <li>{Icon && <Icon className="text-[#CACDD8]" />}</li>
          </ul>
          <p className="ml-2 font-normal lg:text-xs lgx:text-sm text-[#A2A6B0]">
            {review}
          </p>
        </Flex>
        <div className="my-2">
          <h3 className="font-normal lg:text-sm lgx:text-[15px] leading-6 text-black">
            {text}
          </h3>
        </div>
        <Flex className="my-3">
          <h4 className="mr-8 font-medium text-base text-[#666666] line-through">
            {thrPrice}
          </h4>
          <h3 className="font-bold lg:text-base lgx:text-lg text-black">
            {price}
          </h3>
        </Flex>
      </div>
    </>
  );
};

export default Product_item;
