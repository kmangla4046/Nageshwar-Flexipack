import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-theme-dark text-theme-light" id="contact">
      <div className="border-b border-[#236b35] py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tighter mb-8">
            Ready to{" "}
            <span className="text-theme-subtle transition-colors cursor-pointer">
              print
            </span>
            ?
          </h2>
          <a
            href="https://mail.google.com/mail/?view=cm&to=president.marketing@nageshwarflexipack.com"
            className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-theme-subtle border-b-2 border-theme-subtle break-all"
            target="_blank"
            rel="noopener noreferrer"
          >
            president.marketing@nageshwarflexipack.com
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <img
            alt="Nageshwar FlexiPack Logo"
            className="h-14 w-auto object-contain mb-4"
            src="/NFPL_icon_gold.png"
          />
          <p className="text-lg font-medium text-[#8dd4a0] mb-6">
            CREATE. ENHANCE. SUSTAIN. <br /> Complete flexible packaging solutions.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold text-xl mb-6">Quick Links</h4>
          <ul className="space-y-3 font-medium">
            <li>
              <Link
                to="/about"
                className="hover:text-theme-subtle transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className="hover:text-theme-subtle transition-colors"
              >
                Capabilities
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className="hover:text-theme-subtle transition-colors"
              >
                Product Range
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-xl mb-6">Location</h4>
          <address className="not-italic space-y-2 font-medium text-theme-light">
            <a
              href="https://www.google.com/maps/place/1897,+Bisayakpur,+Rania,+Uttar+Pradesh+209101/@26.4180385,80.1067697,17z/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-theme-subtle cursor-pointer block transition-colors"
            >
              <p>1897, Bisayakpur, Rania,</p>
              <p>Uttar Pradesh - 209101, India</p>
            </a>
            <div className="pt-4 flex flex-col space-y-1">
              <a
                href="tel:+917081555511"
                className="text-[#b5903a] hover:opacity-80 transition-opacity w-fit"
              >
                +91-7081555511
              </a>
              <a
                href="tel:+919198285551"
                className="text-[#b5903a] hover:opacity-80 transition-opacity w-fit"
              >
                +91-9198285551
              </a>
              <a
                href="mailto:info@nageshwarflexipack.com"
                className="text-[#b5903a] hover:opacity-80 transition-opacity w-fit break-all"
              >
                info@nageshwarflexipack.com
              </a>
            </div>
          </address>
        </div>
      </div>
      <div className="bg-[#0d3320] py-6 text-center text-sm font-medium text-[#5ab874]">
        <p>
          © {new Date().getFullYear()} Nageshwar FlexiPack Pvt. Ltd. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
