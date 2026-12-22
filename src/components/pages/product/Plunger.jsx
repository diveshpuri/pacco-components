import React from "react";

const productData = [
  {
    title: "Agricultural Carburetors",
    image: "/Carburetor/p1.png",
    details: [],
    link: "/carburetors/car-stationary-engine-carburetors",
  },
  {
    title: "Stationary-Engine and Genset Carburetors",
    image: "/Carburetor/p2.png",
    details: [],
    link: "/",
  },
  {
    title: "Plunger Diaphragm ",
    image: "/Carburetor/p3.png",
    details: [],
    link: "/plunger-diaphragm",
  },
];

const ProductCard = ({ item }) => (
  <div className="bg-white rounded-lg border border-gray-200 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 p-4 flex flex-col">
    {/* Image Container */}
    <div className="mb-4">
      <div className="w-full h-72   rounded-xl flex items-center justify-center overflow-hidden border border-gray-100">
        <img loading="lazy" decoding="async"
          src={item.image}
          alt={item.title}
          className="w-full h-full object-contain transition-transform duration-300 hover:scale-110"
        />
      </div>
    </div>

    {/* Content */}
    <div className="flex-1 flex flex-col justify-start">
      {/* Title */}
      {/* <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">
        {item.title}
      </h3> */}

      {/* Centeblue blue underline */}
      {/* <div className="w-16 h-0.5 bg-blue-600 mb-4 mx-auto"></div> */}

      {/* Specifications */}
      {item.details.length > 0 && (
        <div className="mb-6">
          <ul className="space-y-2">
            {item.details.map((point, i) => (
              <li key={i} className="text-gray-600 text-sm flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* CTA Button */}
      {/* <div className="mt-auto">
        <a
          href={item.link}
          className="w-full inline-flex items-center justify-center px-4 py-2 md:px-6 md:py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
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
      </div> */}
    </div>
  </div>
);

const Plunger = () => {
  const firstThree = productData.slice(0, 3);
  const lastThree = productData.slice(3); // Last 3 cards

  return (
    <section className="py-10 md:py-16 px-4 md:px-8 lg:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Plunger Diaphgram
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
        </div>

        {/* First 3 cards (grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {firstThree.map((item, idx) => (
            <ProductCard key={idx} item={item} />
          ))}
        </div>

        {/* Last 3 cards (grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {lastThree.map((item, idx) => (
            <ProductCard key={idx} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plunger;
