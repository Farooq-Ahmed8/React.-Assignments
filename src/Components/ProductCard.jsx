import React from "react";

function ProductCard({ title, price, image, inStock }) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden w-64">
      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-bold mb-2">{title}</h2>
        <p className="text-gray-700 mb-2">${price.toFixed(2)}</p>
        <p
          className={`mb-4 font-semibold ${
            inStock ? "text-green-600" : "text-red-600"
          }`}
        >
          {inStock ? "In Stock" : "Out of Stock"}
        </p>
        <button
          disabled={!inStock}
          className={`w-full py-2 rounded font-bold text-white transition ${
            inStock
              ? "bg-blue-500 hover:bg-blue-600"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Buy
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
