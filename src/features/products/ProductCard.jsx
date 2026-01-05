"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Flex from "@/components/layer/Flex";
import { FiShoppingCart } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";

import { useGetProductsQuery } from "./apiProducts";
import { addToCart, loadCartFromStorage } from "./CartSlice";
import { openMiniCart } from "../miniCartSlice";

const ProductCard = ({ startLimit, endLimit, showCount = 4, MarginY, widthCuz, flexGap, paddingCuz, imageWidth, imageHeight, paddingY, textCuz, leadingCuz, pagingHidden }) => {
  const dispatch = useDispatch();
  const [cartStatus, setCartStatus] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const { data, error, isLoading } = useGetProductsQuery();

  const cart = useSelector((state) => state.cart);
  const cartItems = cart.cartItems || [];

  useEffect(() => {
    dispatch(loadCartFromStorage());
    updateCartStatus();
  }, [dispatch]);

  useEffect(() => {
    updateCartStatus();
  }, [cartItems]);

  const updateCartStatus = () => {
    try {
      const status = {};
      cartItems.forEach(item => {
        status[item.id] = true;
      });
      setCartStatus(status);
    } catch (error) {
      console.log("Error updating cart status:", error);
    }
  }

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  }

  const handleViewCart = () => {
    dispatch(openMiniCart());
  }

  const isInCart = (productId) => {
    return cartStatus[productId] || false;
  }

  // paginated products
  const productsPerPage = endLimit - startLimit;

  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;

  const products = data?.products?.slice(startIndex, endIndex) || [];
  
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  }

  const totalProducts = data?.products?.length || 0;
  const totalPages = Math.ceil(totalProducts / productsPerPage);

  const getVisiblePages = () => {
    const maxVisiblePages = 3;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    return Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);
  };

  return (
    <div>
      {isLoading ? (
          <Flex className="justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <span className="ml-3">Loading products...</span>
          </Flex>
        ) : error ? (
          <div className="text-center p-8">
            <h3 className="text-red-600 text-lg font-semibold mb-2">
              Error loading products
            </h3>
            <p className="text-red-500 mb-4">
              {error?.status || "Unknown error"}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <Flex className={`flex-wrap items-center justify-center ${flexGap || 'gap-6'}`}>
              {products.map((product, index) => {
                const productInCart = isInCart(product.id);

                return (
                  <div key={product.id}
                    className={`${MarginY || 'my-0'} ${widthCuz || 'w-75'} ${paddingCuz || 'p-6.5'} border border-gray-200 rounded-2xl relative bg-white hover:shadow-lg transition-shadow duration-300
                        ${showCount === 2 && index >= 2 ? 'hidden xl:block' : 
                          showCount === 3 && index >= 3 ? 'hidden xl:block' :
                          showCount === 4 ? '' : ''}
                      `}
                  >
                    <div className="mb-2">
                      <span className={`text-xs font-medium px-2 py-1 rounded 
                        ${product.availabilityStatus === "In Stock"
                            ? "bg-green-100 text-green-800" : product.availabilityStatus === "Out of Stock"
                            ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-600"
                        }`}
                      >
                        {` ${product.availabilityStatus} ${product.stock} `}
                      </span>
                    </div>

                    {/* Product Image */}
                    <div className={`${paddingY || 'py-6'} flex justify-center`}>
                      <Link href={`/product/${product.id}`}>
                        <Image
                          src={product.images[0]}
                          alt={product.title}
                          loading="lazy"
                          width={imageWidth || 220}
                          height={imageHeight || 200}
                          className="object-cover rounded-lg hover:scale-110 transition-all duration-700"
                        />
                      </Link>
                    </div>

                    {/* Rating */}
                    {/* <div className="flex items-center mb-2">
                        <span className="text-yellow-400">⭐</span>
                        <span className="ml-2 font-normal text-xs text-[#A2A6B0]">
                          {typeof product.rating === 'number' ? product.rating.toFixed(1) : product.rating}
                        </span>
                      </div> */}
                    <Flex className="mb-2.5 justify-center">
                      <div className="inline items-center bg-yellow-100 px-3 py-1 rounded-full">
                        <span className="text-yellow-500 text-sm font-medium">
                          {product.rating || 0} ★
                        </span>
                      </div>
                    </Flex>

                    {/* Product Description */}
                    <Link href={`/product/${product.id}`} className="text-center">
                      <h3 className={`font-semibold ${textCuz || 'text-xl'} ${leadingCuz || 'leading-8'} text-gray-800 truncate`}>
                        {product.title}
                      </h3>
                      {/* <h4 className="font-normal text-sm leading-6 text-black line-clamp-1">
                          {product.description.slice(1,60) + "..."}
                        </h4> */}
                    </Link>

                    {/* Prices */}
                    <Flex className="mt-3 mb-12 items-center justify-center">
                      <h4 className="mr-4 font-medium text-lg text-green-600 line-through">
                        {product.originalPrice
                          ? product.originalPrice : typeof product.price === "number"
                          ? `$${(product.price * 1.2).toFixed(2)}` : product.price}
                      </h4>
                      <h3 className={`font-semibold ${textCuz || 'text-xl'} text-green-700`}>
                        $ {typeof product.price === "number" ? product.price.toFixed(2) : product.price}
                      </h3>
                    </Flex>
                    <div className="w-full absolute left-0 bottom-0">
                      {productInCart ? (
                        <button
                          onClick={handleViewCart}
                          className="w-full py-3.5 rounded-b-2xl font-medium text-white text-center bg-green-600 hover:bg-green-700 transition-colors cursor-pointer"
                        >
                          <FiShoppingCart size={20} className="inline mr-2" />
                          View Cart
                        </button>
                      ) : (
                        <button 
                          onClick={() => handleAddToCart(product)}
                          className="w-full py-3.5 rounded-b-2xl font-medium text-white text-center bg-secondary hover:bg-blue-700 transition-colors cursor-pointer"
                        >
                          <FiShoppingCart size={20} className="inline mr-2" />
                          Add to Cart
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </Flex>

            {/* SIMPLE PAGINATION - FIXED */}
            {totalPages > 1 && (
              <div className={`${pagingHidden || "flex"} items-center justify-center mt-12 gap-2`}>
                {/* Previous Button */}
                {currentPage > 1 && (
                  <button 
                    onClick={() => handlePageChange(currentPage - 1)}
                    className="px-4 py-2 rounded-lg text-black bg-gray-200  hover:bg-gray-300"
                  >
                    Prev
                  </button>
                )}
                
                {/* Page Numbers */}
                {getVisiblePages().map((pageNum) => (
                  <button 
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-10 h-10 rounded-full ${currentPage === pageNum ? 'bg-blue-600 text-white' : 'text-black bg-gray-100 hover:bg-gray-200'}`}
                  >
                    {pageNum}
                  </button>
                ))}
                
                {/* Next Button */}
                {currentPage < totalPages && (
                  <button 
                    onClick={() => handlePageChange(currentPage + 1)}
                    className="px-4 py-2 rounded-lg text-black bg-gray-200 hover:bg-gray-300"
                  >
                    Next 
                  </button>
                )}
              </div>
            )}
          </>
        )
      }
    </div>
  );
};

export default ProductCard;
