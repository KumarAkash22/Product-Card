"use client"
import { useState, useEffect } from 'react';
import ProductCard from './components/ProductCard';

export default function Page() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
      
  }, []);
console.log(products)
  return (
    <div className="min-h-screen py-10 px-5 bg-gray-100 dark:bg-gray-900 transition-colors duration-500">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Product Store</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
