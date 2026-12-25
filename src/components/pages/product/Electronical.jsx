import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Electronical = () => {
  const carburetors = [
    {
      id: 1,
      title: "Universal Electronic Pump",
      image: "/Fuel Pumps/EFP-1035 efp/E1.png",
      features: ["Classic 350", "Venturi Ø26 mm"],
    },
    {
      id: 2,
      title: "Universal Electronic Pump",
      image: "/Fuel Pumps/EFP-1035 efp/E2.png",
      features: ["Bullet Electra", "Venturi Ø28 mm"],
    },
  ];

  return (
    <div className="bg-gray-50 py-2 px-6 md:px-16 flex flex-col items-center">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 font-sans">
          EFP-1035
        </h2>
        <div className="w-16 h-[2px] bg-blue-600 mx-auto mt-1"></div>
      </div>

      {/* Conditional Render */}
      {carburetors.length > 3 ? (
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-10 w-full max-w-6xl" // center within max width
        >
          {carburetors.map((item) => (
            <SwiperSlide key={item.id} className="flex justify-center">
              <div className="bg-white shadow-md rounded-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition">
                <img loading="lazy" decoding="async"
                  src={item.image}
                  alt={item.title}
                  className="h-72 w-auto object-contain mb-4"
                />
                <h3 className="text-lg font-bold text-gray-900">
                  {item.title}
                </h3>
                <div className="w-16 h-[2px] bg-blue-600 mx-auto my-2"></div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 justify-items-center">
          {carburetors.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow-md rounded-lg p-8 flex flex-col items-center text-center hover:shadow-xl transition"
            >
              <img loading="lazy" decoding="async"
                src={item.image}
                alt={item.title}
                className="h-72 w-auto object-contain mb-4"
              />
              {/* <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
              <div className="w-16 h-[2px] bg-blue-600 mx-auto my-2"></div> */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Electronical;
