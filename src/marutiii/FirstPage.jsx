import React, { useState } from "react";

const twoWheelerData = [
  {
    brand: "PAC-34",
    products: [
      {
        title: "PAC-34",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-34/p-344.jpg",
        details: ["Classic 350", "Venturi Ø26 mm"],
        link: "/two-wheeler/enfield1",
      },
      {
        title: "MM-GP35N 2",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-34/p-34.png",
        details: ["For Bajaj Pulsar", "Venturi Ø22 mm"],
        link: "/two-wheeler/bajaj2",
      },
    ],
  },
  {
    brand: " PAC-35 Y (ZEN)",
    products: [
      {
        title: "BK-9AV 1",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-35/__ART2627-copy.png",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "BK-9AV 2",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-35/__ART2628-copy.png",
        details: ["For Bajaj Pulsar", "Venturi Ø22 mm"],
        link: "/two-wheeler/bajaj2",
      },
    ],
  },
  {
    brand: "PAC-35B ",
    products: [
      {
        title: "PAC-35B",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-35B/__ART2602-copy.png",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "MM-GP35N 2",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-35B/__ART2603-copy.png",
        details: ["For Bajaj Pulsar", "Venturi Ø22 mm"],
        link: "/two-wheeler/bajaj2",
      },
    ],
  },
  {
    brand: "PAC-35E ",
    products: [
      {
        title: "PAC-35B",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-35E/__ART2627-copy.png",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "MM-GP35N 2",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-35E/__ART2628-copy.png",
        details: ["For Bajaj Pulsar", "Venturi Ø22 mm"],
        link: "/two-wheeler/bajaj2",
      },
    ],
  },

  {
    brand: "PAC-35N ",
    products: [
      {
        title: "PAC-35B",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-35N/__ART2631-copy.png",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "MM-GP35N 2",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-35N/__ART2634-copy.png",
        details: ["For Bajaj Pulsar", "Venturi Ø22 mm"],
        link: "/two-wheeler/bajaj2",
      },
    ],
  },

  {
    brand: "PAC-35Y ",
    products: [
      {
        title: "PAC-35B",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-35Y/__ART2636-copy.png",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "MM-GP35N 2",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-35Y/__ART2640-copy.png",
        details: ["For Bajaj Pulsar", "Venturi Ø22 mm"],
        link: "/two-wheeler/bajaj2",
      },
    ],
  },
  {
    brand: "PAC-36 ",
    products: [
      {
        title: "PAC-35B",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-36/p-1.png",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "MM-GP35N 2",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-36/p-2.png",
        details: ["For Bajaj Pulsar", "Venturi Ø22 mm"],
        link: "/two-wheeler/bajaj2",
      },
    ],
  },
  {
    brand: "PAC-37 ",
    products: [
      {
        title: "PAC-35B",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-37/__ART2643-copy.png",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "MM-GP35N 2",
        image:
          "/Car Rebuild Kit/Maruti Car Carburetor Rebuild Kit/PAC-37/__ART2645-copy.png",
        details: ["For Bajaj Pulsar", "Venturi Ø22 mm"],
        link: "/two-wheeler/bajaj2",
      },
    ],
  },
  {
    brand: "PAC-97 ",
    products: [
      {
        title: "PAC-97",
        image:
          "/",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "PAC-97",
        image:
          "/",
        details: ["For Bajaj Pulsar", "Venturi Ø22 mm"],
        link: "/two-wheeler/bajaj2",
      },
    ],
  },
];

const ProductCard = ({ item }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="w-full sm:w-1/2 lg:w-1/3 px-4 mb-6">
      <div className="rounded-lg border border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-lg transition-all duration-300 p-4 h-full flex flex-col hover:scale-105 text-center">
        {/* Image */}
        <div className="mb-3">
          <div className="w-full h-56 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden border border-gray-100">
            {item.image && item.image !== "/" ? (
              <img
                src={encodeURI(item.image)}
                alt={item.title}
                loading="lazy"
                decoding="async"
                onLoad={() => setIsLoaded(true)}
                className={`w-full h-full object-contain transition-transform duration-300 ${
                  isLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            ) : null}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          {/* <h3 className="text-lg font-bold text-gray-900 mb-2">
            {item.title}
          </h3>

          <div className="w-10 h-0.5 bg-blue-600 mx-auto mb-4"></div> */}

          {/* <ul className="space-y-1 mb-4">
            {item.details.map((point, i) => (
              <li
                key={i}
                className="text-gray-600 text-sm flex items-center justify-center"
              >
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></span>
                {point}
              </li>
            ))}
          </ul> */}
        </div>
      </div>
    </div>
  );
};

const FirstPage = () => {
  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="w-full mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">
            Maruti Car Rebuilding Kit
          </h2>
          <div className="w-60 h-1 bg-blue-600 mx-auto mt-2"></div>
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