import React from "react";

const ProductWithoutButton = ({ item }) => (
  <div className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md transition-all duration-300 p-4 flex flex-col">
    {/* Image */}
    <div className="mb-4">
      <div className="w-full h-72   rounded-xl flex items-center justify-center overflow-hidden border border-gray-100">
        <img loading="lazy" decoding="async"
          src={item.image}
          alt={item.title}
          className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
        />
      </div>
    </div>

    {/* Content */}
    <div className="flex-1 flex flex-col">
      <h3 className="text-xl font-bold text-gray-900 mb-1 text-center">
        {item.title}
      </h3>
      <div className="w-16 h-0.5 bg-gray-400 mx-auto mb-2"></div>
    </div>
  </div>
);

export default ProductWithoutButton;
