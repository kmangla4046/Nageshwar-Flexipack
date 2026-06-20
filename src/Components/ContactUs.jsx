import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import emailjs from "@emailjs/browser";
// --- ANIMATION VARIANTS ---
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

export default function Contact() {
  const location = useLocation();

  // Form State Management
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });

  // Pre-fill message if redirected from a product's "Request Specs"
  useEffect(() => {
    if (location.state?.product) {
      setFormData((prev) => ({
        ...prev,
        message: `I am interested in ${location.state.product}. Please share the specifications and pricing details.`,
      }));
    }
  }, [location.state]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    fetch("https://nageshwarflexipack-4pv1.onrender.com/mail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        console.log("SUCCESS!", data);
        setIsSubmitting(false);
        setSubmitStatus("success");

        // Reset form after success
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          message: "",
        });

        // Clear success message after 5 seconds
        setTimeout(() => setSubmitStatus(null), 5000);
      })
      .catch((err) => {
        console.error("FAILED...", err);
        setIsSubmitting(false);
        alert("Oops! Something went wrong. Please try again.");
      });
  };

  return (
    <div className="font-sans min-h-screen bg-theme-bg text-charcoal-800 selection:bg-theme-subtle selection:text-theme-dark">
      {/* 1. CONTACT HERO */}
      <header className="relative min-h-[85vh] flex items-center border-t-4 border-theme-subtle overflow-hidden bg-theme-bg pt-20 pb-12">
        {/* Mobile Gradient Overlay */}
        <div className="absolute top-0 left-0 w-full h-1/5 bg-gradient-to-b from-theme-subtle/20 to-transparent md:hidden z-0 pointer-events-none" />
        
        {/* Left accent border (desktop) */}
        <div className="absolute left-0 top-0 h-full w-1.5 bg-theme-subtle z-20 hidden md:block" />
        
        {/* Slanted dark green backgrounds */}
        <div className="absolute top-0 right-0 w-full md:w-[60%] lg:w-[45%] h-full bg-theme-dark transform translate-x-[15%] lg:translate-x-[10%] -skew-x-12 z-0 hidden md:block" />
        <div className="absolute top-0 right-0 w-[16%] lg:w-[11%] h-full bg-theme-dark z-0 hidden md:block" />
        
        {/* Mobile Dark Green Overlay */}
        <div className="absolute inset-0 bg-theme-dark/85 md:hidden z-0 pointer-events-none" />
        
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />
        
        {/* Main Header Columns */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Side: Image and Response Time Badge */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:w-2/5 relative hidden md:block z-20"
          >
            <div className="aspect-[4/5] shadow-2xl border-4 overflow-hidden relative group rounded-sm bg-green-100 border-white">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent z-10" />
              <img
                className="w-full h-full scale-110 object-cover opacity-90 group-hover:scale-125 transition-transform duration-1000 ease-out"
                alt="NFPPL Facility"
                src="/factory(1).jpeg"
              />
              
              {/* Floating Badge */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 p-4 sm:p-6 shadow-xl border-l-4 border-theme-subtle max-w-[180px] sm:max-w-[200px] hover:-translate-y-1 transition-transform duration-300 bg-white/95">
                <p className="text-2xl sm:text-3xl font-black text-theme-dark">
                  24<span className="text-base sm:text-lg text-slate-500 ml-1">hrs</span>
                </p>
                <p className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">
                  Response Time
                </p>
              </div>
            </div>
          </motion.div>
          
          {/* Right Side: Text & Actions */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="md:w-[45%] lg:w-[45%] md:pl-12 lg:pl-20 relative z-20 mt-12 md:mt-0 flex flex-col items-center text-center md:items-end md:text-right"
          >
            {/* Trust Badge */}
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 font-bold px-4 py-1 mb-8 rounded-full uppercase tracking-wider text-[10px] md:text-xs shadow-none bg-theme-subtle/20 text-theme-subtle">
                <span className="w-2 h-2 rounded-full animate-pulse bg-theme-subtle" />
                Get In Touch
              </div>
            </motion.div>
            
            {/* Main Title */}
            <motion.h1
              variants={fadeInUp}
              className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-black leading-tight mb-6 tracking-tighter text-white"
            >
              Let's build your next <br />
              <span className="text-theme-subtle">packaging solution.</span>
            </motion.h1>
            
            {/* Description */}
            <motion.p
              variants={fadeInUp}
              className="text-sm md:text-base mb-10 max-w-sm font-medium border-l-4 md:border-l-0 md:border-r-4 pl-5 md:pl-0 md:pr-5 leading-relaxed border-theme-subtle text-theme-bg/90"
            >
              Whether you need a custom run of millions of pouches or want to discuss technical laminate specifications, our team is ready.
            </motion.p>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        >
          <span className="text-[10px] uppercase tracking-widest text-slate-400">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-theme-dark to-transparent animate-pulse" />
        </motion.div>
      </header>

      {/* 2. MAIN CONTACT SECTION */}
      <section className="py-20 md:py-24 relative -mt-10 md:-mt-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="shadow-2xl border flex flex-col lg:flex-row overflow-hidden rounded-sm bg-theme-bg border-[#e8e8e0]">
            {/* LEFT SIDE: CONTACT FORM */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full lg:w-3/5 p-8 md:p-16"
            >
              <h3 className="text-3xl font-extrabold mb-2 tracking-tighter text-theme-dark">
                Request a Quote
              </h3>
              <p className="font-medium mb-8 text-charcoal-400">
                Fill out the form below and our sales engineering team will get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-bold uppercase tracking-wider text-slate-900"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full border px-4 py-3 min-h-[44px] outline-none transition-all font-medium border-[#e8e8e0] bg-theme-bg focus:border-theme-dark focus:ring-1 focus:ring-theme-dark"
                      placeholder="YOUR FULL NAME"
                    />
                  </div>
                  {/* Company Input */}
                  <div className="space-y-2">
                    <label
                      htmlFor="company"
                      className="text-sm font-bold uppercase tracking-wider text-slate-900"
                    >
                      Company Name *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full border px-4 py-3 min-h-[44px] outline-none transition-all font-medium border-[#e8e8e0] bg-theme-bg focus:border-theme-dark focus:ring-1 focus:ring-theme-dark"
                      placeholder="COMPANY NAME"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  {/* Email Input */}
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-bold uppercase tracking-wider text-slate-900"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border px-4 py-3 min-h-[44px] outline-none transition-all font-medium border-[#e8e8e0] bg-theme-bg focus:border-theme-dark focus:ring-1 focus:ring-theme-dark"
                      placeholder="YOUR EMAIL ADDRESS"
                    />
                  </div>
                  {/* Phone Input */}
                  <div className="space-y-2">
                    <label
                      htmlFor="phone"
                      className="text-sm font-bold uppercase tracking-wider text-slate-900"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full border px-4 py-3 min-h-[44px] outline-none transition-all font-medium border-[#e8e8e0] bg-theme-bg focus:border-theme-dark focus:ring-1 focus:ring-theme-dark"
                      placeholder="YOUR PHONE NUMBER"
                    />
                  </div>
                </div>

                {/* Message Input */}
                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-bold uppercase tracking-wider text-slate-900"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full border px-4 py-3 min-h-[44px] outline-none transition-all font-medium resize-none border-[#e8e8e0] bg-theme-bg focus:border-theme-dark focus:ring-1 focus:ring-theme-dark"
                    placeholder="Tell us about the product you are packaging, required dimensions, micron thickness, and estimated quantity..."
                  />
                </div>

                {/* Submit Button & Status */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 rounded-sm font-black text-lg transition-colors drop-shadow-none shadow-none uppercase tracking-wider ${
                      isSubmitting
                        ? "bg-theme-dark/50 text-white cursor-not-allowed"
                        : "bg-theme-dark text-theme-bg hover:bg-[#0f4425]"
                    }`}
                  >
                    {isSubmitting ? "Sending..." : "Submit Inquiry"}
                  </button>

                  {/* Success Message */}
                  {submitStatus === "success" && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 font-bold flex items-center gap-2 text-green-600"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      Message sent successfully! We will contact you soon.
                    </motion.p>
                  )}
                </div>
              </form>

              {/* Virtual Facility Tour Video */}
              <div className="mt-10 lg:mt-12 w-full rounded-sm overflow-hidden border border-[#e8e8e0] shadow-sm bg-theme-bg relative z-10">
                <div className="bg-theme-dark/5 px-4 py-3 border-b border-[#e8e8e0]">
                  <h4 className="font-bold text-xs uppercase tracking-widest text-theme-dark flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-theme-subtle animate-pulse" />
                    Virtual Facility Tour
                  </h4>
                </div>
                <iframe
                  width="560"
                  height="315"
                  src="https://www.youtube.com/embed/90gsn5KO3kk?si=Ta3PMhU4w7aMKjVI"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full aspect-video"
                />
              </div>
            </motion.div>

            {/* RIGHT SIDE: CONTACT DETAILS & MAP */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="w-full lg:w-2/5 flex flex-col bg-theme-dark text-white"
            >
              {/* Details Wrapper */}
              <div className="p-8 md:p-12 lg:p-16 flex-grow flex flex-col justify-center space-y-10">
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-theme-subtle">
                    Contact Information
                  </h4>
                  <h3 className="text-3xl font-bold text-white mb-2 leading-tight">
                    Nageshwar FlexiPack Pvt. Ltd.
                  </h3>
                </div>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="space-y-8"
                >
                  {/* Address */}
                  <a
                    href="https://www.google.com/maps/place/1897,+Bisayakpur,+Rania,+Uttar+Pradesh+209101/@26.4180385,80.1067697,17z/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <motion.div variants={fadeInUp} className="flex items-start gap-4 group cursor-pointer">
                      <div className="bg-white/10 group-hover:bg-theme-subtle group-hover:text-theme-dark text-theme-subtle p-3 rounded-sm transition-colors">
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-bold opacity-60 uppercase tracking-widest mb-1">
                          Facility Location
                        </p>
                        <p className="text-lg font-medium opacity-90 text-theme-light group-hover:text-theme-subtle transition-colors">
                          1897, Bisayakpur, Rania,
                          <br />
                          Uttar Pradesh - 209101, India
                        </p>
                      </div>
                    </motion.div>
                  </a>

                  {/* Phone */}
                  <motion.div variants={fadeInUp} className="flex items-start gap-4 group">
                    <div className="bg-white/10 group-hover:bg-theme-subtle group-hover:text-theme-dark text-theme-subtle p-3 rounded-sm transition-colors">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold opacity-60 uppercase tracking-widest mb-1">
                        Direct Line
                      </p>
                      <a
                        href="tel:+919198285551"
                        className="text-base sm:text-lg font-bold opacity-90 break-all text-theme-subtle hover:text-white transition-colors"
                      >
                        +91-9198285551
                      </a>
                    </div>
                  </motion.div>

                  {/* Email */}
                  <motion.div variants={fadeInUp} className="flex items-start gap-4 group">
                    <div className="bg-white/10 group-hover:bg-theme-subtle group-hover:text-theme-dark text-theme-subtle p-3 rounded-sm transition-colors">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold opacity-60 uppercase tracking-widest mb-1">
                        Email Support
                      </p>
                      <a
                        href="https://mail.google.com/mail/?view=cm&to=president.marketing@nageshwarflexipack.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base sm:text-lg font-bold opacity-90 break-all text-theme-light hover:text-theme-subtle transition-colors"
                      >
                        president.marketing@nageshwarflexipack.com
                      </a>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Map Embedded Iframe */}
              <a
                href="https://www.google.com/maps/place/1897,+Bisayakpur,+Rania,+Uttar+Pradesh+209101/@26.4180385,80.1067697,17z/"
                target="_blank"
                rel="noopener noreferrer"
                className="h-64 w-full bg-charcoal-800 relative block group/map overflow-hidden"
              >
                <div className="absolute inset-0 bg-theme-dark/10 group-hover/map:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
                {/* Visual indicator overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-theme-dark/40 opacity-0 group-hover/map:opacity-100 transition-opacity duration-300 z-20 pointer-events-none">
                  <div className="bg-white text-theme-dark font-bold px-4 py-2 text-sm uppercase tracking-wider flex items-center gap-2 rounded shadow-lg transform translate-y-2 group-hover/map:translate-y-0 transition-transform duration-300">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Open in Google Maps
                  </div>
                </div>
                <iframe
                  title="NFPPL Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3573.168499375065!2d80.10676967379834!3d26.41803848117692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c4acffffe3185%3A0x406d4f615dbac643!2s1897%2C%20Bisayakpur%2C%20Rania%2C%20Uttar%20Pradesh%20209101!5e0!3m2!1sen!2sin!4v1781925475709!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale opacity-80 group-hover/map:grayscale-0 group-hover/map:opacity-100 transition-all duration-500 pointer-events-none"
                />
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
