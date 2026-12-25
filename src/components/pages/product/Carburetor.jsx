import React, { useState } from "react";
import { usePageContent } from "../../../hooks/usePageContent";

const productData = [
  {
    title: "Four-Wheeler Carburetors",
    image: "/Carburetor/Carb.png",
    details: [],
    link: "/carburetors/four-wheeler-carburetors",
  },
  {
    title: "Three-Wheeler Carburetors",
    image: "/Carburetor/three wheeler tvs p206/1.png",
    details: [],
    link: "/carburetors/three-wheeler-carburetors",
  },
  {
    title: "Two-Wheeler Carburetors",
    image: "/Carburetor/Two Wheeler Carburetors/150 cc 3.png",
    details: [],
    link: "/carburetors/two-wheeler-carburetors",
  },
  {
    title: "Agricultural Carburetors",
    image: "/Carburetor/agriculture.png",
    details: [],
    link: "/carburetors/car-stationary-engine-carburetors",
  },
];

const ProductCard = ({ item }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="bg-white rounded-lg border border-gray-200 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 p-4 flex flex-col w-full max-w-sm">
      {/* Image */}
      <div className="mb-4">
        <div className="w-full h-72 rounded-xl flex items-center justify-center overflow-hidden border border-gray-100">
          <img
            src={encodeURI(item.image)}
            alt={item.title}
            loading="lazy"
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-full object-contain transition-all duration-300 hover:scale-110 ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">
          {item.title}
        </h3>

        <div className="w-16 h-0.5 bg-blue-600 mb-4 mx-auto"></div>

        <div className="mt-auto">
          <a
            href={item.link}
            className="w-full inline-flex items-center justify-center px-4 py-2 md:px-6 md:py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg transition-colors duration-200"
          >
            View Products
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
};

const Carburetor = () => {
  const cms = usePageContent("carburetors", {
    heading: "Carburetors",
    intro:
      "Our carburetors integrate cutting-edge best-in-class, air-fuel mixing for four-wheelers, two-wheelers, three-wheelers, tractors, generators, and stationary engines.",
    items: productData,
  });
  const firstThree = (cms.items && cms.items.length ? cms.items : productData).slice(0, 4);

  return (
    <section className="py-10 md:py-16 px-4 md:px-8 lg:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            {cms.heading}
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-sm md:text-lg max-w-3xl mx-auto leading-relaxed">
            {cms.intro}
          </p>
        </div>

        {/* First 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 place-items-center">
          {firstThree.map((item, idx) => (
            <ProductCard key={idx} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Carburetor;