import React from "react";

const twoWheelerData = [
  {
    brand: "MMGP-35Y",
    products: [
      {
        title: "MMGP-35Y 1",
        image: "/Car Rebuild Kit/MMGP-35Y/__ART3017-copy.png",
        details: ["Classic 350", "Venturi Ø26 mm"],
        link: "/two-wheeler/enfield1",
      },
      {
        title: "MMGP-35Y 2",
        image: "/Car Rebuild Kit/MMGP-35Y/__ART3019-copy.png",
        details: ["Bullet Electra", "Venturi Ø28 mm"],
        link: "/two-wheeler/enfield2",
      },
    ],
  },
  
  {
    brand: " MMGP-35E",
    products: [
      {
        title: "BK-9AV 1",
        image: "/public/Car Rebuild Kit/MMGP-35E/__ART3021-copy.png",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "BK-9AV 2",
        image: "/public/Car Rebuild Kit/MMGP-35E/__ART3025-copy.png",
        details: ["For Bajaj Pulsar", "Venturi Ø22 mm"],
        link: "/two-wheeler/bajaj2",
      },
    ],
  },
  {
    brand: "MM3523",
    products: [
      {
        title: "MMGP-35Y 1",
        image: "/public/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/ART_0473.JPG",
        details: ["Classic 350", "Venturi Ø26 mm"],
        link: "/two-wheeler/enfield1",
      },
      {
        title: "MMGP-35Y 2",
        image: "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/ART_0474.JPG",
        details: ["Bullet Electra", "Venturi Ø28 mm"],
        link: "/two-wheeler/enfield2",
      },
    ],
  },
  {
    brand: "MM-GP35N ",
    products: [
      {
        title: "MM-GP35N 1",
        image: "/Car Rebuild Kit/MM-GP35N/__ART3030-copy.png",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "MM-GP35N 2",
        image: "/Car Rebuild Kit/MM-GP35N/__ART3031-copy.png",
        details: ["For Bajaj Pulsar", "Venturi Ø22 mm"],
        link: "/two-wheeler/bajaj2",
      },
    ],
  },
  {
    brand: "MMGP-37 ",
    products: [
      {
        title: "MM-GP35N 1",
        image: "/Car Rebuild Kit/MMGP-37/__ART3014-copy.png",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
    ],
  },
  
  {
    brand: "KPACCO-MMGP-36 ",
    products: [
      {
        title: "KPACCO-MMGP-36 ",
        image: "/Car Rebuild Kit/KPACCO-MMGP-36/__ART3008-copy.png",
        hasButton: false,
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
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-contain transition-transform duration-300"
          />
        </div>
      </div>
    </div>
  </div>
);

const OnePage = () => {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="w-full mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Maruti Gasket Kit</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-2"></div>
        </div>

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
                  : "justify-center lg:justify-center "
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

export default OnePage;
