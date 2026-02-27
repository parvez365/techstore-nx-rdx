"use client"
import React, { useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { FaArrowLeft } from "react-icons/fa";
import { FaPlus, FaMinus, FaCircleXmark } from "react-icons/fa6";

import Flex from "@/components/layer/Flex";
import paypal from "@/assets/icons/paypal.png";
import CheckoutButton from "@/components/button/CheckoutButton";

import { addToCart, removeFromCart, removeItemCompletely } from "@/features/products/productsCartSlice";
import { closeMiniCart } from "@/features/miniCart/miniCartSlice";

const MiniCart = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.productsCart?.cartItems);
  const miniCartRef = useRef(null);

  // Handle clicking outside to close the mini cart
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if the click is outside the mini cart
      if (miniCartRef.current && !miniCartRef.current.contains(event.target)) {
        // Check if the click was on the cart button (to avoid double toggling)
        const cartButton = document.querySelector('[data-cart-button="true"]');
        if (cartButton && !cartButton.contains(event.target)) {
          dispatch(closeMiniCart());
        }
      }
    };

    // Add event listener with a slight delay to avoid immediate closing
    // when the cart is first opened
    const timeoutId = setTimeout(() => {
      document.addEventListener("mousedown", handleClickOutside);
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dispatch]);

  const handleIncrement = (e, newItem) => {
    e.stopPropagation();
    dispatch(addToCart(newItem));
  }
  
  const handleDecrement = (e, itemId) => {
    e.stopPropagation();
    dispatch(removeFromCart(itemId));
  }

  const handleRemoveItem = (e, itemId) => {
    e.stopPropagation();
    dispatch(removeItemCompletely(itemId));
  }

  // Handle closing the cart when clicking on a link
  const handleLinkClick = () => {
    dispatch(closeMiniCart());
  };

  return (
    <div 
      ref={miniCartRef}
      onClick={(e) => e.stopPropagation()} 
      className="miniCartComponent w-77.5 py-4 border border-borderCuz bg-fieldCuz absolute top-17 -right-13 xsl:-right-4 -translate-y-6 z-50"
    >
      <div className="shape w-3 h-3 rounded-sm border-t border-l border-borderCuz rotate-45 bg-fieldCuz absolute right-12.75 xsl:right-4 -top-1.5"></div>
      
      {/* Header with close button */}
      <div className="flex justify-between items-center px-4 mb-2">
        <h3 className="font-semibold text-lg leading-7 text-black">My Cart</h3>
        <button 
          onClick={() => dispatch(closeMiniCart())}
          className="text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Close cart"
        >
          <FaCircleXmark size={20} />
        </button>
      </div>
        
      <div className="text-center pb-4 border-b border-borderCuz">
        <p className="font-normal text-sm text-hoverCuz border-2 border-secondary rounded-[48px] w-60 h-10 mx-auto flex justify-center items-center">
          Added {cart.length} item{cart.length !== 0 ? cart.length !== 1 ? "s" : "" : ''} in cart
        </p>
      </div>
          
      {cart.length === 0 ? (
        <div className="h-60 py-10 text-center border-b border-borderCuz">
          <p className="text-gray-600 text-base mb-4">Your cart is currently empty</p>
          <Link 
            href="/" 
            onClick={handleLinkClick}
            className="inline-flex items-center gap-2 font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            <FaArrowLeft size={20} />
            Back to Products
          </Link>
        </div>
      ) : (
        <div className="h-60 overflow-y-auto scroll-smooth">
          {cart.map((item) => {
            const itemId = item.id || item._id;
            return (
              <div key={itemId} className="px-4 relative border-b-1 border-borderCuz">
                <Flex className="py-2.5 items-center gap-2">
                  <div className="bg-white">
                    <Image 
                      src={item.images[0]}
                      alt={item.title}
                      width={64}
                      height={60}
                      className="object-cover rounded-2xl hover:scale-110 transition-all duration-700"
                    />
                  </div>
                  <div className="w-40">
                    <Link 
                      href={`/product/${itemId}`}
                      onClick={handleLinkClick}
                      className="font-normal text-sm leading-5 text-black hover:text-secondary transition-colors"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-1.5 font-normal text-sm text-secondary">
                      ${(item.price).toFixed(2)}
                    </p>
                  </div>
                </Flex>
                <div className="absolute top-3 right-4 flex flex-col items-end gap-5">
                  {/* Remove item button */}
                  <button 
                    onClick={(e) => handleRemoveItem(e, itemId)} 
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <FaCircleXmark size={20} />
                  </button>
                  
                  {/* Quantity controls */}
                  <div className="px-1 bg-gray-300 flex items-center">
                    <button 
                      onClick={(e) => handleDecrement(e, itemId)} 
                      className="w-4 h-4.5 flex items-center justify-center hover:bg-gray-400 transition-colors"
                      disabled={item.quantity <= 1}
                    >
                      <FaMinus className="font-normal text-sm text-gray-900"/>
                    </button>
                    <div className="w-6 text-center">
                      <h2 className="font-medium text-sm text-gray-900">
                        {item.quantity || 0}
                      </h2>
                    </div>
                    <button 
                      onClick={(e) => handleIncrement(e, item)}
                      className="w-4 h-4.5 flex items-center justify-center hover:bg-gray-400 transition-colors"
                    >
                      <FaPlus className="font-normal text-sm text-gray-900"/>
                    </button>
                  </div>
                </div>
                <p className="font-normal text-sm text-secondary border-t border-gray-200 py-1.5 text-right">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            )
          })}
        </div>
      )}
          
      <div>
        <div className="my-3">
          <h2 className="font-semibold text-sm leading-5 text-hoverCuz text-center">
            Subtotal:{" "}
            <span className="text-lg leading-6.5">
              ${cart.length > 0 ? cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2) : "0.00"}
            </span>
          </h2>
        </div>
            
        <div className="flex justify-center">
          <CheckoutButton />
        </div>
            
        <div className="mt-1.5 flex justify-center">
          <Link 
            href="/paypal-checkout"
            onClick={handleLinkClick}
          >
            <Flex className="items-center justify-between px-10 py-2.5 rounded-[48px] bg-[#FFB800] hover:bg-[#FFB800]/90 transition-colors cursor-pointer">
              <span className="mr-2 font-semibold text-xs leading-4 text-black">
                Check out with
              </span>
              <Image src={paypal} alt="paypal" className="w-18 h-4.5"/>
            </Flex>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MiniCart;