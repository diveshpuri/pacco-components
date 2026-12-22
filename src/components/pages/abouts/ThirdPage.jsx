import React, { useState } from "react";
import { Factory, CheckCircle2, Award, Users, ArrowRight } from "lucide-react";

const ThirdPage = () => {
  const [hoveblueFeature, setHoveblueFeature] = useState(null);

  const features = [
    {
      icon: <CheckCircle2 className="w-5 h-5 text-gray-600" />,
      text: "Close tolerances. ",
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-gray-600" />,
      text: "Extended service product life.",
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-gray-600" />,
      text: "Seamless integration with OEM specifications. ",
    },
  ];

 

  return (
    <section className="py-8  md:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <h2 className="text-xl md:text-4xl font-extrabold text-blue-900">
              Manufacturing Expertise
            </h2>
          </div>
          <p className=" text-md md:text-lg text-gray-600 max-w-4xl mx-auto">
            Precision engineering meets cutting-edge technology in our modern
            manufacturing facilities
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="mb-8">
              <h3 className="text-lg md:text-3xl font-bold text-blue-600 mb-4">
                Built by Expert Engineers
              </h3>
              <p className="text-md md:text-lg text-gray-700 leading-relaxed">
                Each Monto Motors Ltd. product is designed and built by highly
                skilled engineers in our modern facilities. From CNC-machined
                parts to precision-calibrated assemblies, we implement strict
                in-process inspections and testing procedures to ensure:
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-1 mb-8">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className={`group flex items-start space-x-3 p-3 rounded-lg transition-all duration-300 cursor-pointer ${
                    hoveblueFeature === idx
                      ? "bg-gray-50 shadow-sm"
                      : "hover:bg-gray-50"
                  }`}
                  onMouseEnter={() => setHoveblueFeature(idx)}
                  onMouseLeave={() => setHoveblueFeature(null)}
                >
                  <div className="w-8 h-8 bg-white border border-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:border-gray-300">
                    {feature.icon}
                  </div>
                  <span className="text-gray-700 leading-relaxed group-hover:text-gray-900">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>

      
          </div>

        {/* Right Image */}
<div className="relative w-full">
  <div className="relative overflow-hidden rounded-2xl ">
    <img loading="lazy" decoding="async"
      src="/images/aboutrrr.webp"
      alt="Manufacturing Process"
      className="w-full h-auto min-h-[320px] lg:min-h-[440px] max-h-[520px] object-contain hover:scale-105 transition-transform duration-700"
    />

    {/* Image Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>

    {/* Image Caption */}
    <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-4 translate-y-full opacity-0 hover:translate-y-0 hover:opacity-100 transition-all duration-300">
      <h4 className="font-semibold text-gray-900 mb-1">
        Precision Manufacturing
      </h4>
      <p className="text-sm text-gray-600">
        Advanced machinery and skilled craftsmanship
      </p>
    </div>
  </div>
</div>
        </div>
      </div>
    </section>
  );
};

export default ThirdPage;
