import React from "react";

const ProductWithButton = ({ item }) => (
  <div className="bg-white rounded-lg border border-gray-200 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 p-4 flex flex-col">
    {/* Image */}
    <div className="mb-4">
      <div className="w-full h-72  rounded-xl flex items-center justify-center overflow-hidden border border-gray-100">
        <img loading="lazy" decoding="async"
          src={item.image}
          alt={item.title}
          className="w-full h-full object-contain transition-transform duration-300 hover:scale-110"
        />
      </div>
    </div>

    {/* Content */}
    <div className="flex-1 flex flex-col">
      <h3 className="text-xl font-bold text-gray-900 mb-1 text-center">
        {item.title}
      </h3>
      <div className="w-16 h-0.5 bg-blue-600 mx-auto mb-2"></div>

      {/* Button */}
      <div className="mt-auto">
        <a
          href={item.link}
          className="w-full inline-flex items-center justify-center px-4 py-2 md:px-6 md:py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          View Product Details
          <svg
            className="ml-2 w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </a>
      </div>
    </div>
  </div>
);

export default ProductWithButton;
