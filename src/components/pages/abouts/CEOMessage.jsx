
import React from "react";
import {
  ShieldCheck,
  Quote,
  Award,
  Target,
  Handshake,
} from "lucide-react";

const values = [
  {
    icon: <Award className="w-5 h-5 text-blue-900" />,
    title: "Quality Excellence",
    desc: "Maintaining high-quality standards in every component we deliver.",
  },
  {
    icon: <Target className="w-5 h-5 text-blue-900" />,
    title: "Continuous Improvement",
    desc: "Driving innovation and improving our engineering capabilities.",
  },
  {
    icon: <Handshake className="w-5 h-5 text-blue-900" />,
    title: "Building Trust",
    desc: "Developing long-term relationships with customers and partners.",
  },
];

const CEOMessage = () => {
  return (
    <section className="relative bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-3 border border-blue-200">
            <ShieldCheck className="w-4 h-4 text-blue-800" />
            Leadership & Vision
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Message from Our{" "}
            <span className="text-blue-900">CEO</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base mt-3">
            A vision built on innovation, engineering excellence and lasting relationships.
          </p>
        </div>

        {/* CEO Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">

          {/* CEO Image */}
          <div className="lg:col-span-4">
            <div className="relative h-full min-h-[420px] bg-white border-2 border-slate-200/90 rounded-2xl shadow-sm overflow-hidden">

              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-700 via-blue-900 to-indigo-800 z-10" />

              <img loading="lazy" decoding="async"
                src="/images/Dinesh Tandon.jpeg"
                alt="Dinesh Tandon - CEO of Monto Motors Limited"
                className="w-full h-full min-h-[420px] object-cover object-top"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block text-[10px] font-bold text-blue-950 uppercase tracking-wider bg-blue-100 px-3 py-1 rounded mb-3">
                  Our Leadership
                </span>

                <h3 className="text-2xl font-extrabold text-white">
                  Dinesh Tandon
                </h3>

                <p className="text-sm text-slate-200 mt-1 font-medium">
                  Chief Executive Officer
                </p>

                <p className="text-xs text-slate-300 mt-1">
                  Monto Motors Limited
                </p>
              </div>
            </div>
          </div>

          {/* Written Message */}
          <div className="lg:col-span-8">
            <div className="relative h-full bg-white border-2 border-slate-200/90 hover:border-blue-300 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm transition-colors duration-200 overflow-hidden">

              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-700 via-blue-900 to-indigo-800" />

              <div className="flex items-center gap-3 mb-7">
                <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center">
                  <Quote className="w-5 h-5 text-blue-900" />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    CEO's Message
                  </h3>
                  <p className="text-xs text-blue-800 font-semibold uppercase tracking-wider mt-0.5">
                    A Commitment to Excellence
                  </p>
                </div>
              </div>

              <div className="space-y-5 text-sm sm:text-[15px] text-slate-600 leading-7">

                <p>
                  At <strong className="text-slate-900">Monto Motors</strong>,
                  we are committed to delivering quality automotive components
                  through innovation, engineering excellence, and continuous improvement.
                </p>

                <p>
                  Our focus is to provide reliable products, maintain high-quality
                  standards, and build long-term relationships with our customers
                  and business partners.
                </p>

                <p>
                  With the support of our dedicated team and strong manufacturing
                  capabilities, we aim to continuously improve, explore new
                  opportunities, and expand our presence in global markets.
                </p>

                <p>
                  We believe in growing together through{" "}
                  <strong className="text-slate-900">
                    trust, quality, and commitment.
                  </strong>
                </p>

              </div>

              {/* Signature */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <p className="text-base font-extrabold text-slate-900">
                  Dinesh Tandon
                </p>
                <p className="text-xs font-semibold text-blue-900 uppercase tracking-wider mt-1">
                  CEO – Monto Motors Limited
                </p>
              </div>

            </div>
          </div>
        </div>

       

        
      </div>
      {/* Closing Message */}
      <div className="max-w-6xl container mx-auto mt-8 bg-blue-950 rounded-2xl p-4 sm:p-4 text-center shadow-sm">
           

          <p className="text-lg sm:text-xl font-semibold text-white leading-relaxed">
            "Thank you for being a part of the Monto Motors journey."
          </p>

          <div className="w-12 h-1 bg-blue-400 rounded-full mx-auto mt-2" />

          <p className="text-xs font-bold text-blue-200 uppercase tracking-widest mt-2">
            Dinesh Tandon · CEO
          </p>
        </div>

    </section>
  );
};

export default CEOMessage;
