"use client"
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaXmark } from "react-icons/fa6";
import { FaArrowLeft } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';

import Container from '@/components/layer/Container';
import Flex from '@/components/layer/Flex';

import { addToCart, removeFromCart, removeItemCompletely } from '@/features/products/productsCartSlice';

const Cart = () => {
  const cart = useSelector((state) => state.productsCart);
  const dispatch = useDispatch();

  const handleIncrement = (item) => {
    dispatch(addToCart(item));
  };

  const handleDecrement = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleRemoveItem = (id) => {
    dispatch(removeItemCompletely(id));
  };

  return (
    <Container>
      <div className='my-8'>
        <h2 className="text-2xl font-bold text-center underline">Shopping Cart</h2>
      </div>
      {/* Header row */}
      <div className=' border-b border-borderCuz'>
        <div className='hidden md:flex justify-between items-center py-3 px-8'>
          <div className='w-94 text-start'>
            <h2 className='font-medium text-base leading-6 uppercase tracking-wider'>Product</h2>
          </div>
          <h2 className='font-medium text-base leading-6 uppercase tracking-wider'>Price</h2>
          <h2 className='font-medium text-base leading-6 uppercase tracking-wider'>Quantity</h2>
          <h2 className='font-medium text-base leading-6 uppercase tracking-wider'>Total</h2>
        </div>
      </div>
      <div className='py-10'>
        { cart.cartItems.length === 0 ? (
            <div className="text-center border-b border-borderCuz">
              <p className=" mb-5 text-lg text-gray-600">Your cart is currently empty</p>
              <Link href="/" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 transition-colors font-medium">
                <FaArrowLeft size={20} />
                  Back to Products
              </Link>
            </div>
          ) : (
            <div>
              {/* Cart items */}
              {cart.cartItems.map((item) => (
                <div key={item.id} className="flex flex-col md:flex-row items-center justify-between py-4 px-2 md:px-4 lg:px-6 border-b border-borderCuz">
                  {/* Product column */}
                  <Flex className='items-center md:max-w-120 gap-2.5 lg:gap-3'>
                    <Image
                      src={item.images[0]}
                      alt={item.title}
                      width={80}
                      height={80}
                      className="rounded-lg object-cover bg-fieldCuz"
                    />
                    <div className='w-46.75 xs:w-63.5 lg:w-72'>
                      <h4 className="font-medium text-lg truncate max-w-xs">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 font-normal text-sm max-w-xs line-clamp-2 text-gray-600">
                        {item.description}
                      </p>
                    </div>
                    <button 
                      onClick={() => handleRemoveItem(item.id)}
                      className="py-1 px-2 rounded-sm border border-borderCuz text-sm text-red-600 hover:text-red-800"
                    >
                      <FaXmark size={16} />
                    </button>
                  </Flex>
                  
                  <div className='w-80 md:w-77.5 lg:w-115 xl:w-162 mt-6 md:mt-0 xs:ml-17 md:ml-0 flex items-center justify-between'>
                    {/* Price column */}
                    <div className="text-center w-20">
                      <p className="font-semibold text-lg text-secondary">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>
                    
                    {/* Quantity column - Need to add quantity controls */}
                    <div className="text-center w-24">
                      <div className="flex items-center justify-center space-x-2">
                        <button 
                          onClick={() => handleDecrement(item.id)} 
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span className="font-medium">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => handleIncrement(item)} 
                          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    
                    {/* Total column */}
                    <div className="text-center w-20">
                      <p className="font-semibold text-lg text-secondary">
                        ${((item.price || 0) * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        }
        
        {/* Summary section - Only show if cart has items */}
        <Flex className='mt-3 justify-end'>
          <div className="w-92 p-4.25 xs:p-6 rounded-lg text-center bg-gray-50">
            <Flex className="mb-4 justify-between items-center">
              <h3 className="font-semibold text-lg text-black">Subtotal:</h3>
              <span className="font-bold text-xl text-secondary">
                ${cart.cartItems.length > 0 ? cart.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2) : "0.00"}
              </span>
            </Flex>
            <p className="mb-4 text-sm text-gray-600">
              Taxes and shipping calculated at checkout
            </p>
            <Link href="/checkout"
              className="block w-full h-12 rounded-[48px] bg-secondary hover:bg-secondary/90 transition-colors font-semibold text-white flex items-center justify-center"
            >
                Check Out
            </Link>
            <div className="mt-6">
              <Link href="/" className="inline-flex items-center gap-2 font-medium text-indigo-600 hover:text-indigo-800 transition-colors">
                <FaArrowLeft size={18} />
                  Continue Shopping
              </Link>
            </div>
          </div>
        
        </Flex>
      </div>
    </Container>
  )
}

export default Cart;