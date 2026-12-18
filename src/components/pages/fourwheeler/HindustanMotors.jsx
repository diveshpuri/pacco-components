import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const HindustanMotors = () => {
  const carburetors = [
    {
      id: 1,
      title: " Carburetor Model",
      image: "/Carburetor/FourWheeler/P-97 Hindustan Motors/1.jpg",
      features: ["Classic 350", "Venturi Ø26 mm"],
    },
    {
      id: 2,
      title: " Carburetor Model ",
      image: "/Carburetor/FourWheeler/P-97 Hindustan Motors/2.jpg",
      features: ["Bullet Electra", "Venturi Ø28 mm"],
    },
    {
      id: 3,
      title: " Carburetor Model ",
      image: "/Carburetor/FourWheeler/P-97 Hindustan Motors/3.jpg",
      features: ["Himalayan", "Venturi Ø30 mm"],
    },
    {
      id: 4,
      title: " Carburetor Model ",
      image: "/Carburetor/FourWheeler/P-97 Hindustan Motors/4.jpg",
      features: ["Thunderbird", "Venturi Ø32 mm"],
    },
    {
      id: 5,
      title: " Carburetor Model ",
      image: "/Carburetor/FourWheeler/P-97 Hindustan Motors/5.jpg",
      features: ["Classic 350", "Venturi Ø26 mm"],
    },
   
    {
      id: 7,
      title: " Carburetor Model 3",
      image: "/Carburetor/FourWheeler/P-97 Hindustan Motors/6.jpg",
      features: ["Himalayan", "Venturi Ø30 mm"],
    },
    
  ];

  return (
    <div className="bg-gray-50 py-2 px-6 md:px-16">
      {/* Heading */}
      <div className="text-center mb-12">
       
   
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 font-sans">
        Hindustan Motors/Contessa 

        </h2>
        <div className="w-80 h-[2px] bg-blue-600 mx-auto mt-1"></div>
      </div>

      {/* Conditional Render */}
      {carburetors.length > 3 ? (
      <Swiper
      modules={[Navigation, Pagination]}
      navigation
      pagination={{ clickable: true }}
      spaceBetween={20}
      slidesPerView={1}
      loop={true}   // ✅ infinite loop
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
            {/* <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
            <div className="w-16 h-[2px] bg-blue-600 mx-auto my-2"></div> */}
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
        </SwiperSlide>
      ))}
    </Swiper>
    
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {carburetors.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow-md rounded-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-72 w-auto object-contain mb-4"
              />
              {/* <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
              <div className="w-16 h-[2px] bg-blue-600 mx-auto my-2"></div> */}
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
  );
};

export default HindustanMotors;
