import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getProducts } from "@/server/action";

import Container from "../layer/Container";
import Flex from "../layer/Flex";

const ProductCard = async () => {
  const data = await getProducts();

  return (
    /* w-59.5 */
    <Container className="my-12">
      <Flex className="flex-wrap items-center justify-center gap-6">
        {data.products.slice(0, 8).map((product) => (
          <div
            key={product.id}
            className="w-75 p-6.5 rounded-2xl border border-borderCuz relative bg-white hover:shadow-lg transition-shadow duration-300"
          >
            <div className="mb-2">
              <Link href="/">
                <span
                  className={`text-xs font-medium px-2 py-1 rounded ${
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
                  width={220}
                  height={200}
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
              <h3 className="font-semibold text-xl leading-8 text-gray-800 truncate">
                {product.title}
              </h3>
              {/* <h4 className="font-normal text-sm leading-6 text-black line-clamp-1">
                  {product.description.slice(1,60) + "..."}
                </h4> */}
            </Link>

            {/* Prices */}
            <Flex className="mt-3 mb-12 items-center justify-center">
              <h4 className="mr-4 font-medium text-lg text-green-500 line-through">
                {product.originalPrice
                  ? product.originalPrice
                  : typeof product.price === "number"
                  ? `$${(product.price * 1.2).toFixed(2)}`
                  : product.price}
              </h4>
              <h3 className="font-semibold text-xl text-green-700">
                $
                {typeof product.price === "number"
                  ? product.price.toFixed(2)
                  : product.price}
              </h3>
            </Flex>
            <div className="absolute left-0 bottom-0 w-full">
              <button
                href="/cart"
                className="w-full py-3.5 border-l border-b border-r border-secondary rounded-b-2xl font-medium text-white text-center bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </Flex>
    </Container>
  );
};

export default ProductCard;
