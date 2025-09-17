import React from "react";
import ProductCard from "./ProductCard";
import { getProducts } from "@/server/action";

import Container from "../layer/Container";
import Flex from "../layer/Flex";

const Products = async () => {
  const data = await getProducts();

  return (
    <Container className="my-12">
      <Flex className="flex-wrap items-center justify-center gap-6">
        {data?.error ? (
          <div className="text-red-500 text-center">
            Sorry, we couldn't load the products. Please try again.
          </div>
        ) : data.products.length === 0 ? (
          <div className="text-gray-500 text-center">
            No products available right now.
          </div>
        ) : (
          data.products.slice(0,8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </Flex>
    </Container>
  );
};

export default Products;
