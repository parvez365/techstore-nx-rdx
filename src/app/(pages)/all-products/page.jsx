import React from 'react';
import Container from '@/components/layer/Container';
import ProductCard from '@/features/products/ProductCard';

const allProducts = () => {
  return (
    <Container>
      <div className="my-12">
        <ProductCard startLimit={0} endLimit={12} />
      </div>
    </Container>
  )
}

export default allProducts;