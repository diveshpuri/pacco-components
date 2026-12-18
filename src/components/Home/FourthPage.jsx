import React from "react";
import {
  FaIndustry,
  FaCheckSquare,
  FaProjectDiagram,
  FaCogs,
} from "react-icons/fa";

const FourthPage = () => {
  const features = [
    {
      icon: <FaIndustry size={50} />,
      title: "In-House Tooling & Rapid Prototyping:",
      description: "Accelerated product development cycles.",
    },
    {
      icon: <FaProjectDiagram size={50} />,
      title: "Vertical Integration:",
      description:
        "Shorter lead times, tighter tolerances, and competitive pricing",
    },
    {
      icon: <FaCheckSquare size={50} />,
      title: "Robust QA Systems:",
      description:
        "Zero-compromise standards from raw material to final testing.",
    },
    {
      icon: <FaCogs size={50} />,
      title: "Flexible Production Scale:",
      description:
        "Capacity to support high-volume OEM runs and niche aftermarket orders.",
    },
  ];

  return (
    <section className="w-full bg-[#f5f5f5]  py-4 md:py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-[#214fa3] text-xl md:text-5xl font-light uppercase mb-14 tracking-wide">
          Our Edge Over Others
        </h2>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-20">
          {features.map((item, index) => (
            <div key={index} className="flex items-start gap-5">
              <div className="text-black flex-shrink-0">{item.icon}</div>

              <div>
                <h3 className="font-bold text-lg text-black mb-1">
                  {item.title}
                </h3>

                <p className="text-gray-800 text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Box */}
        <div className="mt-14 bg-[#d7e6f3] px-6 py-5">
          <p className=" text-center font-semibold text-black text-base  md:text-sm">
            Choose Monto Motors Ltd. for unmatched manufacturing process,
            unwavering quality, and the technical partnership your powertrain
            programs demand.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FourthPage;
