import React from 'react';
import Link from "next/link";
import Image from "next/image";

import Flex from '@/components/layer/Flex';

const FooterReusable = ({src, alt, title, text}) => {
  return (
    <div className="mx-3 lgx:mx-6 my-6 lg:my-0 px-8 py-6 rounded-8 drop-shadow-lsl bg-white">
      <Flex className="items-center justify-center">
        <Link href="/" className="w-16.25 h-16.25 rounded-full bg-secondary flex items-center justify-center">
          <Image className="w-7.25 h-7.25" src={src} alt={alt} />
        </Link>
      </Flex>
      <div className="mt-6 text-center">
        <h3 className="mb-3.25 font-bold text-lg leading-6 text-black">{title}</h3>
        <p className="font-normal text-sm leading-5 text-black">{text}</p>
      </div>
    </div>
  )
}

export default FooterReusable;