import React, { useState } from "react";
import FirstPage from "./FirstPage";

const twoWheelerData = [
  {
    brand: "Bajaj Autorickshaws & TVS Autorickshaws",
    products: [
      {
        title: "Bajaj Autorickshaws (LPG)",
        image: "/Carburetor/three wheeler tvs p206/1.png",
        link: "/three-wheeler/bajajautorickshaws(LPG)",
      },
      {
        title: "Bajaj Autorickshaws (Petrol/CNG)",
        image: "/Carburetor/three wheeler tvs p206/bajaj autorickshaw cng/1.png",
        link: "/three-wheeler/bajajautorickshaws(Petrol/CNG)",
      },
    ],
  },
];

const ProductCard = ({ item }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="w-full sm:w-1/2 lg:w-1/3 px-4 mb-6">
      <div className="rounded-lg border border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-lg transition-all duration-300 p-4 h-full flex flex-col hover:scale-105 text-center bg-white">
        {/* Image */}
        <div className="mb-3">
          <div className="w-full h-56 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden border border-gray-100">
            <img
              src={encodeURI(item.image)}
              alt={item.title}
              loading="lazy"
              decoding="async"
              onLoad={() => setIsLoaded(true)}
              className={`w-full h-full object-contain transition-all duration-300 ${
                isLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            {item.title}
          </h3>

          <div className="w-10 h-0.5 bg-blue-600 mx-auto mb-4"></div>

          {/* Details List (optional) */}
          {item.details && (
            <ul className="text-gray-600 mb-4">
              {item.details.map((detail, idx) => (
                <li key={idx}>{detail}</li>
              ))}
            </ul>
          )}

          {/* View Details Button */}
          <a
            href={item.link}
            className="mt-auto inline-block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            View Details
          </a>
        </div>
      </div>
    </div>
  );
};

const ThreeWheeler = () => {
  return (
    <>
      <section className="py-12 px-4 bg-gray-50">
        <div className="w-full mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Three-Wheeler Carburetors
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mt-2"></div>
          </div>

          {twoWheelerData.map((group, idx) => (
            <div key={idx} className="mb-12 text-center">
              {/* Brand Heading */}
              <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b-2 border-blue-600 inline-block">
                {group.brand}
              </h3>

              {/* Products Grid */}
              <div
                className={`flex flex-wrap -mx-4 ${
                  group.products.length === 2
                    ? "justify-center"
                    : "justify-center lg:justify-start"
                }`}
              >
                {group.products.map((item, i) => (
                  <ProductCard key={i} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <FirstPage />
    </>
  );
};

export default ThreeWheeler;