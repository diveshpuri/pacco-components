import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Webber = () => {
  const carburetors = [
    {
      brand: "TVS-Suzuki",
      products: [
        {
          id: 1,

          image:
            "/Carburetor/FourWheeler/WEBER/1.png",
          link: "/two-wheeler/tvs1",
        },
        {
          id: 2,

          image:
            "/Carburetor/FourWheeler/WEBER/2.png",
          link: "/two-wheeler/tvs2",
        },
      ],
    },
  ];

  // Flatten all products
  const allProducts = carburetors.flatMap((brand) => brand.products);

  return (
    <div className="bg-gray-50 py-2 px-6 md:px-16">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 font-sans">
          Weber DGEV Ø 32/36 Electric Choke
        </h2>
        <div className="w-96 h-[2px] bg-blue-600 mx-auto mt-1"></div>
      </div>

      {/* Conditional Render */}
      {allProducts.length > 3 ? (
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          spaceBetween={20}
          slidesPerView={1}
          loop={true} // ✅ infinite loop
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-10 flex justify-center" // ✅ Swiper center
        >
          {allProducts.map((product) => (
            <SwiperSlide key={product.id} className="flex justify-center">
              <div className="bg-white shadow-md rounded-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition mx-auto">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-72 w-auto object-contain mb-4"
                />
                <h3 className="text-lg font-bold text-gray-700">
                  {product.title}
                </h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2  mx-auto max-w-4xl md  justify-center">
          {allProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-md rounded-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition mx-auto"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-72 w-auto object-contain mb-4"
              />
              <h3 className="text-lg font-bold text-gray-700">
                {product.title}
              </h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Webber;
