"use client";
import React, { useEffect, useMemo, useState } from 'react';

const SortProducts = ({ products = [], onSortChange }) => {
  const [sortCriteria, setSortCriteria] = useState('');

  const handleSortChange = (e) => {
    setSortCriteria(e.target.value)
  }

  const sortedProducts = useMemo(() => {
    if (!products.length || !sortCriteria) return products;

    const [field, order] = sortCriteria.split('-');
    
    return [...products].sort((a, b) => {
      let valueA, valueB;
      
      if (field === 'title') {
        valueA = a.title.toLowerCase();
        valueB = b.title.toLowerCase();
      } else if (field === 'price') {
        valueA = a.price;
        valueB = b.price;
      } else {
        return 0;
      }

      if (order === 'asc') {
        return valueA > valueB ? 1 : -1;
      } else {
        return valueA < valueB ? 1 : -1;
      }
    });
  }, [products, sortCriteria]);

  useEffect(() => {
    if (onSortChange) {
      onSortChange(sortedProducts);
    }
  }, [sortedProducts, onSortChange]);

  return (
    <>
      <select value={sortCriteria}
        onChange={handleSortChange}
        className='border border-borderCuz rounded-sm outline-0'
      >
        <option value="">Sort By</option>
        <option value="title-asc">Title: A to Z</option>
        <option value="title-desc">Title: Z to A</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </>
  )
}

export default SortProducts;