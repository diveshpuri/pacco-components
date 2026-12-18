import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Machnical1 from "./Machnical1";
import Machnical2 from "./Machnical2";
import Machnical5 from "./Machnical5";
import Machnical4 from "./Machnical4";
import Machnical6 from "./Machnical6";
import Machnical7 from "./Machnical7";

const Machnical = () => {
  const carburetors = [
    {
      id: 1,
      title: " Machnical",
      image: "/Fuel Pumps/FP 1003/f1.png",
      features: ["Classic 350", "Venturi Ø26 mm"],
    },
    {
      id: 2,
      title: " Machnical ",
      image: "/Fuel Pumps/FP 1003/f2.png",
      features: ["Bullet Electra", "Venturi Ø28 mm"],
    },
    {
      id: 3,
      title: " Machnical ",
      image: "/Fuel Pumps/FP 1003/f3.png",
      features: ["Himalayan", "Venturi Ø30 mm"],
    },
  ];

  return (
    <>
      <div className="bg-gray-50 py-2 px-6 md:px-16">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 font-sans">
            FP 1003 Willy Jeep
          </h2>
          <div className="w-52 h-[2px] bg-blue-600 mx-auto mt-1"></div>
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
                  <h3 className="text-lg font-bold text-gray-900">
                    {item.title}
                  </h3>
                  <div className="w-16 h-[2px] bg-blue-600 mx-auto my-2"></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                {/* <h3 className="text-lg font-bold text-gray-900">
                  {item.title}
                </h3> */}
                {/* <div className="w-16 h-[2px] bg-blue-600 mx-auto my-2"></div> */}
                {/* <ul className="text-gray-700 space-y-1 mb-4">
                {item.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-center text-sm"
                  >
                    <span className="text-blue-600 mr-2">•</span> {feature}
                  </li>
                ))}
              </ul> */}
              </div>
            ))}
          </div>
        )}
      </div>

      <Machnical1 />
      <Machnical2 />
      <Machnical7 />
      <Machnical4 />
      <Machnical5 />
      <Machnical6 />
    </>
  );
};

export default Machnical;
