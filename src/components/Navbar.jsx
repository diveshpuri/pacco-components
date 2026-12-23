
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showProductsDropdown, setShowProductsDropdown] = useState(false);

  const toggleProductsDropdown = () => {
    setShowProductsDropdown((prev) => !prev);
  };

  const closeAllMenus = () => {
    setMobileMenuOpen(false);
    setShowProductsDropdown(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".products-dropdown")) {
        setShowProductsDropdown(false);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <div className="w-full shadow-md relative z-50">

      {/* Announcement Banner */}
      <div className="hidden md:block bg-blue-900 text-white text-center py-2 px-4 text-xs md:text-[18px] font-medium tracking-wide">
        Welcome to Monto Motors Ltd.
        <span className="hidden md:inline">
          {" "}
          One of India's Most Trusted Auto Parts Manufacturer
        </span>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white px-2 py-4 md:px-3 flex justify-between items-center">

        {/* Logo + Company Name */}
        <Link
          to="/"
          onClick={closeAllMenus}
          className="flex items-center gap-2 md:gap-3"
        >
          {/* Monto Logo */}
          <img
            src="/images/logo.webp"
            width="400"
            height="373"
            alt="Monto Motors Ltd."
            className="h-6 md:h-8 w-auto object-contain"
          />

          {/* Company Name */}
          <h1 className="text-[10px] sm:text-xs lg:text-2xl font-extrabold text-blue-900 uppercase whitespace-nowrap">
            MONTO MOTORS LIMITED
          </h1>

          {/* KPACCO + PACCO Logos */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0">

            {/* KPACCO Logo */}
            <div className="inline-flex items-start shrink-0">
              <img
                src="/images/kpacko.webp"
                width="400"
                height="297"
                alt="KPACCO"
                className="h-6 sm:h-7 md:h-9 w-auto object-contain"
              />
              <sup className="ml-0.5 text-[7px] md:text-[8px] font-bold text-blue-600 leading-none select-none">
                ®
              </sup>
            </div>

            {/* PACCO Logo — uncomment and add the correct src if you want PACCO shown separately */}
            {/*
            <div className="inline-flex items-start shrink-0">
              <img
                src="/images/pacco.webp"
                width="400"
                height="297"
                alt="PACCO"
                className="h-6 sm:h-7 md:h-9 w-auto object-contain"
              />
              <sup className="ml-0.5 text-[7px] md:text-[8px] font-bold text-red-600 leading-none select-none">
                ®
              </sup>
            </div>
            */}

          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex space-x-8 items-center text-sm md:text-base font-bold text-gray-800">

          <Link to="/" className="hover:text-blue-600 transition">
            Home
          </Link>

          <Link to="/about" className="hover:text-blue-600 transition">
            About Us
          </Link>

          {/* Products Dropdown */}
          <div className="relative products-dropdown">

            <button
              onClick={toggleProductsDropdown}
              className="flex items-center gap-1 hover:text-blue-600 transition"
            >
              Products
              <ChevronDown className="w-4 h-4" />
            </button>

            {showProductsDropdown && (
              <div className="absolute top-full mt-2 left-0 bg-white shadow-xl border rounded-md w-64 p-3 animate-fade-in-down space-y-2 z-50">

                <Link
                  to="/products/carburetors"
                  onClick={closeAllMenus}
                  className="block hover:text-[#EE3939] transition"
                >
                  Carburetors
                </Link>

                <Link
                  to="/products/carburetorsrebuildkit"
                  onClick={closeAllMenus}
                  className="block hover:text-[#EE3939] transition"
                >
                  Carburetors Rebuilding Kit
                </Link>

                <Link
                  to="/products/fuel-management"
                  onClick={closeAllMenus}
                  className="block hover:text-[#EE3939] transition"
                >
                  Fuel Management Systems
                </Link>

              </div>
            )}
          </div>

          <Link to="/manufacturing" className="hover:text-blue-600 transition">
            Manufacturing
          </Link>

          <Link to="/rnd" className="hover:text-blue-600 transition">
            R&D
          </Link>

          <Link to="/contact" className="hover:text-blue-600 transition">
            Contact
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-800"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="bg-white px-6 py-4 flex flex-col space-y-3 lg:hidden text-gray-800 text-sm font-medium shadow-lg animate-fade-in-down">

          <Link to="/" onClick={closeAllMenus}>
            Home
          </Link>

          <Link to="/about" onClick={closeAllMenus}>
            About Us
          </Link>

          {/* Mobile Products Dropdown */}
          <div className="products-dropdown">

            <button
              onClick={toggleProductsDropdown}
              className="flex items-center gap-1 w-full text-left"
            >
              Products
              <ChevronDown className="w-4 h-4" />
            </button>

            {showProductsDropdown && (
              <div className="mt-2 pl-4 space-y-2">

                <Link
                  to="/products/carburetors"
                  onClick={closeAllMenus}
                  className="block"
                >
                  Carburetors
                </Link>

                <Link
                  to="/products/carburetorsrebuildkit"
                  onClick={closeAllMenus}
                  className="block"
                >
                  Carburetors Rebuilding Kit
                </Link>

                <Link
                  to="/products/fuel-management"
                  onClick={closeAllMenus}
                  className="block"
                >
                  Fuel Management Systems
                </Link>

              </div>
            )}
          </div>

          <Link to="/manufacturing" onClick={closeAllMenus}>
            Manufacturing
          </Link>

          <Link to="/rnd" onClick={closeAllMenus}>
            R&D
          </Link>

          <Link to="/contact" onClick={closeAllMenus}>
            Contact
          </Link>

        </div>
      )}

    </div>
  );
};

export default Navbar;
