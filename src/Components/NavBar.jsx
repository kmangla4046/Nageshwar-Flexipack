import { NavLink } from "react-router-dom";
import { useState } from "react";

const NavBar = () => {
  const [open, setOpen] = useState(false);

  // Helper function to handle active link styling
  const linkStyles = ({ isActive }) =>
    isActive
      ? "text-[#0d3320] border-b-2 border-theme-subtle pb-1 transition-all"
      : "text-theme-dark hover:text-[#0d3320] hover:border-b-2 hover:border-theme-dark pb-1 transition-all border-b-2 border-transparent";

  return (
    <nav className="shadow-sm sticky top-0 z-50 bg-theme-bg border-b border-[#e8e8e0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* BRAND LOGO & NAME */}
          <NavLink
            to="/"
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img
              src="/NFPL_icon_gold.png"
              className="h-10 md:h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
              alt="NFPL Logo"
            />
            <div className="flex flex-col justify-center">
              <span className="hidden sm:block font-black text-xl md:text-2xl text-theme-dark tracking-tighter leading-none">
                Nageshwar FlexiPack Pvt. Ltd.
              </span>
              <span className="sm:hidden font-black text-2xl text-theme-dark tracking-tighter">
                NFPL
              </span>
            </div>
          </NavLink>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center space-x-8 font-bold text-sm tracking-wider uppercase">
            <NavLink to="/" className={linkStyles}>
              Home
            </NavLink>
            <NavLink to="/about" className={linkStyles}>
              About
            </NavLink>
            <NavLink to="/services" className={linkStyles}>
              Services
            </NavLink>
            <NavLink to="/products" className={linkStyles}>
              Products
            </NavLink>
            <NavLink
              to="/contact"
              className="px-3 py-2 text-xs lg:px-6 lg:py-3 lg:text-sm font-black hover:bg-[#0f4425] transition-colors duration-300 shadow-none whitespace-nowrap rounded-sm bg-theme-dark text-theme-bg"
            >
              Contact Us
            </NavLink>
          </div>

          {/* MOBILE HAMBURGER TOGGLE */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setOpen(!open)}
              className="focus:outline-none p-2 transition-colors text-theme-dark hover:text-[#0d3320]"
              aria-label="Toggle Menu"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {open ? (
                  // Close (X) Icon
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  // Hamburger Icon
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {open && (
        <div className="md:hidden bg-theme-bg border-t border-[#e8e8e0] absolute w-full left-0 shadow-xl pb-6">
          <div className="flex flex-col px-6 pt-4 space-y-4 font-bold text-sm tracking-widest uppercase">
            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block py-3 border-b border-[#e8e8e0] transition-colors ${
                  isActive ? "text-[#0d3320]" : "text-theme-dark hover:text-[#0d3320]"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block py-3 border-b border-[#e8e8e0] transition-colors ${
                  isActive ? "text-[#0d3320]" : "text-theme-dark hover:text-[#0d3320]"
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/services"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block py-3 border-b border-[#e8e8e0] transition-colors ${
                  isActive ? "text-[#0d3320]" : "text-theme-dark hover:text-[#0d3320]"
                }`
              }
            >
              Services
            </NavLink>
            <NavLink
              to="/products"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block py-3 border-b border-[#e8e8e0] transition-colors ${
                  isActive ? "text-[#0d3320]" : "text-theme-dark hover:text-[#0d3320]"
                }`
              }
            >
              Products
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="block mt-4 text-center font-black px-6 py-4 hover:bg-[#0f4425] transition-colors rounded-sm bg-theme-dark text-theme-bg shadow-none"
            >
              Contact Us
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
