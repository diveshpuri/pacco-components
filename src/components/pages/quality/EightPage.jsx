import React from "react";

const features = [
  "Controlled Inspection Environment",
  "Operator Safety Practices",
  "Equipment Maintenance",
  "Cleanroom Discipline",
  "Measurement Accuracy Protection",
  "Optimal Lighting",
  "Regular Room Maintenance",
];

const EightPage = () => {
  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* Left Side - Content */}
          <div>
            <div className="w-14 h-1 bg-blue-600 rounded-full mb-4" />

            <h2 className="text-2xl md:text-4xl font-bold text-blue-700 mb-8 leading-tight">
              Commitment to Cleanliness and Safety
            </h2>

            <div className="space-y-5">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0" />

                  <h3 className="text-sm sm:text-base font-semibold text-gray-800 leading-snug">
                    {feature}
                  </h3>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="relative max-w-lg mx-auto w-full">
            <div className="absolute -top-3 -right-3 w-24 h-24 bg-blue-100 rounded-2xl" />
            <div className="absolute -bottom-3 -left-3 w-28 h-28 bg-blue-100 rounded-2xl" />

            <img
              src="https://i.pinimg.com/736x/c6/44/4f/c6444fc1e46fefc5c871e454c6e00f81.jpg"
              alt="Quality inspection in a clean laboratory"
              loading="lazy"
              className="relative z-10 w-full h-[320px] sm:h-[400px] lg:h-[460px] object-cover rounded-2xl shadow-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default EightPage;