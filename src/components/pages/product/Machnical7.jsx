import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Machnical7 = () => {
  const carburetors = [
    {
      id: 1,
      title: " Machnical",
      image: "/Fuel Pumps/FP-1035/f1.png",
      features: ["Classic 350", "Venturi Ø26 mm"],
    },
    {
      id: 2,
      title: " Machnical ",
      image: "/Fuel Pumps/FP-1035/f2.png",
      features: ["Bullet Electra", "Venturi Ø28 mm"],
    },
  ];

  return (
    <div className="bg-gray-50 py-2 px-6 md:px-16">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 font-sans">
          FP-1035 Maruti Car 800 CC
        </h2>
        <div className="w-72 h-[2px] bg-blue-600 mx-auto mt-1"></div>
      </div>

      {/* Conditional Render */}
      {carburetors.length > 3 ? (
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
          className="pb-10"
        >
          {carburetors.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="bg-white shadow-md rounded-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-72 w-auto object-contain mb-4"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 justify-items-center max-w-4xl mx-auto">
          {carburetors.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow-md rounded-lg p-8 flex flex-col items-center text-center hover:shadow-xl transition"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-72 w-auto object-contain mb-4"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Machnical7;
