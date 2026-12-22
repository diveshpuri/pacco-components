import React from "react";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    title: "Fuel Pumps",
    image:
      "https://www.edelbrock.com/media/catalog/product/0/1/015832_v1_1.jpg?width=212&height=263&store=default&image-type=thumbnail",
    link: "/products/fuel-pumps",
  },
  {
    title: "Sediment bowls",
    image: "/images/sediment.webp",
    link: "/products/sedimentbowls",
  },
];

const ThirddPage = () => {
  const navigate = useNavigate();

  const handleClick = (path) => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn) {
      navigate(path);
    } else {
      navigate("/login", { state: { from: path } });
    }
  };

  return (
    <div className="max-w-8xl container mx-auto mb-12">
      {/* Flexbox to center items */}
      <div className="flex flex-wrap justify-center gap-6 px-4 md:px-12">
        {categories.map((category, index) => (
          <div
            key={index}
            className="text-center cursor-pointer hover:scale-105 transition-transform duration-200 w-full sm:w-1/2 md:w-1/3 max-w-sm"
            onClick={() => handleClick(category.link)}
          >
            <div className="p-4 rounded-xl border-2 border-blue-300 shadow-lg bg-white">
              <img loading="lazy" decoding="async"
                src={category.image}
                alt={category.title}
                className="mx-auto object-contain h-52"
              />
              <h3 className="mt-3 text-md md:text-lg font-bold text-black tracking-wide uppercase">
                {category.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThirddPage;
