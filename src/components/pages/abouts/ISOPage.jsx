import React, { useState } from "react";

const ISOPage = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">
          ISO CERTIFICATION
        </h2>

        {/* Certificate Thumbnail */}
        <div>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="block cursor-pointer focus:outline-none"
          >
            <div className="w-32 h-44 md:w-60 md:h-80 bg-white rounded-lg shadow-lg border overflow-hidden flex items-center justify-center">
              <img loading="lazy" decoding="async"
                src="/images/fm.webp"
                alt="ISO Certificate"
                className="w-full h-full object-contain"
              />
            </div>
          </button>
        </div>

        {/* Fullscreen Popup */}
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            onClick={() => setIsOpen(false)}
          >
            <div
              className="relative max-w-4xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="absolute -top-4 -right-4 w-10 h-10 bg-white text-black rounded-full text-2xl font-bold shadow-lg hover:bg-gray-200 transition"
                aria-label="Close"
              >
                ×
              </button>

              {/* Full Certificate */}
              <img loading="lazy" decoding="async"
                src="/images/fm.webp"
                alt="ISO Certificate"
                className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl border-4 border-white"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ISOPage;