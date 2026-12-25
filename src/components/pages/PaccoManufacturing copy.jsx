import React, { useState, useEffect } from "react";

import {
  Wrench,
  Factory,
  Settings,
  Cpu,
  Layers,
  Zap,
  Boxes,
  Workflow,
  Globe2,
  Headphones,
  History,
  TrendingUp,
  FlaskConical,
  BadgeCheck,
} from "lucide-react";

import ManufacturingProcess from "./ManufacturingProcess";

const sectionData = [
  {
    title: "Design and Tool Engineering",
    icon: <Wrench className="h-6 w-6" />,
    points: [
      "In-house CAD, EDM, CNC vertical mills, universal milling, and precision jig-fixture manufacturing.",
      "Advanced CAD/CAM software for product design, 3D modeling, tool development, and CNC programming.",
      "Advanced imported lab equipment for tool verification and repair.",
    ],
    image: "/images/designtools.webp",
  },
  {
    title: "Die Casting & Moulding",
    icon: <Factory className="h-6 w-6" />,
    points: [
      "High Pressure die casting machines manufacture precision zinc and aluminium automotive components with excellent dimensional accuracy and surface finish.",
      "Nylon and rubber moulding for float chambers, diaphragms, and seals.",
    ],
    image: "/images/diemodeling.webp",
  },
  {
    title: "Machining",
    icon: <Settings className="h-6 w-6" />,
    points: [
      "Special machines for reaming, boring, drilling, and tapping dedicated to carburettor and throttle bodies.",
      "CNC vertical milling centers for high-precision features.",
      "Swiss-type multi-spindle automatics and CNC turning centers for jets, needles, valves, and atomizers.",
    ],
    image: "/images/machine.webp",
  },
  {
    title: "Press Shop",
    icon: <Cpu className="h-6 w-6" />,
    points: [
      "Power presses manufacture precision sheet metal components, including floats, brackets, levers, and stamped parts.",
      "Manufacturing of fabricated sheet metal components TIG, MIG, projection, and spot welding for robust subassemblies.",
    ],
    image: "/images/pressshop.webp",
  },
  {
    title: "Assembly & Testing",
    icon: <Zap className="h-6 w-6" />,
    points: [
      "Semi-automatic assembly lines with torque-controlled tightening.",
      "Flow bench testing and leak testing ensure optimum performance, reliability, and fuel efficiency.",
      "Every critical product undergoes rigorous functional and performance testing before final dispatch to ensure compliance with quality standards.",
    ],
    image: "/images/assembly.jpeg",
  },
  {
    title: "Quality Control & R&D",
    icon: <Layers className="h-6 w-6" />,
    points: [
      "ISO 9001:2015 certified Quality Management System aligned with global automotive standards and IATF requirements.",
      "Dedicated research staff utilizing statistical process control, root-cause analysis, and continuous improvement.",
      "Dedicated calibration laboratory equipped with precision measuring instruments, for accurate inspection and calibration.",
      "Support for domestic and global buyers, suppliers, and aftermarket customers.",
    ],
    image: "/images/qualityrnd.webp",
  },
  {
    title: "Testing & Validation",
    icon: <FlaskConical className="h-6 w-6" />,
    points: [
      "Comprehensive component testing for dimensional accuracy, functionality, leakage, and performance.",
      "Precision inspection and validation using advanced testing and measurement equipment.",
      "Testing protocols support reliable product performance and compliance with customer requirements.",
    ],
    image: "/images/testingvalidation.jpeg",
  },
  {
    title: "Quality Assurance",
    icon: <BadgeCheck className="h-6 w-6" />,
    points: [
      "Advanced quality inspection systems ensure consistent dimensional accuracy and product conformity.",
      "Profile and precision measurement equipment support detailed component verification.",
      "Continuous monitoring, inspection records, and process controls strengthen overall product quality.",
    ],
    image: "/images/qualitycontrol.webp",
  },
];

const stats = [
  {
    icon: <History className="h-7 w-7" />,
    number: <span className="font-sans">60+</span>,
    label: "Years of Experience",
  },
  {
    icon: <Workflow className="h-7 w-7" />,
    number: <span className="font-sans">10+</span>,
    label: "Production Lines",
  },
  {
    icon: <Boxes className="h-7 w-7" />,
    number: <span className="font-sans">1000+</span>,
    label: "Components Manufactured",
  },
  {
    icon: <Globe2 className="h-7 w-7" />,
    number: <span className="font-sans">25+</span>,
    label: "Export Countries",
  },
  {
    icon: <Headphones className="h-7 w-7" />,
    number: <span className="font-sans">24/7</span>,
    label: "Dedicated Engineering Support",
  },
];

const PaccoManufacturing = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [loadedImages, setLoadedImages] = useState({});

  const handleImageLoad = (index) => {
    setLoadedImages((prev) => ({ ...prev, [index]: true }));
  };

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
            Integrated{" "}
            <span className="text-[#1E3A8A]">
              Manufacturing Excellence.
            </span>
          </h1>

          <p className="text-md md:text-xl text-gray-600 max-w-4xl mx-auto mb-10 leading-relaxed">
            Monto Motors LTD.'s integrated manufacturing facility
            combines advanced machinery, in-house tooling capabilities, and
            stringent quality control systems of manufacture precision fuel
            management and automotive components for OEM and aftermarket
            applications.
          </p>

          {/* Manufacturing Statistics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 text-center flex flex-col items-center justify-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 text-blue-600 rounded-full mb-3">
                  {stat.icon}
                </div>

                <div className="text-xl md:text-2xl font-bold text-gray-900 mb-1">
                  {stat.number}
                </div>

                <div className="text-gray-600 font-medium text-xs md:text-sm leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Core Capabilities Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
            End-to-End Production Workflow
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From raw material to finished assembly, every stage of
            manufacturing is designed to ensure consistency, quality,
            efficiency, and complete traceability.
          </p>
        </div>

        {/* Manufacturing Process Grid */}
        <div className="space-y-16">
          {sectionData.map((section, index) => (
            <div
              key={index}
              className={`bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300 ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              } flex flex-col md:flex-row items-center gap-8`}
            >
              {/* Content */}
              <div className="flex-1 w-full space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center flex-shrink-0">
                    {section.icon}
                  </div>

                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                      {section.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-3">
                  {section.points.map((point, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>

                      <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image */}
              <div className="flex-1 w-full">
                <img
                  src={encodeURI(section.image)}
                  alt={section.title}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => handleImageLoad(index)}
                  className={`w-full h-64 sm:h-72 md:h-80 object-cover rounded-xl shadow-lg transition-opacity duration-300 ${
                    loadedImages[index] ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <ManufacturingProcess />
    </div>
  );
};

export default PaccoManufacturing;