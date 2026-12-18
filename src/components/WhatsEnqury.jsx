import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const WhatsEnqury = () => {
  return (
    <a
      href="https://wa.me/+919958585885"
      className="fixed bottom-6 right-4 bg-green-500 text-white px-3 py-3 rounded-full shadow-lg flex items-center space-x-2 hover:bg-green-600 transition duration-300 z-50 hover:shadow-xl transform hover:-translate-y-0.5"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="text-2xl sm:text-3xl" />
    </a>
  );
};

export default WhatsEnqury;
