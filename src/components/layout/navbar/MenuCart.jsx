"use client"
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { FaArrowLeft, FaEdit } from "react-icons/fa";
import { FaCircleXmark } from "react-icons/fa6";

import Flex from "@/components/layer/Flex";

import paypal from "@/assets/icons/paypal.png";
import { removeItemCompletely } from "@/features/products/CartSlice";

const MenuCart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleRemoveItem = (id) => {
    dispatch(removeItemCompletely(id));
  };

  const subtotal = cart.cartItems.reduce(
    (total, item) => total + (item.price * item.quantity), 0
  );

  return (
    <div className="w-77.5 py-6 border border-borderCuz bg-fieldCuz absolute top-17.5 lg:top-17.25 -right-4 -translate-y-6 z-50">
      <div className="shape w-3 h-3 rounded-sm border-t-1 border-l-1 border-borderCuz rotate-45 bg-fieldCuz absolute right-4 -top-1.5"></div>
        <h3 className="my-1.5 text-center font-semibold text-lg leading-7 text-black">My Cart</h3>
        
        <div className="text-center pb-5 border-b-1 border-borderCuz">
          <p className="font-normal text-sm text-hoverCuz">
            {cart.cartItems.length} item{cart.cartItems.length !== 0 ? cart.cartItems.length !== 1 ? "s" : "" : ''} in cart
          </p>
          <Link href="/cart" className="flex justify-center">
            <h4 className="w-60 h-10 mt-3 border-2 border-secondary rounded-[48px] flex justify-center items-center font-semibold text-sm text-secondary">
              View or Edit Your Cart
            </h4>
          </Link>
        </div>
            
          {cart.cartItems.length === 0 ? (
              <div className="py-10 text-center border-b border-borderCuz">
                <p className="text-gray-600 text-base mb-4">Your cart is currently empty</p>
                <Link href="/" className="inline-flex items-center gap-2 font-medium text-indigo-600 hover:text-indigo-800 transition-colors">
                  <FaArrowLeft size={20} />
                    Back to Products
                </Link>
              </div>
            ) : (
              cart.cartItems.map((item) => (
                <div key={item.id || item._id} className="p-4 relative border-b-1 border-borderCuz">
                  <Flex className="items-center gap-1.5">
                    <h2 className="w-5 text-black">{item.quantity}x</h2>
                    <div className="bg-white">
                      <Image 
                        src={item.images[0]}
                        alt={item.title}
                        width={64}
                        height={60}
                        className="object-cover rounded-2xl"
                      />
                    </div>
                    <Link href="/cart" className="w-42 text-start">
                      <h4 className="font-normal text-base text-black">
                        {item.title}
                      </h4>
                      {/* <p className="font-semibold text-sm text-secondary">
                        ${item.price.toFixed(2)}
                      </p> */}
                    </Link>
                  </Flex>
                  <div className="absolute top-4 right-3 flex flex-col gap-1.5">
                    {/* Remove item button */}
                    <button onClick={() => handleRemoveItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                      <FaCircleXmark size={20} />
                    </button>
                    {/* Edit item button - you'll need to implement the edit functionality */}
                    <button className="text-gray-400 hover:text-blue-500 transition-colors">
                      <FaEdit size={20}/>
                    </button>
                  </div>
                </div>
              ))
            )
          }
            
        <div>
          <div className="mt-4 mb-3.5">
            <h2 className="font-semibold text-sm leading-5 text-hoverCuz text-center">
              Subtotal:{" "}
              <span className="text-lg leading-6.5">${subtotal.toFixed(2)}</span>
            </h2>
          </div>
              
          <div className="flex justify-center">
            <Link href="/checkout">
              <h4 className="w-60 h-10 bg-secondary rounded-[48px] flex justify-center items-center font-semibold text-sm text-white hover:bg-secondary/90 transition-colors">
                Go to Checkout
              </h4>
            </Link>
          </div>
              
          <div className="mt-1.5 flex justify-center">
            <Link href="/paypal-checkout">
              <Flex className="items-center justify-between px-10 py-2.5 rounded-[48px] bg-[#FFB800] cursor-pointer hover:bg-[#FFB800]/90 transition-colors">
                <span className="mr-2 font-semibold text-xs leading-4 text-black">
                  Check out with
                </span>
                <Image 
                  src={paypal}
                  alt="paypal"
                  className="w-18 h-4.5"
                />
              </Flex>
            </Link>
          </div>
        </div>
    </div>
  );
};

export default MenuCart;