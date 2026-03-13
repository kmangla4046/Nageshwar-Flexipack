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

    // 2. Prepare the data exactly as EmailJS expects it
    const templateParams = {
      from_name: formData.name,
      company: formData.company,
      reply_to: formData.email, // This is the user's email address
      phone: formData.phone,
      message: formData.message,
    };

    // 3. Send the email using EmailJS
    emailjs
      .send(
        "kannu25003@gmail.com", // Replace with your EmailJS Service ID
        "YOUR_TEMPLATE_ID", // Replace with your EmailJS Template ID
        templateParams,
        "YOUR_PUBLIC_KEY", // Replace with your EmailJS Public Key
      )
      .then((response) => {
        console.log("SUCCESS!", response.status, response.text);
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
    <div className="font-sans text-slate-800 bg-slate-50 selection:bg-amber-400 selection:text-slate-900 min-h-screen">
      {/* 1. CONTACT HERO */}
      <header className="relative bg-slate-900 pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden">
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-indigo-900 transform translate-x-1/3 -skew-x-12 z-0 opacity-40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-3xl mx-auto"
          >
            <h4 className="text-amber-400 font-bold uppercase tracking-widest mb-4 text-sm">
              Get In Touch
            </h4>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6 tracking-tighter">
              Let's build your next <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                packaging solution.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 font-medium leading-relaxed">
              Whether you need a custom run of millions of pouches or want to
              discuss technical laminate specifications, our team is ready.
            </p>
          </motion.div>
        </div>
      </header>

      {/* 2. MAIN CONTACT SECTION */}
      <section className="py-20 md:py-24 relative -mt-10 md:-mt-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow-2xl border border-slate-100 flex flex-col lg:flex-row overflow-hidden rounded-sm">
            {/* LEFT SIDE: CONTACT FORM */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full lg:w-3/5 p-8 md:p-16"
            >
              <h3 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tighter">
                Request a Quote
              </h3>
              <p className="text-slate-500 font-medium mb-8">
                Fill out the form below and our sales engineering team will get
                back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-bold text-slate-900 uppercase tracking-wider"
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
                      className="w-full bg-slate-50 border border-slate-200 px-4 py-3 outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all font-medium"
                      placeholder="John Doe"
                    />
                  </div>
                  {/* Company Input */}
                  <div className="space-y-2">
                    <label
                      htmlFor="company"
                      className="text-sm font-bold text-slate-900 uppercase tracking-wider"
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
                      className="w-full bg-slate-50 border border-slate-200 px-4 py-3 outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all font-medium"
                      placeholder="Acme Corp"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-6">
                  {/* Email Input */}
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-bold text-slate-900 uppercase tracking-wider"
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
                      className="w-full bg-slate-50 border border-slate-200 px-4 py-3 outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all font-medium"
                      placeholder="john@example.com"
                    />
                  </div>
                  {/* Phone Input */}
                  <div className="space-y-2">
                    <label
                      htmlFor="phone"
                      className="text-sm font-bold text-slate-900 uppercase tracking-wider"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 px-4 py-3 outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all font-medium"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                {/* Message Input */}
                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-bold text-slate-900 uppercase tracking-wider"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 px-4 py-3 outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-all font-medium resize-none"
                    placeholder="Tell us about the product you are packaging, required dimensions, micron thickness, and estimated quantity..."
                  ></textarea>
                </div>

                {/* Submit Button & Status */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full md:w-auto px-10 py-4 font-black text-lg tracking-wide uppercase transition-all duration-300 shadow-xl rounded-sm ${
                      isSubmitting
                        ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                        : "bg-amber-400 text-slate-900 hover:bg-slate-900 hover:text-white hover:-translate-y-1"
                    }`}
                  >
                    {isSubmitting ? "Sending..." : "Submit Inquiry"}
                  </button>

                  {/* Success Message */}
                  {submitStatus === "success" && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 text-emerald-600 font-bold flex items-center gap-2"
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
                        ></path>
                      </svg>
                      Message sent successfully! We will contact you soon.
                    </motion.p>
                  )}
                </div>
              </form>
            </motion.div>

            {/* RIGHT SIDE: CONTACT DETAILS & MAP */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="w-full lg:w-2/5 bg-slate-900 text-white flex flex-col"
            >
              {/* Details Wrapper */}
              <div className="p-8 md:p-16 flex-grow flex flex-col justify-center space-y-10">
                <div>
                  <h4 className="text-indigo-400 font-bold uppercase tracking-widest text-sm mb-6">
                    Contact Information
                  </h4>
                  <h3 className="text-3xl font-bold text-white mb-2 leading-tight">
                    Nageshwar Flexi Pack Pvt. Ltd.
                  </h3>
                </div>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="space-y-8"
                >
                  {/* Address */}
                  <motion.div
                    variants={fadeInUp}
                    className="flex items-start gap-4 group"
                  >
                    <div className="bg-slate-800 p-3 rounded-sm group-hover:bg-amber-400 group-hover:text-slate-900 transition-colors">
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
                        ></path>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        ></path>
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">
                        Facility Location
                      </p>
                      <p className="text-lg font-medium text-slate-300">
                        1897, Visayakpur,
                        <br />
                        Kanpur Dehat - 209304,
                        <br />
                        Uttar Pradesh, India
                      </p>
                    </div>
                  </motion.div>

                  {/* Phone */}
                  <motion.div
                    variants={fadeInUp}
                    className="flex items-start gap-4 group"
                  >
                    <div className="bg-slate-800 p-3 rounded-sm group-hover:bg-amber-400 group-hover:text-slate-900 transition-colors">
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
                        ></path>
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">
                        Direct Line
                      </p>
                      <a
                        href="tel:+919935595928"
                        className="text-xl font-bold text-amber-400 hover:text-white transition-colors"
                      >
                        +91-9935595928
                      </a>
                    </div>
                  </motion.div>

                  {/* Email */}
                  <motion.div
                    variants={fadeInUp}
                    className="flex items-start gap-4 group"
                  >
                    <div className="bg-slate-800 p-3 rounded-sm group-hover:bg-amber-400 group-hover:text-slate-900 transition-colors">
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
                        ></path>
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">
                        Email Support
                      </p>
                      <a
                        href="mailto:info@nageshwarflexipack.com"
                        className="text-lg font-bold text-slate-300 hover:text-amber-400 transition-colors break-all"
                      >
                        info@nageshwarflexipack.com
                      </a>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Map Embedded Iframe */}
              <div className="h-64 w-full bg-slate-800 relative">
                <iframe
                  title="NFPPL Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3562.9038237937483!2d80.0075513!3d26.4168435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c4bdcb925b425%3A0x67a840c8f1e626e!2sKanpur%20Dehat%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                ></iframe>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
