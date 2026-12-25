import React from "react";

// Sample product data
const fuelPumpData = [
  {
    id: 1,
    title: "Throttle Body 1",
    image: "/fuel management/throttle/TB-1.png",
    link: "/fuel-pumps-1",
  },
  {
    id: 2,
    title: "Throttle Body 2",
    image: "/fuel management/throttle/TB2.png",
    link: "/fuel-pumps-1",
  },
  {
    id: 3,
    title: "Throttle Body 3",
    image: "/fuel management/throttle/TB3.png",
    link: "/fuel-pumps-1",
  },
];

const ProductCard = ({ item }) => (
  <div className="w-full md:w-1/2 lg:w-1/3 px-6 mb-8">
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 flex flex-col h-full hover:shadow-lg transition">
      
      {/* Image */}
      <div className="mb-6 w-full h-64 rounded-lg overflow-hidden flex items-center justify-center  ">
        <img loading="lazy" decoding="async"
          src={item.image}
          // alt={item.title}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Title */}
      <h3 className="text-sm md:text-xl font-bold text-gray-900 text-center">
        {/* {item.title} */}
      </h3>
    </div>
  </div>
);

const Throttle = () => {
  return (
    <section className="py-12 md:py-16 px-4 md:px-8 lg:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Throttle Body
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
        </div>

        {/* Product Grid */}
        <div className="flex flex-wrap justify-center -mx-6">
          {fuelPumpData.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>

        <p className="text-center mt-6">
          Contact our sales department to select the most suitable components
          for your production line or requirements. <br />
          All components meet industry standards and have manufacturer-approved
          specifications.
        </p>

      </div>
    </section>
  );
};

export default Throttle;
