import React from "react";

// Sample product data
const fuelPumpData = [
  {
    id: 1,
    title: "Mechanical Fuel Pump",
    image: "/Fuel Pumps/Mechanical Fuel Pump.png",
    link: "/fuel-pumps-1",
  },
  {
    id: 2,
    title: "Universal Electronic Pump",
    image: "/Fuel Pumps/Electronic Fuel Pump.png",
    link: "/electronic-pump",
  },
];

const ProductCard = ({ item }) => (
  <div className="w-full md:w-1/2 lg:w-1/3 px-6 mb-8">
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 flex flex-col h-full">
      {/* Image */}
      <div className="mb-6 w-full h-64  rounded-lg overflow-hidden flex items-center justify-center border border-gray-100">
        <img loading="lazy" decoding="async"
          src={item.image}
          alt={item.title}
          className="w-full h-full object-contain transition-transform duration-300"
        />
      </div>

      {/* Title */}
      <h3 className="text-sm md:text-xl font-bold text-gray-900 mb-2 text-center">
        {item.title}
      </h3>

      {/* Bottom Line under Title */}
      <div className="w-12 h-1 bg-green-600 mx-auto mb-6"></div>

      {/* CTA Button */}
      <div className="mt-auto">
        <a
          href={item.link}
          className="w-full inline-flex items-center justify-center px-4 py-2 md:px-6 md:py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg transition-colors duration-200"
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

const FuelPumps = () => {
  return (
    <section className="py-12 md:py-16 px-4 md:px-8 lg:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Fuel Pumps
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl">
            MML-PACCO India's fuel pumps are designed for high flow and long
            life across <br /> diverse applications. Mechanical & Electronic
            Pumps
          </p>
        </div>

        {/* Product Grid - Centeblue */}
        <div className="flex flex-wrap justify-center -mx-6">
          {fuelPumpData.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>

        <p className="text-center mt-6">
          Contact our sales department to select the most suitable components
          for your production line or requirements. <br /> All components meet
          industry standards and have manufacturer-approved specifications.
        </p>
      </div>
    </section>
  );
};

export default FuelPumps;
