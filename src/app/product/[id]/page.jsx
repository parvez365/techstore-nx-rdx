"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { useParams, useRouter } from "next/navigation";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import { FiShoppingCart, FiHeart } from "react-icons/fi";
import { FaPlus, FaMinus } from "react-icons/fa6";

import Container from "@/components/layer/Container";
import Flex from "@/components/layer/Flex";

import { useGetProductsQuery } from "@/features/products/apiProducts";
import { addToCart } from "@/features/products/CartSlice";

const ProductDetail = () => {
  const {id} = useParams();
  const { data, isLoading, error } = useGetProductsQuery(id);
  
  const dispatch = useDispatch();
  const router = useRouter();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product))
    router.push("/cart")
  }

  const handleBuyNow = (product) => {
    dispatch(addToCart(product));
    router.push("/checkout");
  }

  if (isLoading) {
    return (
      <Container className="my-12">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <span className="ml-3">Loading products...</span>
        </div>
      </Container>
    );
  }
  
  if (error) {
    return (
      <Container className="my-12 relative">
        <div className="text-center p-8 bg-red-50 rounded-lg">
          <h3 className="text-red-600 text-lg font-semibold mb-2">
            Error loading product
          </h3>
          <p className="text-red-500 mb-4">
            {error?.message || "Unknown error"}
          </p>
          <button onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </Container>
    );
  }

   // Find the specific product - fix the array access
  const product = data.products.find(p => p.id === parseInt(id)) || data.products[id - 1];

  return (
    product ? (  
      <Container className="my-12">
        <div className="w-full mx-auto bg-white px-4 sm:px-6 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mx-auto md:px-2">
            <div>
              <Link href="/"
                className="mt-2 sm:ml-4 flex items-center gap-2 text-indigo-600 hover:text-indigo-800"
              >
                <FaArrowLeft size={20} />
                Back to Products
              </Link>
              <Image
                src={product.images[0] || "/placeholder.png"}
                alt={product.title || "Product image"}
                width={1000}
                height={1000}
                className="w-auto h-auto object-cover rounded-2xl"
              />
            </div>
            <div className="data w-full lg:pr-8 pr-0 xl:justify-start justify-center flex items-center max-lg:pb-10 xl:my-2 lg:my-5 my-0">
              <div className="data w-full max-w-xl">
                <h2 className="font-manrope font-bold text-xl md:text-3xl leading-10 text-gray-900 mb-2 capitalize">
                  {product.title || "Product Title"}
                </h2>
                <div className="mb-6 flex items-center gap-4 md:gap-12">
                  {/* Prices */}
                  <Flex className="items-center">
                    <h3 className="font-semibold text-base md:text-xl text-black">
                      ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
                    </h3>
                    <h4 className="ml-3 md:ml-4 font-medium text-lg text-black line-through">
                      {product.originalPrice ? product.originalPrice : typeof product.price === 'number' ? `$${(product.price * 1.2).toFixed(2)}`: product.price}
                    </h4>
                  </Flex>
                  <Flex className="items-center gap-2">
                    <Flex className="items-center gap-0.5">
                      {/* Dynamic star rating */}
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                          key={star}
                          width={20}
                          height={20}
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M9.10326 2.31699C9.47008 1.57374 10.5299 1.57374 10.8967 2.31699L12.7063 5.98347C12.8519 6.27862 13.1335 6.48319 13.4592 6.53051L17.5054 7.11846C18.3256 7.23765 18.6531 8.24562 18.0596 8.82416L15.1318 11.6781C14.8961 11.9079 14.7885 12.2389 14.8442 12.5632L15.5353 16.5931C15.6754 17.41 14.818 18.033 14.0844 17.6473L10.4653 15.7446C10.174 15.5915 9.82598 15.5915 9.53466 15.7446L5.91562 17.6473C5.18199 18.033 4.32456 17.41 4.46467 16.5931L5.15585 12.5632C5.21148 12.2389 5.10393 11.9079 4.86825 11.6781L1.94038 8.82416C1.34687 8.24562 1.67438 7.23765 2.4946 7.11846L6.54081 6.53051C6.86652 6.48319 7.14808 6.27862 7.29374 5.98347L9.10326 2.31699Z"
                            fill={
                              star <= (product.rating || 0)
                                ? "#FBBF24"
                                : "#D1D5DC"
                            }
                          />
                        </svg>
                      ))}
                    </Flex>
                    <span className="hidden md:block ml-1 sm:ml-2 font-normal leading-7 text-gray-500 text-sm ">
                      {product.rating || 0} Reviews
                    </span>
                  </Flex>
                </div>
                <p className="text-gray-500 text-base font-normal mb-5">
                  {product.description || "No description available."}
                  {product.description && (
                    <Link href="/not-found" className="ml-1 text-indigo-600">
                    Read more...
                    </Link>
                  )}
                </p>
                <ul className="grid gap-y-4 mb-8">
                  <li className="flex items-center gap-3">
                    <FaCheckCircle size={24} className="text-indigo-600"/>
                    <div className="font-normal text-base text-gray-900 ">
                        {product.brand ? ` Brand: ${product.brand}` : "" }
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <FaCheckCircle size={24} className="text-indigo-600"/>
                    <span className="font-normal text-base text-gray-900 ">
                      {product.weight ? ` weight: ${product.weight} gm` : "" }
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <FaCheckCircle size={24} className="text-indigo-600"/>
                    <span className="font-normal text-base text-gray-900 ">
                      {product.dimensions.width ? ` width: ${product.dimensions.width} inc` : "" }
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <FaCheckCircle size={24} className="text-indigo-600"/>
                    <span className="font-normal text-base text-gray-900 ">
                      {product.dimensions.height ? ` height: ${product.dimensions.height} inc` : "" }
                    </span>
                  </li>
                </ul>
                {/* <p className="text-gray-900 text-lg leading-8 font-medium mb-4">
                  Size
                </p>
                <div className="w-full pb-8 border-b border-gray-100 flex-wrap">
                  <div className="grid grid-cols-3 min-[400px]:grid-cols-5 gap-3 max-w-md">
                    <button className="bg-white text-center py-1.5 px-6 w-full font-semibold text-lg leading-8 text-gray-900 border border-gray-200 flex items-center rounded-full justify-center transition-all duration-300 hover:bg-gray-50 hover:shadow-sm hover:shadow-gray-100 hover:border-gray-300 visited:border-gray-300 visited:bg-gray-50">
                      S
                    </button>
                    <button className="bg-white text-center py-1.5 px-6 w-full font-semibold text-lg leading-8 text-gray-900 border border-gray-200 flex items-center rounded-full justify-center transition-all duration-300 hover:bg-gray-50 hover:shadow-sm hover:shadow-gray-100 hover:border-gray-300 visited:border-gray-300 visited:bg-gray-50">
                      M
                    </button>
                    <button className="bg-white text-center py-1.5 px-6 w-full font-semibold text-lg leading-8 text-gray-900 border border-gray-200 flex items-center rounded-full justify-center transition-all duration-300 hover:bg-gray-50 hover:shadow-sm hover:shadow-gray-100 hover:border-gray-300 visited:border-gray-300 visited:bg-gray-50">
                      L
                    </button>
                    <button className="bg-white text-center py-1.5 px-6 w-full font-semibold text-lg leading-8 text-gray-900 border border-gray-200 flex items-center rounded-full justify-center transition-all duration-300 hover:bg-gray-50 hover:shadow-sm hover:shadow-gray-100 hover:border-gray-300 visited:border-gray-300 visited:bg-gray-50">
                      XL
                    </button>
                    <button className="bg-white text-center py-1.5 px-6 w-full font-semibold text-lg leading-8 text-gray-900 border border-gray-200 flex items-center rounded-full justify-center transition-all duration-300 hover:bg-gray-50 hover:shadow-sm hover:shadow-gray-100 hover:border-gray-300 visited:border-gray-300 visited:bg-gray-50">
                      XXL
                    </button>
                  </div>
                </div> */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-8">
                  <div className="flex sm:items-center sm:justify-center w-full">
                    <button className="group py-4 px-6 border border-gray-400 rounded-l-full bg-white transition-all duration-300 hover:bg-gray-50 hover:shadow-sm hover:shadow-gray-300">
                      <FaMinus size={22} />
                    </button>
                    <input
                      type="text"
                      className="font-semibold text-gray-900 cursor-pointer text-lg py-[13px] px-6 w-full sm:max-w-[118px] outline-0 border-y border-gray-400 bg-transparent placeholder:text-gray-900 text-center hover:bg-gray-50"
                      placeholder="1"
                      defaultValue="1"
                    />
                    <button className="group py-4 px-6 border border-gray-400 rounded-r-full bg-white transition-all duration-300 hover:bg-gray-50 hover:shadow-sm hover:shadow-gray-300">
                      <FaPlus size={22} />
                    </button>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="group py-4 px-5 rounded-full bg-indigo-50 text-indigo-600 font-semibold text-lg w-full flex items-center justify-center gap-2 transition-all duration-500 hover:bg-indigo-100"
                  >
                    <FiShoppingCart size={22} />
                    Add to cart
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <button className="group transition-all duration-500 p-4 rounded-full bg-indigo-50 hover:bg-indigo-100 hover:shadow-sm hover:shadow-indigo-300">
                    <FiHeart size={26} className="text-indigo-500" />
                  </button>
                  <button
                    onClick={() => handleBuyNow(product)}
                    className="text-center w-full px-5 py-4 rounded-[100px] bg-indigo-600 flex items-center justify-center font-semibold text-lg text-white shadow-sm transition-all duration-500 hover:bg-indigo-700 hover:shadow-indigo-400"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    ) : (
      <Container className="my-12">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold">Product not found</h2>
          <Link href="/" className="text-indigo-600 hover:underline mt-4 inline-block">
            Go back to homepage
          </Link>
        </div>
      </Container>
    )
  );
}

export default ProductDetail;