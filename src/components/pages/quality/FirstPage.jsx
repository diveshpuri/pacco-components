import React from "react";
import { CheckCircle2 } from "lucide-react";

const qualityPoints = [
  "Precision Measuring Instruments",
  "Inspection Equipment",
  "Calibrated Gauges",
  "Batch Traceability",
  "Years of Quality Experience",
];

const FirstPage = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div>
        <div className="max-w-7xl mx-auto px-6 md:py-20 py-14 text-center">
          <h1 className="text-2xl md:text-6xl font-bold text-gray-900 mb-4 leading-tight tracking-tight">
            Monto Motors Ltd.
            <span className="block text-[#1E3A8A]">Quality Excellence</span>
          </h1>

          <p className="text-md md:text-lg text-gray-600 max-w-4xl mx-auto mb-10 leading-relaxed">
            At Monto Motors Ltd., quality is integrated into every stage of
            manufacturing. Our advanced quality control and calibration laboratory
            ensures every component is inspected, verified, and validated to meet
            stringent OEM and international quality.
          </p>

          {/* Sirf points - Ek hi line me */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 max-w-6xl mx-auto text-gray-800">
            {qualityPoints.map((point, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0" />
                <span className="text-sm md:text-base font-semibold whitespace-nowrap">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FirstPage;