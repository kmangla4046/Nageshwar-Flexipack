import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400" id="contact">
      <div className="border-b border-slate-800 py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter mb-8">
            Ready to{" "}
            <span className="text-indigo-500 hover:text-amber-400 transition-colors cursor-pointer">
              print
            </span>
            ?
          </h2>
          <a
            href="mailto:info@nageshwarflexipack.com"
            className="text-lg sm:text-2xl md:text-4xl font-bold text-amber-400 border-b-2 md:border-b-4 border-amber-400 hover:text-white hover:border-white transition-all break-all"
          >
            info@nageshwarflexipack.com
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-white text-3xl font-black mb-4 tracking-tighter">
            NFPPL<span className="text-amber-400">.</span>
          </h3>
          <p className="text-lg font-medium text-slate-500 mb-6">
            CREATE. ENHANCE. SUSTAIN. <br /> Complete flexible packaging
            solutions.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold text-xl mb-6">Quick Links</h4>
          <ul className="space-y-3 font-medium">
            <li>
              <a
                href="#about"
                className="hover:text-amber-400 transition-colors"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="hover:text-amber-400 transition-colors"
              >
                Capabilities
              </a>
            </li>
            <li>
              <a
                href="#products"
                className="hover:text-amber-400 transition-colors"
              >
                Product Range
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-xl mb-6">Location</h4>
          <address className="not-italic space-y-2 font-medium">
            <p>1897, Visayakpur,</p>
            <p>Kanpur Dehat - 209304</p>
            <p className="pt-4 text-amber-400">+91-9935595928</p>
          </address>
        </div>
      </div>
      <div className="bg-slate-950 py-6 text-center text-sm font-medium">
        <p>
          © {new Date().getFullYear()} Nageshwar Flexi Pack Pvt. Ltd. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
