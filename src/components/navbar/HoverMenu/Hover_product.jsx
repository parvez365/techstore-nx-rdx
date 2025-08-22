import React from 'react';
import { FaStar } from "react-icons/fa";

import Flex from '../../layer/Flex';
import Product_item from '../../reusable/Product_item';

import Stock from '@/assets/icons/stock.png';
import Check from '@/assets/icons/check.png';

import Laptop_1 from '@/assets/images/Laptop_1.png';
import CPU_1 from '@/assets/images/CPU_1.png';

const Hover_product = () => {
  return (
    <>
      <Flex className="justify-between">
        <Product_item stock={Stock} images={Laptop_1} icon={FaStar} review="Reviews (4)" text="EX DISPLAY : MSI Pro 16 Flex-036AU 15.6 MULTITOUCH All-In-On" thrPrice="$499.00" price="$480.00" />
        <Product_item stock={Check} images={CPU_1} icon={FaStar} review="Reviews (4)" text="EX DISPLAY : MSI Pro 16 Flex-036AU 15.6 MULTITOUCH All-In-On" thrPrice="$499.00" price="$480.00" />
        <Product_item stock={Stock} images={Laptop_1} icon={FaStar} review="Reviews (4)" text="EX DISPLAY : MSI Pro 16 Flex-036AU 15.6 MULTITOUCH All-In-On" thrPrice="$499.00" price="$480.00" />
        <Product_item stock={Stock} images={CPU_1} icon={FaStar} review="Reviews (4)" text="EX DISPLAY : MSI Pro 16 Flex-036AU 15.6 MULTITOUCH All-In-On" thrPrice="$499.00" price="$480.00" />
      </Flex>
    </>
  )
}

export default Hover_product;