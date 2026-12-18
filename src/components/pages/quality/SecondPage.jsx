import React from "react";
import {
  Thermometer,
  Sparkles,
  Armchair,
} from "lucide-react";

const SecondPage = () => {
  const features = [
    {
      icon: Thermometer,
      title: "Temperature and Humidity-Controlled Environment",
    },
    {
      icon: Sparkles,
      title: "Dust-Free Inspection Area",
    },
    {
      icon: Armchair,
      title: "Ergonomic Inspection Workstations",
    },
  ];

  return (
    <section className="w-full  py-12 md:py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* Left Side - Content */}
          <div>
            <div className="w-14 h-1 bg-blue-600 rounded-full mb-4" />

            <h2 className="text-2xl md:text-4xl font-bold text-blue-700 mb-8 leading-tight">
              Controlled Environment for Precision
            </h2>

            <div className="space-y-5">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >
                    <div className="shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Icon
                        size={20}
                        className="text-blue-600"
                        strokeWidth={1.8}
                      />
                    </div>

                    <h3 className="text-sm sm:text-base font-semibold text-gray-800 leading-snug">
                      {feature.title}
                    </h3>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="relative max-w-lg mx-auto w-full">
            <div className="absolute -top-3 -right-3 w-24 h-24 bg-blue-100 rounded-2xl" />
            <div className="absolute -bottom-3 -left-3 w-28 h-28 bg-blue-100 rounded-2xl" />

            <img
              src="https://i.pinimg.com/736x/62/df/1b/62df1b9606c87156460c4a45f81273f4.jpg"
              alt="QC Standard Room"
              loading="lazy"
              className="relative z-10 w-full h-[320px] sm:h-[400px] lg:h-[460px] object-cover rounded-2xl shadow-lg"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default SecondPage;