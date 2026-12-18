import React from "react";
import {Cog,Wrench,Fuel,Gauge,Flame,Binary,Layers,ShieldCheck,} from "lucide-react";


const rowOneItems = [
  {
    id: "01",
    title: "Carburetors",
    spec: "OEM Fleet Standard",
    desc: "Precision calibrated complete carburetor assemblies for standard two-wheelers, three-wheelers, and stationary industrial engines.",
    icon: <Cog className="w-5 h-5 text-blue-900" />,
  },
  {
    id: "02",
    title: "Carburetors Repair Kits",
    spec: "Precision Overhaul",
    desc: "Comprehensive rebuild packs with calibrated jets, float needles, fuel diaphragms, and precision-cut sealing gaskets.",
    icon: <Wrench className="w-5 h-5 text-blue-900" />,
  },
  {
    id: "03",
    title: "Fuel Pump (Mechanical & Electronic)",
    spec: "Dual Tech Systems",
    desc: "High-pressure mechanical diaphragm fuel pumps alongside advanced electronic fuel delivery assemblies.",
    icon: <Fuel className="w-5 h-5 text-blue-900" />,
  },
  {
    id: "04",
    title: "Throttle Body (Th. Body)",
    spec: "EFI Airflow Module",
    desc: "Machined throttle body housings calibrated for optimum air intake control and electronic engine response.",
    icon: <Gauge className="w-5 h-5 text-blue-900" />,
  },
];

const rowTwoItems = [
  {
    id: "05",
    title: "Zinc & Al. Die Cast Components",
    spec: "Zero-Porosity Castings",
    desc: "High-integrity aluminum and zinc pressure die cast enclosures with zero porosity and tight wall tolerances.",
    icon: <Flame className="w-5 h-5 text-blue-900" />,
  },
  {
    id: "06",
    title: "Precision Turned Components",
    spec: "Micron Tolerances",
    desc: "Multi-axis CNC and high-speed SPM turned engineering parts manufactured with automotive grade brass and steel.",
    icon: <Binary className="w-5 h-5 text-blue-900" />,
  },
  {
    id: "07",
    title: "Sheet Metal Components",
    spec: "Heavy Press Shop",
    desc: "High-tonnage stamping, deep-drawn formed profiles, and structurally reinforced sheet metal brackets.",
    icon: <Layers className="w-5 h-5 text-blue-900" />,
  },
];

const FivePage = () => {
  return (
    <section className="bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-3 border border-blue-200">
            <ShieldCheck className="w-4 h-4 text-blue-800" />
            Manufacturing Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Product <span className="text-blue-900">Portfolio</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Engineered precision auto parts manufactured under rigorous quality systems.
          </p>
        </div>

        <div className="space-y-6">
          {/* Row 1: 4 Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {rowOneItems.map((item) => (
              <div
                key={item.id}
                className="relative bg-white border-2 border-slate-200/90 hover:border-blue-400 rounded-2xl p-5 shadow-xs flex flex-col justify-between transition-colors duration-200 overflow-hidden"
              >
                {/* Top Subtle Border Accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-700 via-blue-900 to-indigo-800" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="text-[10px] font-mono font-bold tracking-wider text-blue-950 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
                      ITEM {item.id}
                    </span>
                  </div>

                  <span className="inline-block text-[10px] font-bold text-blue-800 uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded mb-2 border border-slate-200">
                    {item.spec}
                  </span>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2 text-[11px] font-medium text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>OE Standard Certified</span>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: 3 Cards Centered on Large Screens */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto gap-5">
            {rowTwoItems.map((item) => (
              <div
                key={item.id}
                className="relative bg-white border-2 border-slate-200/90 hover:border-blue-400 rounded-2xl p-5 shadow-xs flex flex-col justify-between transition-colors duration-200 overflow-hidden"
              >
                {/* Top Subtle Border Accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-700 via-blue-900 to-indigo-800" />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="text-[10px] font-mono font-bold tracking-wider text-blue-950 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
                      ITEM {item.id}
                    </span>
                  </div>

                  <span className="inline-block text-[10px] font-bold text-blue-800 uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded mb-2 border border-slate-200">
                    {item.spec}
                  </span>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2 text-[11px] font-medium text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>OE Standard Certified</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FivePage;