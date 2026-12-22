import React from "react";
import {
  Award,
  ShieldCheck,
  Globe2,
  History,
  Factory,
  Users,
  Building2,
  MapPin,
  CheckCircle2,
  Sparkles,
  ExternalLink,
} from "lucide-react";

// 1. Five Trust Pillars Highlighted on Paper
const trustHighlights = [
  {
    icon: <Award className="w-6 h-6 text-blue-600" />,
    title: "ISO Certification",
    subtitle: "ISO 9001:2015 & IATF Roadmap",
    desc: "Rigorous quality management systems guaranteeing zero-defect PPM benchmarks.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
    title: "OEM Manufacturing Experience",
    subtitle: "Tier-1 Auto Supplier",
    desc: "Decades of delivering precision fuel injection and engine components directly to OEM assembly lines.",
  },
  {
    icon: <Globe2 className="w-6 h-6 text-indigo-600" />,
    title: "Export Markets",
    subtitle: "25+ Global Destinations",
    desc: "Seamless international supply chain across North America, Europe, MENA, and SE Asia.",
  },
  {
    icon: <History className="w-6 h-6 text-amber-600" />,
    title: "Years of Industry Experience",
    subtitle: "60+ Years Engineering Legacy",
    desc: "Established heritage since 1997 with multi-generational technical expertise in powertrain solutions.",
  },
  {
    icon: <Factory className="w-6 h-6 text-sky-600" />,
    title: "In-House Manufacturing",
    subtitle: "100% Vertically Integrated",
    desc: "From CAD tool-room, die-casting, CNC machining, to dyno engine testing under one roof.",
  },
];

// 2. Visual Presentation Images Highlighted on Paper
const facilityVisuals = [
  {
    tag: "Production Facility",
    title: "Manufacturing Facility",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    desc: "Equipped with high-tonnage HPDC and automated CNC lines.",
  },
  {
    tag: "Headquarters",
    title: "Corporate Office",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    desc: "Corporate management and global client relation chambers.",
  },
  {
    tag: "Visitor Lobby",
    title: "Reception Area",
    image:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80",
    desc: "Welcoming international delegates and OEM audit teams.",
  },
  {
    tag: "Technical Experts",
    title: "Engineering Team",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    desc: "Dedicated CAD/CAM specialists and metrology inspectors.",
  },
  {
    tag: "Industrial Complex",
    title: "Factory Exterior",
    image:
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=800&q=80",
    desc: "Modern automotive manufacturing plant infrastructure.",
  },
];

const TrustSection = () => {
  return (
    <section className="bg-slate-50/70 py-12 md:py-16 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
        
          <h2 className="text-3xl sm:text-4xl md:text-4xl font-black text-slate-900 tracking-tight">
         <span className="text-[#1E3A8A]">Trust Monto Motors</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Delivering precision automotive manufacturing through proven quality systems, decades of tier-1 experience, and complete in-house capabilities.
          </p>
        </div>

        {/* 1. Dedicated Trust Pillars (5-Column Responsive Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5 mb-16">
          {trustHighlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs hover:shadow-lg hover:border-blue-400 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4 shadow-inner">
                  {item.icon}
                </div>
                <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider block mb-1">
                  {item.subtitle}
                </span>
                <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
                <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                <span>Verified Benchmark</span>
              </div>
            </div>
          ))}
        </div>

        {/* 2. Visual Presentation Section (Customer Confidence Booster) */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 md:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block">
                Visual Infrastructure Tour
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                State-of-the-Art Plant & Facilities
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md">
              Complete transparency across our operational floors, engineering labs, and corporate offices to build customer confidence.
            </p>
          </div>

          {/* Visual Presentation Grid + Location Map Integration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Visual Facility Images */}
            {facilityVisuals.map((item, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-xs hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-56 sm:h-64 overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
                </div>

                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-950/80 backdrop-blur-md text-white px-2.5 py-1 rounded-md border border-white/20">
                    {item.tag}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h4 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-1">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

            {/* 6th Card: Location on MAP (As requested on Paper) */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-xs flex flex-col justify-between">
              <div className="relative h-56 sm:h-64 w-full">
                <iframe loading="lazy" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.7471918481706!2d77.27745108125376!3d28.51725291314392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce14a499a5097%3A0xc48f86628e0e0150!2sMonto%20Motors%20Limited!5e0!3m2!1sen!2sin!4v1758613236910!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Monto Motors Plant Location on Map"
                  className="w-full h-full filter saturate-150 contrast-105"
                ></iframe>
                <div className="absolute inset-0 pointer-events-none border-2 border-blue-600/30 rounded-2xl" />
              </div>

              {/* Map Footer Bar */}
              <div className="p-3.5 bg-slate-950 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Location on MAP</h4>
                    <p className="text-[10px] text-slate-400">Okhla Industrial Area, New Delhi</p>
                  </div>
                </div>
                <a
                  href="https://maps.google.com/?q=Monto+Motors+Limited+Okhla+Delhi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1"
                >
                  <span>Open</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TrustSection;