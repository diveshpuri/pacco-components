import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Phone,
  MapPin,
  Loader2,
  CheckCircle2,
  Send,
} from "lucide-react";
import { usePageContent } from "../../hooks/usePageContent";

export default function ContactPage() {
  const cms = usePageContent("contact", {
    heading: "Contact Us",
    intro:
      "Whether you require product information, engineering support, OEM development, or a customized quotation, our team is ready to assist you. Provide your details below to help our sales team understand your requirements and respond promptly.",
    email: "info@paccocomponents.com",
  });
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= SUBMIT (ONLY EMAILJS) =================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const SERVICE_ID = "service_9qgzjs8";
    const TEMPLATE_ID = "template_3vya4k7";
    const PUBLIC_KEY = "VImtE4fDQqWt2DB_K";

    const templateParams = {
      to_email: "info@paccocomponents.com",
      request_type: "Contact Page Enquiry / Quotation",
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
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      setSubmitStatus("success");
      setFormData(initialFormData);

      // 4 seconds baad success message hatane ke liye
      setTimeout(() => {
        setSubmitStatus(null);
      }, 4000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-100">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-6xl flex flex-col md:flex-row overflow-hidden">

        {/* Left Side - Enquiry Form */}
        <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-3">
            {cms.heading}
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed text-sm">
            {cms.intro}
          </p>

          {/* Feedback Alerts */}
          {submitStatus === "success" && (
            <div className="mb-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-2.5 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <span>Thank you! Your enquiry has been emailed to our team. We'll contact you soon.</span>
            </div>
          )}

          {submitStatus === "error" && (
            <div className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
              Submission failed. Please check your connection or email directly at info@paccocomponents.com.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full Name (REQUIRED) & Company Name (OPTIONAL) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Full Name"
                  required
                  className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Company Name (Optional)"
                  className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition"
                />
              </div>
            </div>

            {/* Designation (OPTIONAL) & Email (REQUIRED) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Designation
                </label>
                <input
                  type="text"
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  placeholder="e.g. Procurement / Engineer"
                  className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  required
                  className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition"
                />
              </div>
            </div>

            {/* Phone (REQUIRED) & Country (OPTIONAL) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Phone No. <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 99585 XXXXX"
                  required
                  className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  placeholder="e.g. India, Germany"
                  className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition"
                />
              </div>
            </div>

            {/* Product Requirement (OPTIONAL) */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Product Requirement
              </label>
              <input
                type="text"
                name="productRequirement"
                value={formData.productRequirement}
                onChange={handleChange}
                placeholder="e.g. Carburetors, Fuel Management Systems"
                className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition"
              />
            </div>

            {/* Message (OPTIONAL) */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Message / Technical Specifications
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Share your requirements or custom tolerance details..."
                rows="4"
                className="w-full px-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none text-sm transition"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Sending Request...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Request a Quote</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Right Side - Contact Info & Map */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-10 text-center space-y-7 bg-slate-50 border-t md:border-t-0 md:border-l border-gray-200">

          {/* Map */}
          <iframe loading="lazy" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.7471918481706!2d77.27745108125376!3d28.51725291314392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce14a499a5097%3A0xc48f86628e0e0150!2sMonto%20Motors%20Limited!5e0!3m2!1sen!2sin!4v1758613236910!5m2!1sen!2sin"
            width="100%"
            height="360"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Monto Motors Limited Location"
            className="rounded-xl shadow-md border border-gray-200"
          ></iframe>

          {/* Contact Details */}
          <div className="space-y-4 text-gray-700 w-full text-sm">
            {/* Address */}
            <div className="flex items-start justify-start gap-3">
              <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <span className="text-left font-sans">
                D-33, Okhla Industrial Area Phase-1, New Delhi - 110020 (INDIA)
              </span>
            </div>

            {/* Email */}
            <div className="flex items-center justify-start gap-3 break-all">
              <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <a href="mailto:info@paccocomponents.com" className="hover:text-blue-600 transition-colors">
                info@paccocomponents.com
              </a>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-start gap-3">
              <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <a href="tel:+919958585885" className="font-sans hover:text-blue-600 transition-colors">
                +91 9958585885
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}