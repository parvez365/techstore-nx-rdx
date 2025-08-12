import React from "react";
import Link from 'next/link';
import Image from 'next/image';

import Flex from '../../layer/Flex';
import cpu from '@/assets/images/msi_cpu.png';
import cross from '@/assets/icons/Cross.png';
import edit from '@/assets/icons/Edit.png';

const Cart_product = () => {
  return (
    <div className="p-4.5 relative border-b-1 border-borderTone">
      <Flex className="items-center">
        <h2>1 x</h2>
        <Link href="/">
          <Image src={cpu} alt="msi-cpu" className="w-16 h-16" />
        </Link>
        <div className="text-start w-42">
          <h4 className="font-normal text-sm text-black">
            EX DISPLAY : MSI Pro 16 Flex-036AU 15.6 MULTITOUCH All-In-On...
          </h4>
        </div>
      </Flex>
      <div className="absolute top-5 right-5">
        <Link href="/">
          <Image src={cross} alt="cross icon" className="mb-1 w-5 h-5" />
        </Link>
        <Link href="/">
          <Image src={edit} alt="edit icon" className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
};

export default Cart_product;
