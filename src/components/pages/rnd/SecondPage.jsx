import React, { useState } from "react";
import { FlaskConical, Globe2, TrendingUp } from "lucide-react";

const sectionData = [
  {
    title: "Testing & Validation",
    icon: <FlaskConical className="h-6 w-6" />,
    points: [
      "Funtional Testing",
      "Flow Bench Testing",
      "Leak Testing",
      "Dimensional Inspection",
      "Product Validation",
      "Performance verification",
      "Pressure Testing",
    ],
    image: "/images/testinggg.webp",
  },
  {
    title: "Collaborative Innovation",
    icon: <Globe2 className="h-6 w-6" />,
    points: [
      "We collaborate closely with OEMs, Distributors, and aftermarket customers to develop products that meet specific technical, quality and performance ",
      "Customized product development based on customer drawings, samples, and technical specifications, ensuring reliable and application specific soloutions. ",
    ],
    image: "/images/endddd.webp",
  },
  {
    title: "Impact & Value",
    subtitle: "By anchoring manufacturing in robust R&D, MML delivers: ",
    icon: <TrendingUp className="h-6 w-6" />,
    points: [
      "Faster Product Development",
      "Reduced Development Lead time",
      "Improved manufacturing efficiency",
      "customer specific engineering soloutions",
      "Reliable Product Performance",
    ],
    image: "/images/IMPACT.webp",
  },
];

const SecondPage = () => {
  const [loadedImages, setLoadedImages] = useState({});

  const handleImageLoad = (index) => {
    setLoadedImages((prev) => ({ ...prev, [index]: true }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Sections */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="space-y-16">
          {sectionData.map((section, index) => (
            <div
              key={index}
              className={`bg-white border border-gray-200 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              } flex flex-col md:flex-row items-center gap-8`}
            >
              {/* Content */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center">
                    {section.icon}
                  </div>
                  <h3 className=" text-xl md:text-2xl font-bold text-gray-900">
                    {section.title}
                  </h3>
                </div>
                {section.subtitle && (
                  <h3 className=" text-xl md:text-lg font-bold text-gray-900">
                    {section.subtitle}
                  </h3>
                )}

                <div className="space-y-3">
                  {section.points.map((point, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700 leading-relaxed">{point}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image */}
              <div className="flex-1">
                <img
                  src={encodeURI(section.image)}
                  alt={section.title}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => handleImageLoad(index)}
                  className={`w-full h-80 object-contain rounded-xl transition-opacity duration-300 ${
                    loadedImages[index] ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-lg py-8">
          {" "}
          Monto Motors Ltd.'s Research & Development team continuously enhance
          product design manufacturing processes, and quality standards to deliver
          reliable, high performance automotive components for OEM and aftermarket
          customers.
        </p>
      </div>
    </div>
  );
};

export default SecondPage;