import React from "react";

const twoWheelerData = [
  {
    brand: "PUR-1103-0050",
    products: [
      {
        title: "MMGP-35Y 1",
        image: "/Car Rebuild Kit/Marvel APA/PUR-1103-0050/1.jpg",
        details: ["Classic 350", "Venturi Ø26 mm"],
        link: "/two-wheeler/enfield1",
      },
      {
        title: "MMGP-35Y 1",
        image: "/Car Rebuild Kit/Marvel APA/PUR-1103-0050/2.png",
        details: ["Classic 350", "Venturi Ø26 mm"],
        link: "/two-wheeler/enfield1",
      },
      {
        title: "MMGP-35Y 1",
        image: "/Car Rebuild Kit/Marvel APA/PUR-1103-0050/3.png",
        details: ["Classic 350", "Venturi Ø26 mm"],
        link: "/two-wheeler/enfield1",
      },
     
    ],
  },
  {
    brand: " PUR-1103-0066",
    products: [
      {
        title: "BK-9AV 1",
        image: "/Car Rebuild Kit/Marvel APA/PUR-1103-0066/1.png",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "BK-9AV 1",
        image: "/Car Rebuild Kit/Marvel APA/PUR-1103-0066/2.png",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      
    ],
  },
  {
    brand: "PUR-1203-0061",
    products: [
      {
        title: "MMGP-35Y 1",
        image: "/Car Rebuild Kit/Marvel APA/PUR-1203-0061/1.png",
        details: ["Classic 350", "Venturi Ø26 mm"],
        link: "/two-wheeler/enfield1",
      },
      {
        title: "MMGP-35Y 1",
        image: "/Car Rebuild Kit/Marvel APA/PUR-1203-0061/2.png",
        details: ["Classic 350", "Venturi Ø26 mm"],
        link: "/two-wheeler/enfield1",
      },
      {
        title: "MMGP-35Y 1",
        image: "/Car Rebuild Kit/Marvel APA/PUR-1203-0061/3.png",
        details: ["Classic 350", "Venturi Ø26 mm"],
        link: "/two-wheeler/enfield1",
      },
      
     
    ],
  },
  {
    brand: "PUR-1103-0072",
    products: [
      {
        title: "BK-9AV 1",
        image: "/Car Rebuild Kit/Marvel APA/PUR-1103-0072/1.png",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
      },
      {
        title: "BK-9AV 1",
        image: "/Car Rebuild Kit/Marvel APA/PUR-1103-0072/2.png",
        details: ["For Bajaj CT100", "Venturi Ø18 mm"],
        link: "/two-wheeler/bajaj1",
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

const FirstPage = () => {
  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="w-full mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Marvel Apa</h2>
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
