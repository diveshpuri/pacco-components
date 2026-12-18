import React, { useState } from "react";
import { Link } from "react-router-dom";

const fuelData = [
  {
    id: "efi-components",
    title: "Sediment Bowls",
    link: "/products/sedimentbowls",
    image: "/Sediment Bowls/FFK-01.jpg",
    details: [
      "Throttle body assemblies (e.g., P-200 series)",
      "Fuel rails & pipe delivery systems (P-201ML)",
    ],
  },
  {
    id: "throttle-body",
    title: "Throttle Body",
    link: "/products/fuel-management/throttlebody",
    image: "/fuel management/throttle/TB2.png",
    details: [
      "OEM regulators (Mitsubishi Lancer)",
      "Positive crankcase ventilation valves",
    ],
  },
  {
    id: "fuel-pumps",
    title: "Fuel Pump",
    link: "/products/fuel-pumps",
    image: "/Fuel Pumps/Mechanical Fuel Pump.png",
    details: [
      "OEM regulators (Mitsubishi Lancer)",
      "Positive crankcase ventilation valves",
    ],
  },
  {
    id: "body-regulator",
    title: "Body Regulator & Child Parts(NGVI)",
    link: "/products/body-regulator-assembly",
    image: "/fuel management/body/1.png",
    details: [
      "OEM regulators (Mitsubishi Lancer)",
      "Positive crankcase ventilation valves",
    ],
  },
];

const ProductCard = ({ item }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="w-full sm:w-2/3 md:w-1/2 lg:w-1/3 px-6 mb-8">
      <div className="bg-white rounded-lg border border-gray-200 hover:border-blue-300 shadow-sm hover:shadow-lg transition-all duration-300 p-8 h-full flex flex-col">
        {/* Image Container */}
        <div className="mb-8">
          <div className="w-full h-72 rounded-lg flex items-center justify-center overflow-hidden border border-gray-100">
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
          <h3 className="text-md md:text-xl font-bold text-gray-900 mb-3 text-center">
            {item.title}
          </h3>
          <div className="w-12 h-0.5 bg-blue-600 mx-auto mb-5"></div>

          {/* CTA Button */}
          <div className="mt-auto">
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
          </div>
        </div>
      </div>
    </div>
  );
};

const FuelManagement = () => {
  return (
    <section className="py-14 px-4 md:px-8 lg:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Fuel Management Systems
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-sm md:text-lg max-w-3xl mx-auto leading-relaxed">
            Our fuel management modules combine precision sensors, throttle
            bodies, and pressure regulators to maximize engine efficiency and
            emissions performance.
          </p>
        </div>

        {/* Product Grid */}
        <div className="flex flex-wrap justify-center -mx-6">
          {fuelData.map((item, index) => (
            <ProductCard key={item.id || index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FuelManagement;