import React from "react";
import {
  DraftingCompass,
  Hammer,
  Flame,
  Cog,
  Shapes,
  Layers,
  Combine,
  ClipboardCheck,
  PackageCheck,
  Truck,
  ChevronRight,
} from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Design",
    subtitle: "CAD / CAM Drafting",
    icon: <DraftingCompass className="w-5 h-5" />,
  },
  {
    step: "02",
    title: "Tool Room",
    subtitle: "Dies, Jigs & Fixtures",
    icon: <Hammer className="w-5 h-5" />,
  },
  {
    step: "03",
    title: "Die-casting",
    subtitle: "Al & Zinc casting",
    icon: <Flame className="w-5 h-5" />,
  },
  {
    step: "04",
    title: "Machining",
    subtitle: "CNC & SPM ",
    icon: <Cog className="w-5 h-5" />,
  },
  {
    step: "05",
    title: "Moulding",
    subtitle: "Plastic & Rubber Parts ",
    icon: <Shapes className="w-5 h-5" />,
  },
  {
    step: "06",
    title: "Press Shop",
    subtitle: "Sheet Metal & Fabricated Parts",
    icon: <Layers className="w-5 h-5" />,
  },
  {
    step: "07",
    title: "Assembly",
    subtitle: "Semi-Automated Lines",
    icon: <Combine className="w-5 h-5" />,
  },
  {
    step: "08",
    title: "Testing",
    subtitle: "Flow testing & Engine hot testing",
    icon: <ClipboardCheck className="w-5 h-5" />,
  },
  {
    step: "09",
    title: "Packing",
    subtitle: "Standard as per customer speficified",
    icon: <PackageCheck className="w-5 h-5" />,
  },
  {
    step: "10",
    title: "Dispatch",
    subtitle: "Globally ",
    icon: <Truck className="w-5 h-5" />,
  },
];

const ManufacturingProcess = () => {
  return (
    <section className="bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 border-y border-slate-200">
      <div className="max-w-8xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider border border-blue-200 mb-3">
            Production Line Architecture
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            End-to-End{" "}
            <span className="text-[#1E3A8A]">Manufacturing Workflow</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base mt-2 max-w-2xl mx-auto">
            From raw material blueprint to final dispatch, following a
            sequential and standardized process flow.
          </p>
        </div>

        {/* Desktop / Tablet Stepper Track (Horizontal Snake/Grid Pipeline) */}
        <div className="relative">
          {/* Main 10 Step Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-10 gap-3 lg:gap-2 relative">
            {steps.map((item, idx) => {
              const isLast = idx === steps.length - 1;
              return (
                <div key={item.step} className="relative flex flex-col group">
                  {/* Step Connector Line (Desktop Only) */}
                  {!isLast && (
                    <div className="hidden lg:block absolute top-7 left-1/2 w-full h-[2px] bg-slate-200 z-0">
                      <div className="h-full bg-blue-600 w-0 group-hover:w-full transition-all duration-500" />
                    </div>
                  )}

                  {/* Step Card / Node */}
                  <div className="relative z-10 bg-white border border-slate-200/90 rounded-2xl p-4 flex flex-col items-center text-center shadow-xs hover:shadow-lg hover:border-blue-500 hover:-translate-y-1 transition-all duration-300 h-full">
                    {/* Stepper Node Circle with Icon */}
                    <div className="relative mb-3">
                      <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 flex items-center justify-center shadow-xs group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                        {item.icon}
                      </div>
                      <span className="absolute -top-2 -right-2 bg-slate-900 text-white font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-white">
                        {item.step}
                      </span>
                    </div>

                    {/* Step Title & Subtitle */}
                    <h3 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-tight">
                      {item.subtitle}
                    </p>

                    {/* Mobile/Tablet Arrow Indicator */}
                    {!isLast && (
                      <div className="lg:hidden mt-3 text-slate-400 flex justify-center">
                        <ChevronRight className="w-4 h-4 rotate-90 sm:rotate-0" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Continuous Flow Summary Bar */}
          <div className="mt-6 bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2 font-semibold text-slate-700">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              100% In-House Standardized Production Pipeline
            </div>
            <div className="flex items-center gap-4 text-slate-500 font-medium">
              <span>10 Synchronized Workstations</span>
              <span className="h-3 w-px bg-slate-300" />
              <span>Full Batch Traceability</span>
              <span className="h-3 w-px bg-slate-300" />
              <span className="text-blue-700 font-bold">
                Zero-Defect Target
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManufacturingProcess;