import React, { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import { FiSearch } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { useGetProductsQuery } from "@/features/products/apiProducts";

const MenuSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const searchRef = useRef(null);
  const router = useRouter();
  
  // Fetch products
  const { data: productsData, isLoading, error } = useGetProductsQuery();
  const products = productsData?.products || [];

  // Filter products based on search term
  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim() || !products.length) return [];
    
    const term = searchTerm.toLowerCase();
    return products.filter(product => 
      product.title?.toLowerCase().includes(term) ||
      product.brand?.toLowerCase().includes(term) ||
      product.category?.toLowerCase().includes(term)
    ).slice(0, 8); // Limit to 8 results for dropdown
  }, [searchTerm, products]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setShowResults(value.length > 0);
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setIsSearching(true);
      // Navigate to search results page
      router.push(`/search?q=${encodeURIComponent(searchTerm)}`);
      setSearchTerm('');
      setShowResults(false);
    }
  }

  const handleProductClick = (product) => {
    router.push(`/product/${product.id}`);
    setSearchTerm('');
    setShowResults(false);
  }

  const handleClearSearch = () => {
    setSearchTerm('');
    setShowResults(false);
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setShowResults(false);
    }
    if (e.key === 'Enter' && searchTerm.trim()) {
      handleSearchSubmit(e);
    }
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Reset searching state after navigation
  useEffect(() => {
    setIsSearching(false);
  }, [router.pathname]);

  return (
    <div ref={searchRef} className="relative my-2 lg:my-0 mr-0 lg:mr-12 lgx:mr-20 duration-700 ease-in-out">
      <form onSubmit={handleSearchSubmit}>
        <div className="relative">
          <input
            type="text" 
            value={searchTerm}
            onChange={handleSearchChange}
            onKeyDown={handleKeyDown}
            onFocus={() => searchTerm.length > 0 && setShowResults(true)}
            placeholder="Search for Products, Brands..."
            className="w-44 xsl:w-46 xs:w-54 sm:w-60 md:w-128 lg:w-190 xl:w-230 h-10 pl-4 md:pl-5 pr-10 md:pr-16 rounded-4xl bg-gray-200 outline-0 placeholder:font-normal placeholder:text-sm placeholder:text-hoverCuz focus:text-sm focus:text-black focus:bg-white focus:border focus:border-blue-400 transition-all"
            disabled={isSearching}
          />
          
          {searchTerm && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="absolute right-10 md:right-14 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              ×
            </button>
          )}
          
          <button 
            type="submit" 
            className="cursor-pointer absolute top-1/2 -translate-y-1/2 right-4 md:right-6"
            disabled={isSearching}
          >
            {isSearching ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black"></div>
            ) : (
              <FiSearch className="text-xl text-black" />
            )}
          </button>
        </div>
      </form>

      {/* Search Results Dropdown */}
      {showResults && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-96 overflow-y-auto animate-fadeIn">
          <div className="p-3 border-b border-gray-100 bg-gray-50">
            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700">
                Search Results {filteredProducts.length > 0 && `(${filteredProducts.length})`}
              </h3>
              <button
                onClick={() => router.push(`/search?q=${encodeURIComponent(searchTerm)}`)}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                View All
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="p-6 text-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-2 text-sm text-gray-500">Loading products...</p>
            </div>
          ) : error ? (
            <div className="p-4 text-center text-red-500 text-sm">
              Failed to load products
            </div>
          ) : filteredProducts.length > 0 ? (
            <ul>
              {filteredProducts.map(product => (
                <li 
                  key={product.id}
                  className="p-3 border-b border-gray-100 hover:bg-blue-50 cursor-pointer transition-colors duration-200"
                  onClick={() => handleProductClick(product)}
                >
                  <div className="flex items-center space-x-3">
                    {product.images?.[0] && (
                      <div className="relative w-12 h-12 flex-shrink-0">
                        <Image
                          src={product.images[0]}
                          alt={product.title}
                          fill
                          className="object-cover rounded-md"
                          sizes="48px"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-800 truncate text-sm">
                        {product.title}
                      </h4>
                      <div className="flex items-center mt-1">
                        <p className="text-sm font-semibold text-green-600 mr-3">
                          ${typeof product.price === "number" ? product.price.toFixed(2) : product.price}
                        </p>
                        {product.originalPrice && (
                          <p className="text-xs text-gray-500 line-through">
                            ${product.originalPrice.toFixed(2)}
                          </p>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 truncate mt-1">
                        {product.brand || product.category}
                      </p>
                    </div>
                    <div className={`text-xs font-medium px-2 py-1 rounded ${product.availabilityStatus === "In Stock" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                      {product.availabilityStatus}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : searchTerm.trim() ? (
            <div className="p-6 text-center">
              <FiSearch className="text-gray-400 text-2xl mx-auto mb-2" />
              <p className="text-gray-500 mb-1">No products found for</p>
              <p className="font-medium text-gray-700">"{searchTerm}"</p>
              <p className="text-sm text-gray-400 mt-2">Try different keywords</p>
            </div>
          ) : null}

          {filteredProducts.length > 0 && (
            <div className="p-3 border-t border-gray-100 bg-gray-50">
              <button
                onClick={handleSearchSubmit}
                className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Search for "{searchTerm}"
              </button>
            </div>
          )}
        </div>
      )}

      {/* Add CSS animation */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
};

export default MenuSearch;