"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { FaPlus, FaMinus } from "react-icons/fa6";
import { FiShoppingCart, FiHeart } from "react-icons/fi";
import { FaArrowLeft, FaCheckCircle, FaStar } from "react-icons/fa";

import Container from "@/components/layer/Container";
import Flex from "@/components/layer/Flex";

import { useGetProductsQuery } from "@/features/ApiConnect";
import { openMiniCart } from "@/features/miniCart/miniCartSlice";
import { addToCart, removeFromCart } from "@/features/products/productsCartSlice";

const productDetails = () => {
  const {id} = useParams();
  const dispatch = useDispatch();

  const { data, isLoading, error } = useGetProductsQuery(id);
  const { cartItems } = useSelector((state) => state.productsCart);

  const cartProduct = cartItems.find(item => item.id === parseInt(id));
  const productQuantity = cartProduct ? cartProduct.quantity : 0;

  {/* Product cart handler - navigates to cart page */}
  // const handleAddToCart = (product) => { dispatch(addToCart(product)) router.push("/cart") };

  const handleIncrement = (product) => {
    dispatch(addToCart(product));
  };
  
  const handleDecrement = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  const handleViewCart = () => {
    dispatch(openMiniCart());
  };

  const productInCart = cartItems.some(item => item.id === parseInt(id));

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
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </Container>
    );
  }

  const product = data.products.find(p => p.id === parseInt(id)) || data.products[id - 1];
  
  return (
    product ? (
      <Container className="my-6">
        <div className="w-full mx-auto bg-white px-4 sm:px-6 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mx-auto md:px-2">
            <div>
              <Link href="/" className="mt-2 sm:ml-4 flex items-center gap-2 text-indigo-600 hover:text-indigo-800">
                <FaArrowLeft size={20} />
                Back to Products
              </Link>
              <Image
                src={product.images[0] || "/placeholder.png"}
                alt={product.title || "Product image"}
                width={1000}
                height={800}
                className="w-auto h-auto object-cover rounded-2xl"
              />
            </div>
            <div className="data w-full lg:pr-8 pr-0 xl:justify-start justify-center flex items-center max-lg:pb-10 xl:my-2 lg:my-5 my-0">
              <div className="data w-full max-w-xl">
                <h2 className="font-manrope font-bold text-xl md:text-3xl leading-10 text-gray-900 mb-2 capitalize">
                  {product.title || "Product Title"}
                </h2>
                <div className="flex items-center gap-4 md:gap-12">
                  {/* Prices */}
                  <Flex className="items-center">
                    <h3 className="font-semibold text-base md:text-xl text-green-700">
                      ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
                    </h3>
                    <h4 className="ml-3 md:ml-4 font-medium text-lg text-green-600 line-through">
                      {product.originalPrice ? product.originalPrice : typeof product.price === 'number'
                                             ? `$${(product.price * 1.2).toFixed(2)}`: product.price
                      }
                    </h4>
                  </Flex>
                  <Flex className="items-center gap-2">
                    <Flex className="items-center gap-0.5">
                      {/* Dynamic star rating */}
                      {[1, 2, 3, 4, 5].map((star) => (
                        <div key={star} className={`w-4 h-4 md:w-5 md:h-5 ${star <= (product.rating || 0) ? "text-yellow-500" : "text-gray-300"}`}>
                          <FaStar className={star <= (product.rating || 0) ? "text-yellow-500" : "text-gray-300"} />
                        </div>
                      ))}
                    </Flex>
                    <span className="hidden md:block ml-1 sm:ml-2 font-normal leading-7 text-gray-500 text-sm">
                      {product.rating || 0} Reviews
                    </span>
                  </Flex>
                </div>
                <p className="my-5 font-normal text-base text-gray-500">
                  {product.description || "No description available."}
                  {product.description && (
                    <Link href="/not-found" className="ml-1 font-normal text-secondary">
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
                      {product.dimensions.width ? ` width: ${product.dimensions.width} mm` : "" }
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <FaCheckCircle size={24} className="text-indigo-600"/>
                    <span className="font-normal text-base text-gray-900 ">
                      {product.dimensions.height ? ` height: ${product.dimensions.height} mm` : "" }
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
                
                <div className="flex items-center gap-3 sm:gap-6 my-4 sm:my-6">
                  <button className="w-15 transition-all duration-500 p-4 rounded-full bg-indigo-50 hover:bg-indigo-100 hover:shadow-sm hover:shadow-indigo-300">
                    <FiHeart size={26} className="text-indigo-500" />
                  </button>
                  {/* Quantity column - Need to add quantity controls */}
                  <div className="w-48 flex sm:items-center sm:justify-start">
                    <button onClick={() => handleDecrement(product.id)} 
                      className="w-8 xsl:w-10 xs:w-12 sm:w-15 h-14.75 rounded-l-full border border-gray-600 flex items-center justify-center hover:bg-gray-400"
                      disabled={productQuantity <= 0}
                    >
                      <FaMinus size={22} className="text-gray-900" />
                    </button>
                    <div className="w-8 xsl:w-10 xs:w-14 sm:w-15 lgx:!w-24 h-14.75 border-y border-gray-600 flex items-center justify-center">
                      <h2 className="font-semibold text-lg text-gray-900">
                        {productQuantity || 0}
                      </h2>
                    </div>
                    <button onClick={() => handleIncrement(product)}
                      className="w-8 xsl:w-10 xs:w-12 sm:w-15 h-14.75 rounded-r-full border border-gray-600 flex items-center justify-center hover:bg-gray-400"
                    >
                      <FaPlus size={22} className="text-gray-900" />
                    </button>
                  </div>
                    
                  <div className="w-52 xs:w-48 h-15 rounded-full flex items-center justify-center gap-2">
                    {productInCart ? (
                      <button
                        onClick={handleViewCart}
                        className="w-full h-full rounded-full font-medium text-white text-center bg-green-600 hover:bg-green-700 transition-colors duration-500 cursor-pointer"
                      >
                        <FiShoppingCart size={20} className="inline mr-2" />
                        View Cart
                      </button>
                     ) : (
                      <button 
                        onClick={() => handleAddToCart(product)}
                        className="w-full h-full rounded-full font-medium text-white text-center bg-secondary hover:bg-blue-700 transition-colors duration-500 cursor-pointer"
                      >
                        <FiShoppingCart size={20} className="inline mr-2" />
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
                
                {/* <div className="flex items-center gap-3">
                  <button className="group transition-all duration-500 p-4 rounded-full bg-indigo-600 hover:bg-indigo-100 hover:shadow-sm hover:shadow-indigo-300">
                    <FiHeart size={26} className="text-indigo-500" />
                  </button>
                  <Link href={productQuantity > 0 ? "/checkout" : "#"}
                    className={`text-center w-full px-5 py-4 rounded-[100px] bg-indigo-600 flex items-center justify-center font-semibold text-lg text-white shadow-sm transition-all duration-500 hover:bg-indigo-700 hover:shadow-indigo-400 
                        ${productQuantity === 0 ? 'opacity-50 cursor-not-allowed' : ''}
                      `}
                  >
                    {productQuantity > 0 ? 'Buy Now' : 'Add to cart first'}
                  </Link>
                </div> */}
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

export default productDetails;