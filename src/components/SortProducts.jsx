"use client";
import React, { useCallback, useState } from 'react';

const SortProducts = ({ products = [], onSortChange }) => {
  const [sortCriteria, setSortCriteria] = useState('');

  const handleSortChange = useCallback((e) => {
    const newSortCriteria = e.target.value;
    setSortCriteria(newSortCriteria);
    
    if (!newSortCriteria || !products.length || !onSortChange) {
      onSortChange?.(products);
      return;
    }

    const [field, order] = newSortCriteria.split('-');
    
    const sorted = [...products].sort((a, b) => {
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

    onSortChange(sorted);
  }, [products, onSortChange]);

  return (
    <>
      <select value={sortCriteria}
        onChange={handleSortChange}
        className='border border-borderCuz rounded-sm outline-0'
      >
        <option value="">Sort by :</option>
        <option value="title-asc" className='text-black'>Title: A to Z</option>
        <option value="title-desc" className='text-black'>Title: Z to A</option>
        <option value="price-asc" className='text-black'>Price: Low to High</option>
        <option value="price-desc" className='text-black'>Price: High to Low</option>
      </select>
    </>
  )
}

export default SortProducts;