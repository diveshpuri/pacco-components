import React, { useState, useEffect } from "react";
import {
  Wrench,
  Factory,
  Settings,
  Users,
  Award,
  Clock,
  Lightbulb,
  Cog,
  FlaskConical,
} from "lucide-react";

const sectionData = [
  {
    title: "Conceptual Design & Simulation",
    icon: <Wrench className="h-6 w-6" />,
    points: [
      <>
       Product Design and Development
      </>,
      <>
       CAD Modelling
      </>,
      <>
       Engineering Drawings
      </>,
      <>
       Tool Design
      </>,
      <>
       Prototype Development
      </>,
    ],
    image:
      "/images/Conceptual.jpeg",
  },
  {
    title: "Rapid Prototyping & Tooling",
    icon: <Factory className="h-6 w-6" />,
    points: [
      "Our in house tool room is equipped with EDM, CNC machining & Precision tooling facilities for developing dies,moulds,jigs,fixtures and prototype components.",
      "Prototype components are evaluated through Dimenisional inspection, functional testing and manufacturing feasibility before product release.",
    ],
    image:
      "/images/Prototyping.jpeg",
  },
   
];

const stats = [
  {
    icon: <Lightbulb className="h-7 w-7" />,
    title: "New Product Development",
    description:
      "Designing and developing innovative automotive components and fuel management solutions.",
  },
  {
    icon: <Cog className="h-7 w-7" />,
    title: "In-House Tool Room",
    description:
      "Precision tooling, mould development, and manufacturing support under one roof.",
  },
  {
    icon: <FlaskConical className="h-7 w-7" />,
    title: "Prototype Development",
    description:
      "Developing and testing prototypes to validate designs before production.",
  },
  {
    icon: <Users className="h-7 w-7" />,
    title: "OEM Engineering Support",
    description:
      "Providing customized engineering solutions to meet OEM requirements.",
  },
];

const certifications = [
  <span key="1" className="font-sans">
    ISO 9001:2015
  </span>,
  <span key="2" className="font-sans">
    ISO 14001:2015
  </span>,
  <span key="3" className="font-sans">
    OHSAS 18001:2007
  </span>,
  <span key="4" className="font-sans">
    IATF 16949:2016
  </span>,
];

const Rnd = () => {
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
      <div>
        <div className="max-w-7xl mx-auto px-6 py-14 text-center">
          <h1 className="text-2xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Monto Motors Ltd.
            <span className="block text-blue-600">
              Research & Development Excellence
            </span>
          </h1>

          <p className="text-md md:text-xl text-gray-600 max-w-5xl mx-auto mb-10">
            Monto Motors Ltd. R&D team focuses on designing, developing and
            improving fuel management systems and precision automotive
            components. Supported by in-house engineering, tooling, testing
            and manufacturing capabilities, we deliver reliable solutions
            for OEM and aftermarket applications.
          </p>

          {/* R&D Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group text-left bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-blue-50 text-blue-600 rounded-xl mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  {stat.icon}
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {stat.title}
                </h3>

                <p className="text-sm md:text-sm text-gray-600 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Core Capabilities Section */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="text-center mb-16">
          <h2 className="text-xl md:text-4xl font-bold text-gray-900 mb-4">
            Core R&D Capabilities
          </h2>

          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive product development supported by experienced engineers, in house tooling, prototype development, testing and continuous process improvement.
          </p>
        </div>

        {/* R&D Process Grid */}
        <div className="space-y-16">
          {sectionData.map((section, index) => (
            <div
              key={index}
              className={`bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300 ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              } flex flex-col md:flex-row items-center gap-8`}
            >
              {/* Content */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="md:w-12 md:h-12 w-10 h-10 flex-shrink-0 bg-blue-600 text-white rounded-xl flex items-center justify-center">
                    {section.icon}
                  </div>

                  <div>
                    <h3 className="text-lg md:text-2xl font-bold text-gray-900">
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
              <div className="flex-1 w-full">
                <img
                  src={section.image}
                  alt={section.title}
                  loading="lazy"
                  className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rnd;