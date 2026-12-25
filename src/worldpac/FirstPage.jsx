import React from "react";

const twoWheelerData = [
  {
    brand: "3276.05 A ",
    products: [
      {
        title: "MMGP-35Y 1",
        image: "/Car Rebuild Kit/World PAC/3276.05 A/__ART2809-copy.png",

        link: "/two-wheeler/enfield1",
      },
      {
        title: "MMGP-35Y 1",
        image: "/Car Rebuild Kit/World PAC/3276.05 A/__ART2811-copy.png",

        link: "/two-wheeler/enfield1",
      },
    ],
  },
  {
    brand: "37.05 A",
    products: [
      {
        title: "MMGP-35Y 1",
        image: "/Car Rebuild Kit/World PAC/WP-37.05A/__ART2784-copy.png",

        link: "/two-wheeler/enfield1",
      },
      {
        title: "MMGP-35Y 1",
        image: "/Car Rebuild Kit/World PAC/WP-37.05A/__ART2785-copy.png",

        link: "/two-wheeler/enfield1",
      },
    ],
  },
  {
    brand: "40.05 A",
    products: [
      {
        title: "MMGP-35Y 1",
        image: "/Car Rebuild Kit/World PAC/WP-40.05A/__ART2800-copy.png",

        link: "/two-wheeler/enfield1",
      },
      {
        title: "MMGP-35Y 1",
        image: "/Car Rebuild Kit/World PAC/WP-40.05A/__ART2807-copy.png",

        link: "/two-wheeler/enfield1",
      },
    ],
  },
  {
    brand: "46.05 A",
    products: [
      {
        title: "MMGP-35Y 1",
        image:
          "/Car Rebuild Kit/World PAC/WP-46.05 A/__ART2790-copy.png",

        link: "/two-wheeler/enfield1",
      },
      {
        title: "MMGP-35Y 1",
        image:
          "/Car Rebuild Kit/World PAC/WP-46.05 A/__ART2793-copy.png",

        link: "/two-wheeler/enfield1",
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
      {/* <div className="flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          {item.title}
        </h3>

        <div className="w-10 h-0.5 bg-blue-600 mx-auto mb-4"></div>
      </div> */}
    </div>
  </div>
);

const FirstPage = () => {
  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="w-full mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">World Pac</h2>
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

export default FirstPage;
