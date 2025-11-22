import React from "react";
import Link from "next/link";
import Image from "next/image";

import Flex from "@/components/layer/Flex";
import MenuCartProduct from "./MenuCartProduct";

import paypal from "@/assets/icons/paypal.png";

const MenuCart = () => {

  const cartItems = [
    { id: 1, name: "Product 1", price: 249.50 },
    { id: 2, name: "Product 2", price: 249.50 }
  ];
  const itemCount = cartItems.length;
  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="w-77.5 py-6 border-1 border-borderTone bg-white drop-shadow-mk absolute top-17.5 lg:top-17.25 -right-4 -translate-y-6 z-10">
      <div className="shape w-3 h-3 rounded-sm border-t-1 border-l-1 border-borderTone bg-white rotate-45 absolute right-4 -top-1.5"></div>
      <div className="border-b-1 border-borderTone">
        <div className="text-center mb-5">
          <h3 className="my-1.5 font-semibold text-lg leading-7 text-black">
            My Cart
          </h3>
          <p className="font-normal text-sm text-[#A2A6B0]">
            {itemCount} {itemCount === 1 ? 'item' : 'items'} in cart
          </p>
          <Link href="/cart" className="flex justify-center">
            <h4 className="w-60 h-10 mt-3 border-2 border-secondary rounded-[48px] flex justify-center items-center font-semibold text-sm text-secondary">
              View or Edit Your Cart
            </h4>
          </Link>
        </div>
      </div>
      <div>
        {cartItems.map(item => (
          <MenuCartProduct key={item.id} product={item} text="EX DISPLAY : MSI Pro 16 Flex-036AU 15.6 MULTITOUCH All-In-On" />
        ))}
      </div>
      <div className="">
        <div className="mt-4 mb-3.5">
          <h2 className="font-semibold text-sm leading-5 text-[#A2A6B0]">
            Subtotal:{" "}
            <span className="text-lg leading-6.5 text-black">${subtotal.toFixed(2)}</span>
          </h2>
        </div>
        <div className="flex justify-center">
          <Link href="/checkout" >
            <h4 className="w-60 h-10 bg-secondary rounded-[48px] flex justify-center items-center font-semibold text-sm text-white">
              Go to Checkout
            </h4>
          </Link>
        </div>
        <div className="mt-1.5 flex justify-center">
          <Link href="/paypal-checkout" >
            <Flex className="items-center justify-between px-10 py-2.5 bg-[#FFB800] rounded-[48px]">
              <span className="mr-2 font-semibold text-xs text-black">
                Check out with
              </span>
              <Image src={paypal} alt="paypal" className="w-18 h-4.5" />
            </Flex>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MenuCart;
