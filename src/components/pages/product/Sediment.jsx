import React from "react";

const productData = [
  {
    title: "FFK-01",
    image: "/Sediment Bowls/FFK-01.jpg",
    details: [],
    link: "#",
  },
  {
    title: "FFK-02",
    image: "/Sediment Bowls/FFK-02.jpg",
    details: [],
    link: "#",
  },
  {
    title: "FFK-03",
    image: "/Sediment Bowls/FFK-03.jpg",
    details: [],
    link: "#",
  },
  {
    title: "FFK-04",
    image: "/Sediment Bowls/FFK-04.jpg",
    details: [],
    link: "#",
  },
  {
    title: "FFK-05",
    image: "/Sediment Bowls/FFK-05.jpg",
    details: [],
    link: "#",
  },
  {
    title: "FFK-06",
    image: "/Sediment Bowls/FFK-06.jpg",
    details: [],
    link: "#",
  },
  {
    title: "FFK-07",
    image: "/Sediment Bowls/FFK-07.jpg",
    details: [],
    link: "#",
  },
  {
    title: "FFK-08",
    image: "/Sediment Bowls/2.jpg",
    details: [],
    link: "#",
  },
];

const ProductCard = ({ item }) => (
  <div className="bg-white rounded-lg border border-gray-200 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 p-4 flex flex-col">
    {/* Image Container */}
    <div className="mb-4">
      <div className="w-full h-72  rounded-xl flex items-center justify-center overflow-hidden border border-gray-100">
        <img loading="lazy" decoding="async"
          src={item.image}
          alt={item.title}
          className="w-full h-full object-contain transition-transform duration-300 "
        />
      </div>
    </div>

    {/* Content */}
    <div className="flex-1 flex flex-col">
      <h3 className="text-xl font-bold text-gray-900 mb-1 text-center">
        {item.title}
      </h3>

      <div className="w-16 h-0.5 bg-blue-600 mx-auto mb-2"></div>

      {/* Specifications */}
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
    </div>
  </div>
);

const Sediment = () => {
  return (
    <section className="py-10  md:py-16 px-4 md:px-8 lg:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Sediment bowls
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-gray-600 text-sm md:text-lg max-w-3xl mx-auto leading-relaxed">
            Filtration you can trust, performance you can measure.
          </p>
        </div>

        {/* Product Grid (All in one line) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productData.map((item, idx) => (
            <ProductCard key={idx} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Sediment;
