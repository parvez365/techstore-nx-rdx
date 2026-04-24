"use client";
import React, { useEffect, useMemo, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import Flex from "@/components/layer/Flex";
import { FiShoppingCart } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";

import SortProducts from "@/components/SortProducts";

import { useGetProductsQuery } from "../ApiConnect";
import { addToCart, loadCartFromStorage } from "./productsCartSlice";
import { openMiniCart } from "../miniCart/miniCartSlice";
import { clearSearch } from "../search/searchSlice";

const ProductCard = ({ startLimit, endLimit, showCount, MarginY, widthCuz, flexGap, paddingCuz, imageWidth, imageHeight, paddingY, textCuz, leadingCuz, sortHidden, pagingHidden }) => {
  const dispatch = useDispatch();
  const [cartStatus, setCartStatus] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [sortedProducts, setSortedProducts] = useState([]);

  const { data={}, error, isLoading } = useGetProductsQuery();
  const products = Array.isArray(data?.products) ? data.products : [];

  const cartItems = useSelector((state) => state.productsCart?.cartItems || []);
  const searchQuery = useSelector((state) => state.search?.query || "");

  // Memoized cart status update
  const updateCartStatus = useCallback(() => {
    try {
      const status = {};
      cartItems.forEach(item => {
        status[item.id] = true;
      });
      setCartStatus(status);
    } catch (error) {
      console.log("Error updating cart status:", error);
    }
  }, [cartItems]);

  useEffect(() => {
    dispatch(loadCartFromStorage());
  }, [dispatch]);

  useEffect(() => {
    updateCartStatus();
  }, [updateCartStatus]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  }

  const handleViewCart = () => {
    dispatch(openMiniCart());
  }

  const isInCart = (productId) => {
    return cartStatus[productId] || false;
  }

  // search functionality
  const searchProducts = useCallback((products, query) => {
    if (!query.trim() || !products.length) return products;
    
    const searchTerm = query.substring(0, 3).toLowerCase().trim();
    
    return products.filter(product => {
      const title = product.title?.substring(0, 3).toLowerCase().includes(searchTerm) || false;
      
      return title;
    });
  }, []);

  // products to display with sorted products and search filtering
  const displayProducts = useMemo(() => {
    const productsArray = Array.isArray(products) ? products : [];
    
    let result = productsArray;
    
    // sorted products
    const sortedArray = Array.isArray(sortedProducts) && sortedProducts.length > 0 
        ? sortedProducts : productsArray;
    
    result = sortedArray;
    
    // search filter
    if (searchQuery.trim()) {
      result = searchProducts(result, searchQuery);
    }
    
    return result;
  }, [sortedProducts, products, searchQuery, searchProducts]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, sortedProducts]);

  // Pagination functionality
  const productsPerPage = endLimit - startLimit || 8;

  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;

  const paginatedProducts = Array.isArray(displayProducts) 
    ? displayProducts.slice(startIndex, endIndex) : [];
  
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  }

  const totalProducts = Array.isArray(displayProducts) ? displayProducts.length : 0;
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
      <div className={`${sortHidden || "flex"} justify-end mb-4`}>
        <SortProducts products={products} onSortChange={setSortedProducts} />
      </div>

      {/* Show search results count */}
      {searchQuery && (
        <div className="inline-block mb-4 px-2 text-center bg-blue-200">
          <p className="text-gray-600">
            Found {totalProducts} product{totalProducts !== 1 ? 's' : ''} for "{searchQuery}"
          </p>
        </div>
      )}
      
      {isLoading ? (
        <Flex className="justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <span className="ml-3">Loading products...</span>
        </Flex>
      ) : error ? (
        <div className="text-center p-8">
          <h3 className="text-red-600 text-lg font-semibold mb-2">
            Failed to load products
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
          {totalProducts === 0 && searchQuery ? (
            <div className="text-center p-12">
              <h3 className="text-xl font-semibold text-gray-700 mb-3">
                No products found
              </h3>
              <p className="text-gray-500 mb-6">
                We couldn't find any products matching "{searchQuery}"
              </p>
              <button
                onClick={() => dispatch(clearSearch())}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <>
              <Flex className={`flex-wrap items-center justify-center ${flexGap || 'gap-6'}`}>
                {paginatedProducts.map((product, index) => {
                  const productInCart = isInCart(product.id);

                  return (
                    <div 
                      key={product.id}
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
                          {` ${product.availabilityStatus} ${product.stock || ''} `}
                        </span>
                      </div>

                      {/* Product Image */}
                      <div className={`${paddingY || 'py-6'} flex justify-center`}>
                        <Link href={`/product/${product.id}`}>
                          <Image
                            src={product.images?.[0] || '/default-product.png'}
                            alt={product.title || 'Product title'}
                            loading="lazy"
                            width={imageWidth || 220}
                            height={imageHeight || 200}
                            className="w-auto h-auto object-cover rounded-lg hover:scale-110 transition-all duration-700"
                          />
                        </Link>
                      </div>

                      {/* Rating */}
                      <Flex className="mb-2.5 justify-center">
                        <div className="inline items-center bg-yellow-100 px-3 py-1 rounded-full">
                          <span className="text-yellow-500 text-sm font-medium">
                            {product.rating || 0} ★
                          </span>
                        </div>
                      </Flex>

                      {/* Product Title */}
                      <Link href={`/product/${product.id}`} className="text-center">
                        <h3 className={`font-semibold ${textCuz || 'text-xl'} ${leadingCuz || 'leading-8'} text-gray-800 truncate`}>
                          {product.title || 'Untitled Product'}
                        </h3>
                      </Link>

                      {/* Prices */}
                      <Flex className="mt-3 mb-12 items-center justify-center">
                        {product.originalPrice && (
                          <h4 className="mr-4 font-medium text-lg text-green-600 line-through">
                            ${product.originalPrice.toFixed(2)}
                          </h4>
                        )}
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

              {/* SIMPLE PAGINATION */}
              {totalPages > 1 && (
                <div className={`${pagingHidden || "flex"} items-center justify-center mt-12 gap-2`}>
                  {/* Previous Button */}
                  {currentPage > 1 && (
                    <button 
                      onClick={() => handlePageChange(currentPage - 1)}
                      className="px-4 py-2 rounded-lg text-black bg-gray-200 hover:bg-gray-300"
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
          )}
        </>
      )}
    </div>
  );
};

export default ProductCard;