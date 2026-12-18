import React, { useState } from "react";
import { History, Factory, Fuel, CheckCircle2 } from "lucide-react";

const FourthPage = () => {
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      year: "1964",
      phase: "Phase 01",
      title: "Beginning of the PACCO Legacy",
      description:
        "Laying the foundation of industrial automotive components, engineering standard parts that set the benchmark in India.",
      icon: History,
      highlight: "Inception & Tooling",
    },
    {
      year: "1997",
      phase: "Phase 02",
      title: "Establishment of Monto Motors Ltd.",
      description:
        "Scaling manufacturing infrastructure to mass automotive production, modernizing assembly plants and expanding footprints.",
      icon: Factory,
      highlight: "Industrial Scale-up",
    },
    {
      year: "2025",
      phase: "Phase 03",
      title: "Fuel Management Division",
      description:
        "Evolution into modern precision fuel injection and management under the PACCO & KPACCO banners for modern emission standards.",
      icon: Fuel,
      highlight: "Next-Gen Precision",
    },
  ];

  return (
    <section className="bg-[#FAFBFD] py-10 lg:py-14 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* ================= HEADER ================= */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1B6392] bg-[#1B6392]/10 px-3.5 py-1.5 rounded-full mb-4">
            The Growth Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Over 6 Decades of Progress
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Follow our path from early precision tooling to advanced automotive fuel technologies.
          </p>
        </div>

        {/* ================= CONTINUOUS JOURNEY TRACK ================= */}
        <div className="relative">
          
          {/* Desktop Central Running Highway Line */}
          <div className="hidden lg:block absolute top-[28px] left-[15%] right-[15%] h-[3px] bg-slate-200">
            {/* Filled Progress Indicator (up to active step) */}
            <div
              className="h-full bg-[#1B6392] transition-all duration-700 ease-out"
              style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isPassed = index <= activeStep;
              const isCurrent = index === activeStep;

              return (
                <div
                  key={step.year}
                  onClick={() => setActiveStep(index)}
                  className="cursor-pointer group flex flex-col items-start lg:items-center text-left lg:text-center relative"
                >
                  {/* Mobile Vertical Spine */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden absolute left-[27px] top-[56px] bottom-[-48px] w-[2px] bg-slate-200" />
                  )}

                  {/* Checkpoint / Node */}
                  <div className="relative z-10 flex items-center justify-center mb-6">
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center border-4 transition-all duration-300 ${
                        isCurrent
                          ? "bg-[#1B6392] border-sky-100 text-white shadow-xl shadow-[#1B6392]/25 scale-110 ring-4 ring-[#1B6392]/10"
                          : isPassed
                          ? "bg-[#1B6392] border-white text-white shadow-md"
                          : "bg-white border-slate-200 text-slate-400 group-hover:border-[#1B6392]/40"
                      }`}
                    >
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>

                    {/* Step tag on mobile right side */}
                    <div className="lg:hidden ml-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {step.phase}
                      </span>
                      <p className="text-2xl font-black text-slate-900 leading-none">
                        {step.year}
                      </p>
                    </div>
                  </div>

                  {/* Desktop Year & Phase */}
                  <div className="hidden lg:block mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      {step.phase}
                    </span>
                    <span
                      className={`text-3xl font-black tracking-tight transition-colors duration-300 ${
                        isCurrent
                          ? "text-[#1B6392]"
                          : "text-slate-800 group-hover:text-[#1B6392]"
                      }`}
                    >
                      {step.year}
                    </span>
                  </div>

                  {/* Milestone Card / Text Content */}
                  <div className="pl-16 lg:pl-0 mt-1 max-w-sm">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {step.description}
                    </p>

                    {/* Milestone pill */}
                    <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#1B6392] bg-white border border-slate-200/80 px-2.5 py-1 rounded-md shadow-2xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1B6392]" />
                      <span>{step.highlight}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
 

      </div>
    </section>
  );
};

export default FourthPage;