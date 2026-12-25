import React from "react";

const twoWheelerData = [
  {
    brand: " Tractors Carburetors",
    products: [
      {
        title: "Gasoline tractors Model 1",
        image:
          "/Carburetor/tractor1.png",
        details: ["Classic 350", "Venturi Ø26 mm"],
        link: "/two-wheeler/enfield1",
      },
      {
        title: "Gasoline tractors Model 2",
        image:
          "/Carburetor/tractor2.png",
        details: ["Bullet Electra", "Venturi Ø28 mm"],
        link: "/two-wheeler/enfield2",
      },
     
    ],
  },
 
 
];

const ProductCard = ({ item }) => (
  <div className="w-full sm:w-1/2 lg:w-1/3 px-4 mb-6">
    <div className="rounded-lg border border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-lg transition-all duration-300 p-4 h-full flex flex-col hover:scale-105 text-center">
      {/* Image */}
      <div className="mb-3">
        <div className="w-full h-56 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden border border-gray-100">
          <img loading="lazy" decoding="async"
            src={item.image}
            alt={item.title}
            className="w-full h-full object-contain transition-transform duration-300"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        {/* <h3 className="text-lg font-bold text-gray-900 mb-2">
          {item.title}
        </h3>

        <div className="w-10 h-0.5 bg-blue-600 mx-auto mb-4"></div> */}

    

   
      </div>
    </div>
  </div>
);

const CarMain = () => {
  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="w-full mx-auto">
        {/* <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
          Car & Stationary-Engine Carburetors 
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-2"></div>
        </div> */}

        {twoWheelerData.map((group, idx) => (
          <div key={idx} className="mb-12 text-center ">
            {/* Brand Heading */}
            <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b-2  border-blue-600 inline-block">
              {group.brand}
            </h3>

            {/* Products Grid */}
            <div
              className={`flex flex-wrap -mx-4 ${
                group.products.length === 2
                  ? "justify-center "
                  : "justify-center lg:justify-start "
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
  );
};

export default CarMain;
