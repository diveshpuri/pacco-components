import React from "react";

const products = [
  {
    id: 1,
    title: "World PAC",
    image: "/images/worldpac.jpg", // replace with your image path
    link: "#",
  },
  {
    id: 2,
    title: "Marvel APA",
    image: "/images/marvelapa.jpg", // replace with your image path
    link: "#",
  },
  {
    id: 3,
    title: "MM3711",
    image: "/images/mm3711.jpg", // replace with your image path
    link: "#",
  },
];

const Extra = () => {
  return (
    <div className="min-h-screen py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col items-center p-6"
          >
            {/* Image */}
            <div className="w-full h-56 flex items-center justify-center overflow-hidden rounded-lg mb-4">
              <img loading="lazy" decoding="async"
                src={product.image}
                alt={product.title}
                className="object-contain h-full"
              />
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {product.title}
            </h3>
            <div className="w-12 h-1 bg-blue-600 mb-4"></div>

            {/* Button */}
            <a
              href={product.link}
              className="bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700 transition duration-300"
            >
              View Product Details →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Extra;
