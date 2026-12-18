import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Esteemzen = () => {
  const [loadedImages, setLoadedImages] = useState({});

  const handleImageLoad = (id) => {
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  };

  const carburetors = [
    {
      id: 1,
      title: "Carburetor Model 1",
      image: "/Carburetor/FourWheeler/P-35E esteem & zen/1.jpg",
      features: ["Classic 350", "Venturi Ø26 mm"],
    },
    {
      id: 2,
      title: "Carburetor Model 2",
      image: "/Carburetor/FourWheeler/P-35E esteem & zen/2.jpg",
      features: ["Bullet Electra", "Venturi Ø28 mm"],
    },
    {
      id: 3,
      title: "Carburetor Model 3",
      image: "/Carburetor/FourWheeler/P-35E esteem & zen/3.jpg",
      features: ["Himalayan", "Venturi Ø30 mm"],
    },
    {
      id: 4,
      title: "Carburetor Model 4",
      image: "/Carburetor/FourWheeler/P-35E esteem & zen/4.jpg",
      features: ["Thunderbird", "Venturi Ø32 mm"],
    },
  ];

  return (
    <div className="bg-gray-50 py-10 px-6 md:px-16">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mt-6 font-sans">
          Esteem & Zen (Maruti)
        </h2>
        <div className="w-64 h-[2px] bg-blue-600 mx-auto mt-1"></div>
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
                  src={encodeURI(item.image)}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => handleImageLoad(item.id)}
                  className={`h-72 w-auto object-contain mb-4 transition-opacity duration-300 ${
                    loadedImages[item.id] ? "opacity-100" : "opacity-0"
                  }`}
                />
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
                src={encodeURI(item.image)}
                alt={item.title}
                loading="lazy"
                decoding="async"
                onLoad={() => handleImageLoad(item.id)}
                className={`h-72 w-auto object-contain mb-4 transition-opacity duration-300 ${
                  loadedImages[item.id] ? "opacity-100" : "opacity-0"
                }`}
              />
              <ul className="text-gray-700 space-y-1 mb-4">
                {item.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-center text-sm"
                  >
                    <span className="text-blue-600 mr-2">•</span> {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Esteemzen;