import React, { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  PhoneCall,
  MapPin,
  Download,
  FileText,
  ClipboardList,
  X,
  Send,
  Building2,
  Briefcase,
  UserCheck,
  Globe2,
  Layers,
  MessageSquareQuote,
  ShieldCheck,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const [activeForm, setActiveForm] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const initialFormData = {
    fullName: "",
    companyName: "",
    designation: "",
    email: "",
    phone: "",
    country: "",
    productRequirement: "",
    message: "",
  };

  const [formData, setFormData] = useState(initialFormData);

  // Prevent background body scroll when popup is open
  useEffect(() => {
    if (activeForm) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeForm]);

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Manufacturing", href: "/manufacturing" },
    { name: "Research & Development", href: "/rnd" },
    { name: "Contact", href: "/contact" },
  ];

  const products = [
    {
      name: "Carburetors",
      link: "/products/carburetors",
    },
    {
      name: "Carburetors Rebuilding Kit",
      link: "/products/carburetorsrebuildkit",
    },
    {
      name: "Fuel Management Systems",
      link: "/products/fuel-management",
    },
  ];

  const openForm = (type) => {
    setActiveForm(type);
    setFormData(initialFormData);
    setSubmitStatus(null);
  };

  const closeForm = () => {
    setActiveForm(null);
    setSubmitStatus(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= SUBMIT (ONLY EMAILJS) =================
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formTypeTitles = {
      catalogue: "Request Product Catalogue",
      brochure: "Request Corporate Brochure",
      rfq: "Request for Quotation (RFQ)",
    };

    const requestType = formTypeTitles[activeForm] || "General Enquiry";

    const SERVICE_ID = "service_9qgzjs8";
    const TEMPLATE_ID = "template_3vya4k7";
    const PUBLIC_KEY = "VImtE4fDQqWt2DB_K";

    const templateParams = {
      to_email: "info@paccocomponents.com",
      request_type: requestType,
      full_name: formData.fullName.trim(),
      company_name: formData.companyName.trim() || "N/A",
      designation: formData.designation.trim() || "N/A",
      from_email: formData.email.trim(),
      phone_number: formData.phone.trim(),
      country: formData.country.trim() || "N/A",
      product_requirement: formData.productRequirement.trim() || "N/A",
      message: formData.message.trim() || "N/A",
    };

    try {
      // Send Email to Company via EmailJS
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);

      setSubmitStatus("success");

      // 2 seconds baad popup close ho jayega
      setTimeout(() => {
        closeForm();
      }, 2000);
    } catch (error) {
      console.error("EmailJS Submission Error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFormTitle = () => {
    switch (activeForm) {
      case "catalogue":
        return "Request Product Catalogue";
      case "brochure":
        return "Request Corporate Brochure";
      case "rfq":
        return "Request for Quotation (RFQ)";
      default:
        return "Direct Enquiry";
    }
  };

  return (
    <>
      {/* ================= FOOTER ================= */}
      <footer className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white overflow-hidden border-t border-slate-800">
        {/* Glow Effects */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-48 sm:w-72 h-48 sm:h-72 bg-gradient-to-r from-[#EE3939] to-red-600 rounded-full mix-blend-screen filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-48 sm:w-72 h-48 sm:h-72 bg-gradient-to-r from-[#1B6392] to-blue-600 rounded-full mix-blend-screen filter blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Footer Main Content */}
        <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 md:px-8 pt-12 sm:pt-16 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
            {/* 1. Company Info */}
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#EE3939] to-red-400 bg-clip-text text-transparent">
                Monto Motors Ltd. (MML)
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Manufacturing excellence since{" "}
                <span className="font-sans font-semibold text-white">1997</span>
                . Your trusted tier-1 partner for precision fuel systems and
                engine management solutions.
              </p>

              <div className="space-y-3 pt-1 text-xs sm:text-sm">
                <div className="flex items-center text-gray-300">
                  <PhoneCall className="w-4 h-4 text-[#EE3939] mr-3 flex-shrink-0" />
                  <span className="font-sans">+91 9958585885</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Mail className="w-4 h-4 text-[#1B6392] mr-3 flex-shrink-0" />
                  <span className="break-all">info@paccocomponents.com</span>
                </div>
                <div className="flex items-start text-gray-300">
                  <MapPin className="w-4 h-4 text-emerald-400 mr-3 mt-1 flex-shrink-0" />
                  <span className="font-sans leading-snug">
                    D-33, Okhla Industrial Area, Phase-1 New Delhi-
                    <span className="font-sans"> 110020</span> (INDIA)
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Quick Links */}
            <div>
              <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-6 flex items-center">
                <div className="w-2 h-2 bg-[#EE3939] rounded-full mr-2.5"></div>
                Corporate Links
              </h4>
              <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
                {quickLinks.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-[#EE3939] transition-colors flex items-center py-0.5"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Products */}
            <div>
              <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-6 flex items-center">
                <div className="w-2 h-2 bg-[#1B6392] rounded-full mr-2.5"></div>
                Product Divisions
              </h4>
              <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
                {products.map((product, idx) => (
                  <li key={idx}>
                    <Link
                      to={product.link}
                      className="text-gray-400 hover:text-blue-400 transition-colors py-0.5 block"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Location Map */}
            <div>
              <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-6 flex items-center">
                <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2.5"></div>
                Plant & Office
              </h4>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.747189767527!2d77.27974707533122!3d28.51725297572795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce14a499a5097%3A0xc48f86628e0e0150!2sMonto%20Motors%20Limited!5e0!3m2!1sen!2sin!4v1758618166269!5m2!1sen!2sin"
                width="100%"
                height="180"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-xl shadow-md border border-slate-800 w-full"
                title="Monto Motors Location"
              ></iframe>
            </div>
          </div>

          {/* ================= ACTION BUTTONS ================= */}
          <div className="border-t border-slate-800/80 pt-6 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => openForm("catalogue")}
                className="flex items-center justify-center gap-2.5 px-4 py-3.5 sm:py-4 rounded-xl bg-[#EE3939] hover:bg-red-600 transition-all text-sm font-semibold shadow-md active:scale-98 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Request Catalogue</span>
              </button>

              <button
                type="button"
                onClick={() => openForm("brochure")}
                className="flex items-center justify-center gap-2.5 px-4 py-3.5 sm:py-4 rounded-xl bg-[#1B6392] hover:bg-blue-700 transition-all text-sm font-semibold shadow-md active:scale-98 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Request Corporate Brochure</span>
              </button>

              <button
                type="button"
                onClick={() => openForm("rfq")}
                className="sm:col-span-2 md:col-span-1 flex items-center justify-center gap-2.5 px-4 py-3.5 sm:py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 transition-all text-sm font-semibold shadow-md active:scale-98 cursor-pointer"
              >
                <ClipboardList className="w-4 h-4" />
                <span>Request for Quotation</span>
              </button>
            </div>
          </div>

          {/* ================= BOTTOM FOOTER ================= */}
          <div className="border-t border-slate-800/80 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 text-center md:text-left">
            <div>
              <p>
                &copy; <span className="font-sans">2026</span> Monto Motors Ltd.
                India. All rights reserved.
              </p>
              <p className="text-gray-500 mt-0.5">
                Precision Powertrain & Fuel Injection Systems Since{" "}
                <span className="font-sans">1997</span>
              </p>
            </div>

            <div className="flex items-center justify-center space-x-4 sm:space-x-6">
              <Link to="/" className="hover:text-[#EE3939] transition-colors">
                Privacy Policy
              </Link>
              <span className="text-slate-700">|</span>
              <Link to="/" className="hover:text-[#EE3939] transition-colors">
                Terms of Service
              </Link>
            </div>

            <p>
              Designed & Developed by{" "}
              <a
                href="https://plenarymedia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#EE3939] hover:underline font-medium"
              >
                Plenary Media Solutions
              </a>
            </p>
          </div>
        </div>

        {/* Trademark */}
        <div className="bg-black py-2.5 text-center text-[10px] sm:text-[11px] text-gray-500 font-sans border-t border-slate-900 px-4">
          <p>
            Monto Motors Ltd.® is a registered trademark. OEM logos and
            component designations belong to their respective holders.
          </p>
        </div>
      </footer>

      {/* ================================================= */}
      {/* ================= EMAIL ENQUIRY POPUP ============ */}
      {/* ================================================= */}
      {activeForm && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-3 sm:p-4 md:p-6 overflow-hidden"
          onClick={closeForm}
        >
          <div
            className="relative w-full max-w-2xl max-h-[92dvh] sm:max-h-[90vh] bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-y-auto overscroll-contain flex flex-col border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-20 bg-gradient-to-r from-slate-900 via-[#1B6392] to-[#1B6392] px-5 sm:px-8 py-3.5 text-white flex items-start justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-white/15 px-2.5 py-0.5 rounded-full mb-1.5">
                  <Building2 className="w-3 h-3 text-amber-300" />
                  Corporate Enquiry Desk
                </div>

                <h2 className="text-base sm:text-xl md:text-2xl font-extrabold tracking-tight">
                  {getFormTitle()}
                </h2>

                <p className="text-white/80 text-[11px] sm:text-xs mt-1">
                  Fill in your details below. Our team will review your requirement and email the details/documents to you.
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors flex-shrink-0 ml-3 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Status Notifications */}
            {submitStatus === "success" && (
              <div className="mx-6 mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <p className="text-xs sm:text-sm font-medium">
                  Request sent successfully! Our sales & engineering team will contact you via email shortly.
                </p>
              </div>
            )}

            {submitStatus === "error" && (
              <div className="mx-6 mt-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium">
                Submission failed. Please check your network or email us directly at info@paccocomponents.com.
              </div>
            )}

            {/* Form */}
            <form
              onSubmit={handleFormSubmit}
              className="p-4 sm:p-6 md:p-8 space-y-3.5 sm:space-y-4 text-left"
            >
              {/* Full Name (REQUIRED) & Company (OPTIONAL) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-[11px] sm:text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white outline-none text-slate-800 text-sm sm:text-base transition"
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Company Name (Optional)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white outline-none text-slate-800 text-sm sm:text-base transition"
                  />
                </div>
              </div>

              {/* Designation (OPTIONAL) & Email (REQUIRED) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-[11px] sm:text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                    Designation
                  </label>
                  <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    placeholder="e.g. Procurement / Engineer (Optional)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white outline-none text-slate-800 text-sm sm:text-base transition"
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-blue-600" />
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white outline-none text-slate-800 text-sm sm:text-base transition"
                  />
                </div>
              </div>

              {/* Phone (REQUIRED) & Country (OPTIONAL) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-[11px] sm:text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5 text-blue-600" />
                    Phone No. <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 99585 XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white outline-none text-slate-800 text-sm sm:text-base transition"
                  />
                </div>

                <div>
                  <label className="block text-[11px] sm:text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Globe2 className="w-3.5 h-3.5 text-slate-400" />
                    Country
                  </label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="e.g. India, Germany (Optional)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white outline-none text-slate-800 text-sm sm:text-base transition"
                  />
                </div>
              </div>

              {/* Product Requirement (OPTIONAL) */}
              <div>
                <label className="block text-[11px] sm:text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-slate-400" />
                  Product Requirement
                </label>
                <input
                  type="text"
                  name="productRequirement"
                  value={formData.productRequirement}
                  onChange={handleChange}
                  placeholder="e.g. Carburetors, Die-Casting, Rebuild Kits (Optional)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white outline-none text-slate-800 text-sm sm:text-base transition"
                />
              </div>

              {/* Message (OPTIONAL) */}
              <div>
                <label className="block text-[11px] sm:text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <MessageSquareQuote className="w-3.5 h-3.5 text-slate-400" />
                  Technical Specifications / Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="2"
                  placeholder="Quantity, drawings or custom tolerance requirements (Optional)..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white outline-none text-slate-800 text-sm sm:text-base resize-none transition"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-5 rounded-xl bg-[#1B6392] hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20 active:scale-98 transition-all cursor-pointer text-sm sm:text-base mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting Request...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Request</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] text-slate-400 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>
                  Official Monto Motors Ltd. Corporate Desk
                </span>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;