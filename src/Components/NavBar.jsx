import { NavLink } from "react-router-dom";
import { useState } from "react";

const NavBar = () => {
  const [open, setOpen] = useState(false);

  // Helper function to handle active link styling
  const linkStyles = ({ isActive }) =>
    isActive
      ? "text-indigo-600 border-b-2 border-indigo-600 pb-1 transition-all"
      : "text-slate-600 hover:text-indigo-600 hover:border-b-2 hover:border-indigo-600 pb-1 transition-all border-b-2 border-transparent";

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-slate-100">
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
              alt="NFPPL Logo"
            />
            <div className="flex flex-col justify-center">
              <span className="hidden sm:block font-black text-xl md:text-2xl text-slate-900 tracking-tighter leading-none">
                Nageshwar Flexi Pack
              </span>
              <span className="hidden sm:block text-[11px] font-bold text-amber-500 uppercase tracking-widest mt-1 leading-none">
                Pvt. Ltd.
              </span>
              <span className="sm:hidden font-black text-2xl text-slate-900 tracking-tighter">
                NFPPL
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
              className="bg-slate-900 text-white px-3 py-2 text-xs lg:px-6 lg:py-3 lg:text-sm hover:bg-amber-400 hover:text-slate-900 transition-colors duration-300 shadow-md whitespace-nowrap"
            >
              Contact Us
            </NavLink>
          </div>

          {/* MOBILE HAMBURGER TOGGLE */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setOpen(!open)}
              className="text-slate-900 hover:text-indigo-600 focus:outline-none p-2"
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
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full left-0 shadow-xl pb-6">
          <div className="flex flex-col px-6 pt-4 space-y-4 font-bold text-sm tracking-widest uppercase">
            <NavLink
              to="/"
              onClick={() => setOpen(false)}
              className="block py-3 text-slate-600 hover:text-indigo-600 border-b border-slate-50"
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setOpen(false)}
              className="block py-3 text-slate-600 hover:text-indigo-600 border-b border-slate-50"
            >
              About
            </NavLink>
            <NavLink
              to="/services"
              onClick={() => setOpen(false)}
              className="block py-3 text-slate-600 hover:text-indigo-600 border-b border-slate-50"
            >
              Services
            </NavLink>
            <NavLink
              to="/products"
              onClick={() => setOpen(false)}
              className="block py-3 text-slate-600 hover:text-indigo-600 border-b border-slate-50"
            >
              Products
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="block mt-4 text-center bg-amber-400 text-slate-900 px-6 py-4 hover:bg-slate-900 hover:text-white transition-colors shadow-sm"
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
