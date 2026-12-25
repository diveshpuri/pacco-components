import React, { useState, useEffect } from "react";
import {
  Wrench,
  Factory,
  Settings,
  Cpu,
  Layers,
  Zap,
  Droplet,
  Award,
  Users,
  Clock,
} from "lucide-react";
import Manufacturingtest from "../Manufacturingtest";

 

const stats = [
  {
    icon: <Factory className="h-8 w-8" />,
    number: <span className="font-sans">60+</span>,
    label: "Years Work Experience",
  },
  {
    icon: <Users className="h-8 w-8" />,
    number: <span className="font-sans">50+</span>,
    label: "Global Clients",
  },
  {
    icon: <Award className="h-8 w-8" />,
    number: <span className="font-sans">99.5%</span>,
    label: "Quality Rate",
  },
  {
    icon: <Clock className="h-8 w-8" />,
    number: <span className="font-sans">24/7</span>,
    label: "Support",
  },
];

const Manufacturingtesting = () => {
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSection((prev) => (prev + 1) % sectionData.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="">
        <div className="max-w-7xl mx-auto px-6 py-14 text-center">
          <h1 className="text-2xl md:text-6xl font-bold text-gray-900 mb-4 leading-tight">
            <span className="block text-blue-600"> Testing</span>
          </h1>

          <p className="  text-md md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            MML’s   Testing division combines state-of-the-art
            production facilities with rigorous validation protocols to deliver
            fuel- and engine-management components that meet the most exacting
            performance and reliability standards.
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-blue-100 text-blue-600 rounded-full mb-3">
                  {stat.icon}
                </div>
                <div className="text-xl md:text-2xl font-bold text-gray-900">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Core Capabilities Section */}
      <div className="max-w-7xl mx-auto px-6  ">
 

        {/* Manufacturing Process Grid */}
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
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {section.title}
                    </h3>
                  </div>
                </div>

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
                <img loading="lazy" decoding="async"
                  src={section.image}
                  alt={section.title}
                  className="w-full h-80 object-cover rounded-xl shadow-lg"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <Manufacturingtest />
    </div>
  );
};

export default Manufacturingtesting;
