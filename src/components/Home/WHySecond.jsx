import React, { useState } from "react";

const features = [
  {
    title: "Decades of Proven Expertise",
    image: "/images/1974.webp",
    points: [
      "Mr. Chand Mehta's experience 60+ years in niche. MML Founded in 1997",
      "Our Experience and cost-effective manufacturing set us apart.",
      "On-target pricing with uncompromised quality",
      "Trusted by clients, distributors, and global business partners.",
    ],
  },
  {
    title: "Fully Integrated Manufacturing",
    image: "/images/2.webp",
    points: [
      "From tool design to final assembly, MML India controls every production step.",
      "Proprietary tool room with CAD, EDM, and CNC for rapid die and jig development",
      "Die-casting, CNC machining, Swiss turning, and power presses under one roof",
    ],
  },
  {
    title: "Rigorous Quality & Certifications",
    image: "/images/isoo.webp",
    points: [
      "An ISO 9001:2015 Certified Company",
      "Zero-defect manufacturing culture with advanced metrology and SPC-driven control charts",
    ],
  },
  {
    title: "R&D & Customization",
    image: "/images/6.webp",
    points: [
      "Specialized R&D wing collaborates with clients",
      "Expertise spans prototype throttle bodies to bespoke designs",
      "Adapting to new emission norms for compliant solutions",
    ],
  },
  {
    title: "End-to-End Supply & Support",
    image: "/images/3.webp",
    points: [
      "Turnkey tooling, casting, machining, assembly & testing",
      "Flow bench & leak tester ensuring OEM specifications",
      "Single-source accountability throughout production",
    ],
  },
];

// Single Feature Card with Skeleton Loader
const FeatureCard = ({ item, isFullWidth = false }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={`bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md flex flex-col md:flex-row ${
        isFullWidth ? "max-w-4xl w-full" : ""
      }`}
    >
      {/* Image Container with Shimmer Skeleton */}
      <div className="relative md:w-[38%] min-h-[260px] md:min-h-[280px] bg-slate-100 flex items-center justify-center overflow-hidden">
        {!isLoaded && (
          <div className="absolute inset-0 bg-slate-200 animate-pulse" />
        )}

        <img
          src={item.image}
          alt={`${item.title} - Monto Motors Ltd`}
          loading="lazy"
          decoding="async"
          width="400"
          height="300"
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover transition-opacity duration-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* Content */}
      <div className="md:w-[62%] p-6 flex flex-col justify-center">
        <h3 className="text-lg md:text-2xl font-bold text-gray-800 mb-4">
          {item.title}
        </h3>

        <ul className="space-y-3 text-gray-700 leading-relaxed">
          {item.points.map((point, idx) => (
            <li key={idx} className="flex items-start">
              <span className="text-[#233f8f] mr-3 font-bold select-none">•</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const WhySecond = () => {
  return (
    <section aria-labelledby="why-choose-mml" className="bg-[#f3f3f3] py-12 px-4 md:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading (H2 for standard SEO structure) */}
        <h2
          id="why-choose-mml"
          className="text-[#233f8f] text-xl md:text-start text-center md:text-5xl font-bold uppercase mb-12 tracking-tight"
        >
          WHY CHOOSE MONTO MOTORS LTD. INDIA
        </h2>

        {/* Top 4 Cards Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {features.slice(0, 4).map((item, index) => (
            <FeatureCard key={index} item={item} />
          ))}
        </div>

        {/* Bottom Center Card */}
        <div className="flex justify-center mt-8">
          <FeatureCard item={features[4]} isFullWidth />
        </div>
      </div>
    </section>
  );
};

export default WhySecond;