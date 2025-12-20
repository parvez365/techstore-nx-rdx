"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch } from "react-redux";

import Flex from "@/components/layer/Flex";

import { useGetProductsQuery } from "@/features/products/apiProducts";
import { addToCart } from "@/features/products/CartSlice";

const HoverProducts = ({ startLimit, endLimit }) => {
  const { data, isLoading, isError } = useGetProductsQuery();
  const product = data?.products?.slice(startLimit, endLimit) || [];
  const dispatch = useDispatch()

  const handleAddToCart = (product) => {
    dispatch(addToCart(product))
  }

  return (
    <div>
      {isLoading ? (
        <div className="flex justify-center items-center h-40">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
          <span className="ml-3">Loading products...</span>
        </div>
      ): isError ? (
        <div className="text-center p-4 bg-red-50 rounded-lg">
          <h3 className="text-red-600 text-lg font-semibold mb-2">
            Error loading products
          </h3>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      ):(
        <Flex className="flex-wrap items-center justify-center gap-3.25">
          {product.map((product) => (
            <div key={product.id}
                className="mt-1.5 w-56 p-4 border border-borderCuz relative bg-white hover:shadow-lg transition-shadow duration-300"
              >
                <div className="mb-2">
                  <Link href="/">
                    <span className={`text-xs font-medium px-2 py-1 rounded ${
                        product.availabilityStatus === "In Stock"
                          ? "bg-green-100 text-green-800"
                          : product.availabilityStatus === "Out of Stock"
                          ? "bg-red-100 text-red-800"
                          : "bg-yellow-100 text-yellow-600"
                      }`}
                    >
                      {` ${product.availabilityStatus} ${product.stock} `}
                    </span>
                  </Link>
                </div>

                {/* Product Image */}
                <div className="py-6 flex justify-center">
                  <Link href={`/product/${product.id}`}>
                    <Image
                      src={product.images[0]}
                      alt={product.title}
                      width={120}
                      height={100}
                      className="object-cover rounded-lg hover:scale-110 transition-all duration-700"
                      loading="lazy"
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
                    <span className="text-yellow-600 text-sm font-medium">
                      {product.rating} ★
                    </span>
                  </div>
                </Flex>

                {/* Product Description */}
                <Link href={`/product/${product.id}`} className="text-center">
                  <h3 className="font-semibold text-lg leading-7 text-gray-800 truncate">
                    {product.title}
                  </h3>
                  {/* <h4 className="font-normal text-sm leading-6 text-black line-clamp-1">
                      {product.description.slice(1,60) + "..."}
                    </h4> */}
                </Link>

                {/* Prices */}
                <Flex className="mt-3 mb-12 items-center justify-center">
                  <h4 className="mr-4 font-medium text-base text-green-500 line-through">
                    {product.originalPrice
                      ? product.originalPrice
                      : typeof product.price === "number"
                      ? `$${(product.price * 1.2).toFixed(2)}`
                      : product.price}
                  </h4>
                  <h3 className="font-semibold text-lg text-green-700">
                    $
                    {typeof product.price === "number"
                      ? product.price.toFixed(2)
                      : product.price}
                  </h3>
                </Flex>
                <div className="absolute -left-0.25 bottom-0">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-56 py-3.5 cursor-pointer text-white font-medium bg-blue-600 hover:bg-blue-700 transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
            </div>
          ))}
        </Flex>
      )}
    </div>
  );
};

export default HoverProducts;
