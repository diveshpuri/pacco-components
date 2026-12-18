import React from "react";

const FirstPage = () => {
  return (
    <div className="relative w-full h-[80vh] md:h-[90vh] overflow-hidden">
      {/* Background Banner Image */}
      <img
        src="/images/pacco-banner.jpg" //
        alt="Banner"
        className="w-full h-full object-cover"
      />

      {/* Dark overlay for better text visibility (optional) */}
      <div className="absolute inset-0 bg-black bg-opacity-40" />

      {/* Text Overlay */}
      <div className="absolute inset-0 flex items-center justify-center px-4">
        <h1 className="text-xl md:text-5xl font-bold text-white text-center leading-snug">
          Fueling Efficiency. Igniting Performance.
        </h1>
      </div>
    </div>
  );
};

export default FirstPage;
