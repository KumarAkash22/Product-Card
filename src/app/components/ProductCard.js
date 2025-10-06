import Image from 'next/image';

export default function ProductCard({ product }) {
  return (
    <div className="relative bg-white rounded-lg shadow hover:shadow-lg transform hover:scale-105 transition-all duration-300 overflow-hidden">
      
      {/* Product Image */}
      <div className="relative w-full h-64 sm:h-72 md:h-80 lg:h-64">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover"
        />
        
        {/* Sale Badge */}
        {product.isSale && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
            Sale
          </span>
        )}
        
        {/* Out of Stock Badge */}
        {product.outOfStock && (
          <span className="absolute top-3 right-3 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
            Out of Stock
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col justify-between h-74 sm:h-88 md:h-82 lg:h-74">
        <h2 className="text-lg font-semibold text-gray-900">
          {product.title}
        </h2>
        <p className="text-gray-700 mt-1">${product.price.toFixed(2)}</p>
        <p className="text-yellow-400 mt-1">{'⭐'.repeat(product.rating)}</p>
        <p className="text-sm text-gray-7600 mb-4">{product.description}</p>
        <button
          disabled={product.outOfStock}
          className={`mt-4 w-full py-2 rounded-md font-medium text-white 
            ${product.outOfStock ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
        >
          {product.outOfStock ? 'Out of Stock' : 'View Mode'}
        </button>
      </div>
    </div>
  );
}
