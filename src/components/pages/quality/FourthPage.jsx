import React from "react";

const calibrationPoints = [
  "Dedicated Calibration Laboratory",
  "Certified Reference Standards",
  "Gauge Blocks Verification",
  "Traceable Calibration Records",
];

const FourthPage = () => {
  return (
    <section className="w-full  py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* Left Side - Content */}
          <div className="order-1">
            <div className="w-14 h-1 bg-blue-600 rounded-full mb-4" />

            <h2 className="text-2xl md:text-4xl font-bold text-blue-700 mb-8 leading-tight">
              Calibration & Measurement Traceability
            </h2>

            <div className="space-y-5">
              {calibrationPoints.map((point, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0" />

                  <h3 className="text-sm sm:text-base font-semibold text-gray-800 leading-snug">
                    {point}
                  </h3>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="relative max-w-lg mx-auto w-full order-2">
            <div className="absolute -top-3 -right-3 w-24 h-24 bg-blue-100 rounded-2xl" />
            <div className="absolute -bottom-3 -left-3 w-28 h-28 bg-blue-100 rounded-2xl" />

            <img
              src="https://i.pinimg.com/736x/d6/04/ca/d604ca875e53412b185bba3874ad20f2.jpg"
              alt="Robust Calibration Setup"
              loading="lazy"
              className="relative z-10 w-full h-[320px] sm:h-[400px] lg:h-[460px] object-cover rounded-2xl shadow-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default FourthPage;