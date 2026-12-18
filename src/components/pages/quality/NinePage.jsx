import React from "react";

const benefits = [
  {
    title: "Unmatched Consistency",
    desc: "Tight tolerances maintained from raw material through final assembly.",
  },
  {
    title: "Traceable Quality",
    desc: "Full batch-level documentation and QC records for every component.",
  },
  {
    title: "Rapid Turnaround",
    desc: "Streamlined workflows reduce lead times and support agile production changes.",
  },
  {
    title: "Reliability Guarantee",
    desc: "Components validated across performance, leak, and endurance benchmarks.",
  },
];

const NinePage = () => {
  return (
    <section className="w-full bg-gray-50 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* Left Side - Image */}
          <div className="relative max-w-lg mx-auto w-full">
            <div className="absolute -top-3 -left-3 w-24 h-24 bg-blue-100 rounded-2xl" />
            <div className="absolute -bottom-3 -right-3 w-28 h-28 bg-blue-100 rounded-2xl" />

            <img
              src="https://i.pinimg.com/1200x/b8/0e/87/b80e87bd926d5fde3e93c58356bb355a.jpg"
              alt="Benefits to Customers"
              loading="lazy"
              className="relative z-10 w-full h-[320px] sm:h-[400px] lg:h-[460px] object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Right Side - Content */}
          <div>
            <div className="w-14 h-1 bg-blue-600 rounded-full mb-4" />

            <h2 className="text-2xl md:text-4xl font-bold text-blue-700 mb-5 leading-tight">
              Benefits to Customers
            </h2>

            <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-7">
              By integrating manufacturing and testing under one roof, Monto
              Motors Ltd. India ensures:
            </p>

            <div className="space-y-5">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />

                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-gray-800 leading-snug">
                      {benefit.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-1">
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default NinePage;