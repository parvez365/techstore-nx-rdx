"use client"
import React from 'react';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { FaArrowLeft } from 'react-icons/fa';

import Container from '@/components/layer/Container';

const Cart = () => {
  const cart = useSelector((state) => state.cart)
  return (
    <Container className="my-12 text-center">
      <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>
      {
        cart.cartItems.length === 0 ? (
         <div className="text-center py-12">
          <p className="text-gray-600 text-lg mb-6">Your cart is currently empty</p>
          <div>
            <Link href="/"
              className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 transition-colors font-medium"
            >
              <FaArrowLeft size={20} />
              Back to Products
            </Link>
          </div>
         </div>
        ) : (
         <div>
          {/* Cart items will go here */}
          <div className="mb-4">
            <p className="text-lg">
              You have {cart.cartItems.length} item{cart.cartItems.length !== 1 ? 's' : ''} in your cart
            </p>
          </div>
          
          {/* You can add:
            1. Cart items list
            2. Total calculation
            3. Checkout button
          */}
          
          <div className="mt-8">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              <FaArrowLeft size={20} />
              Continue Shopping
            </Link>
          </div>
         </div>
        )
      }
    </Container>
  )
}

export default Cart;