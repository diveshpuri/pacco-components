
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    title: "Carburetors",
    image: "/images/carb.webp",
    link: "/products/carburetors",
  },
  {
    title: "Carburetors Rebuilding Kit",
    image: "/images/rebuild.webp",
    link: "/products/carburetorsrebuildkit",
  },
  {
    title: "Fuel Management Systems",
    image: "/images/FMS.webp",
    link: "/products/fuel-management",
  },
];

// Single Card Component with Lazy Loading & Skeleton
const ProductCard = ({ category, onCardClick }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <a
      href={category.link}
      onClick={(e) => {
        e.preventDefault();
        onCardClick(category.link);
      }}
      className="group block text-center cursor-pointer transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="p-4 rounded-xl border-2 border-blue-800 shadow-md hover:shadow-xl bg-white transition-shadow duration-300">

        {/* Image Container with Skeleton Placeholder */}
        <div className="relative w-full h-52 flex items-center justify-center overflow-hidden rounded-lg">

          {!isLoaded && (
            <div className="absolute inset-0 bg-slate-200 animate-pulse rounded-lg" />
          )}

          <img
            src={category.image}
            alt={`${category.title} - Monto Motors Ltd`}
            loading="lazy"
            decoding="async"
            width="300"
            height="208"
            onLoad={() => setIsLoaded(true)}
            className={`mx-auto object-contain h-52 max-w-full transition-opacity duration-500 ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        <h3 className="mt-4 text-base md:text-lg font-bold text-blue-900 tracking-wide uppercase group-hover:text-blue-700 transition-colors">
          {category.title}
        </h3>
      </div>
    </a>
  );
};

const ThirdPage = () => {
  const navigate = useNavigate();

  // Direct navigation without login
  const handleClick = (path) => {
    navigate(path);
  };

  return (
    <section aria-labelledby="products-heading" className="py-4 md:py-12">
      <div className="max-w-7xl container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="py-3 md:text-start text-center mb-2">
          <h2
            id="products-heading"
            className="text-blue-900 text-2xl md:text-5xl font-bold tracking-wide uppercase"
          >
            OUR PRODUCTS
          </h2>
        </div>

        {/* SEO Description */}
        <p className="text-base md:text-lg text-gray-700 md:text-start leading-relaxed max-w-5xl">
          Explore <span className="font-extrabold text-gray-900">Monto Motors Ltd.</span>{" "}
          India's full range of precision-engineered carburetion and fuel
          delivery components, specifically designed to meet the requirements of
          automotive OEMs, and aftermarket specialists. Every product is
          manufactured to the highest standards of quality, ensuring
          performance, reliability, and durability in all operational
          conditions.
        </p>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pt-8">
          {categories.map((category, index) => (
            <ProductCard
              key={index}
              category={category}
              onCardClick={handleClick}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default ThirdPage;
