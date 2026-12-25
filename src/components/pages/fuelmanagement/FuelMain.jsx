import React from "react";

const twoWheelerData = [
  {
    brand: "Throttle body assemblies (e.g., P-200 series)",
    products: [
      {
        title: "RE Carburetor Model 1",
        image:
          "/Carburetor/Two Wheeler Carburetors/P-60 XL. M80,GM, N,HP/_ART2986 copy.jpg",
        details: ["Classic 350", "Venturi Ø26 mm"],
        link: "/two-wheeler/enfield1",
      },
      {
        title: "RE Carburetor Model 2",
        image:
          "/Carburetor/Two Wheeler Carburetors/P-60 XL. M80,GM, N,HP/_ART2987 copy.jpg",
        details: ["Bullet Electra", "Venturi Ø28 mm"],
        link: "/two-wheeler/enfield2",
      },
      {
        title: "RE Carburetor Model 3",
        image:
          "/Carburetor/Two Wheeler Carburetors/P-60 XL. M80,GM, N,HP/_ART2989 copy.jpg",
        details: ["Himalayan", "Venturi Ø30 mm"],
        link: "/two-wheeler/enfield3",
      },
    ],
  },
  {
    brand: "Fuel rails and pipe delivery systems (P-201ML series)",
    products: [
      {
        title: "Bajaj Carburetor Model 1",
        image:
          "/Carburetor/Two Wheeler Carburetors/BAJAJ - 60XL/_ART2996 copy.jpg",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "Bajaj Carburetor Model 2",
        image:
          "/Carburetor/Two Wheeler Carburetors/BAJAJ - 60XL/_ART2999 copy.jpg",
        details: ["For Bajaj Pulsar", "Venturi Ø22 mm"],
        link: "/two-wheeler/bajaj2",
      },
    ],
  },
  {
    brand: "Engine stabilization dampers",
    products: [
      {
        title: "Bajaj Carburetor Model 1",
        image:
          "/Carburetor/Two Wheeler Carburetors/BAJAJ - 60XL/_ART2996 copy.jpg",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "Bajaj Carburetor Model 2",
        image:
          "/Carburetor/Two Wheeler Carburetors/BAJAJ - 60XL/_ART2999 copy.jpg",
        details: ["For Bajaj Pulsar", "Venturi Ø22 mm"],
        link: "/two-wheeler/bajaj2",
      },
    ],
  },
  {
    brand: "Engine stabilization dampers",
    products: [
      {
        title: "Bajaj Carburetor Model 1",
        image:
          "/Carburetor/Two Wheeler Carburetors/BAJAJ - 60XL/_ART2996 copy.jpg",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "Bajaj Carburetor Model 2",
        image:
          "/Carburetor/Two Wheeler Carburetors/BAJAJ - 60XL/_ART2999 copy.jpg",
        details: ["For Bajaj Pulsar", "Venturi Ø22 mm"],
        link: "/two-wheeler/bajaj2",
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
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          {item.title}
        </h3>

        <div className="w-10 h-0.5 bg-blue-600 mx-auto mb-4"></div>

        <ul className="space-y-1 mb-4">
          {item.details.map((point, i) => (
            <li
              key={i}
              className="text-gray-600 text-sm flex items-center justify-center"
            >
              <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></span>
              {point}
            </li>
          ))}
        </ul>

   
      </div>
    </div>
  </div>
);

const FuelMain = () => {
  return (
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
  );
};

export default FuelMain;
