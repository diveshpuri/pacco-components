import React from "react";

const twoWheelerData = [
  {
    products: [
      {
        title: "MM-3720-G",
        image: "/Car Rebuild Kit/MM-3720-G/__ART3070-copy.png",
        details: ["Classic 350", "Venturi Ø26 mm"],
        link: "/two-wheeler/enfield1",
      },
      {
        title: "MMKP-10F",
        image: "/Car Rebuild Kit/MMKP-10F/__ART3073-copy.png",
        hasButton: false,
      },
      {
        title: "MM3521",
        image: "/Car Rebuild Kit/MM3521/__ART3061-copy.png",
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
          <img loading="lazy" decoding="async"
            src={item.image}
            alt={item.title}
            className="w-full h-full object-contain transition-transform duration-300"
          />
        </div>
        {/* Content */}

        <h3 className="text-lg font-bold text-gray-900 py-2">{item.title}</h3>

        <div className="w-10 h-0.5 bg-blue-600 mx-auto "></div>
      </div>
    </div>
  </div>
);

const Foatkit = () => {
  return (
    <section className="py-4 px-4 bg-gray-50">
      <div className="w-full mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            {" "}
            Float Kit for Maruti{" "}
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-2"></div>
        </div>

        {twoWheelerData.map((group, idx) => (
          <div key={idx} className="mb-12 text-center ">
            {/* Brand Heading */}
            <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b-2  border-blue-600 inline-block">
              {group.brand}
            </h3>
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

export default Foatkit;
