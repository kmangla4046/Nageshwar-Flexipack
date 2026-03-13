import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom"; // Assuming you are using react-router-dom

// Animation Variants for reusability
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function About() {
  // Quality Lab Slider State
  const qualityImages = ["/quality.jpeg", "/quality2.jpeg"];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Leadership Slider State
  const directors = [
    {
      name: "Mr. Shubham Tandon",
      title: "Director, NFPPL",
      image: "/Shubham-Tandon.jpeg",
      quote: `"Create. Enhance. Sustain."`,
      description: `Under Mr. Tandon's leadership, NFPPL has grown to serve diverse industries ranging from Food & Beverages to Hygiene & Personal Care, ensuring that every product we package is protected and presented perfectly.`,
      heading: "Driven by a clear mission.",
    },
    {
      name: "Ms. Arushi Garg Tandon",
      title: "Director, NFPPL",
      image: "/Arushi-Garg-Tandon.jpeg",
      quote: `"Innovate. Empower. Deliver."`,
      description: `Ms. Arushi brings a strategic edge to NFPPL's operations, focusing on building sustainable client relationships and integrating modern organizational practices to drive the company's continuous expansion.`,
      heading: "Fostering partnerships & growth.",
    },
  ];
  const [currentDirectorIndex, setCurrentDirectorIndex] = useState(0);

  // Quality Images Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % qualityImages.length);
    }, 3500); // Slide every 3.5 seconds
    return () => clearInterval(interval);
  }, [qualityImages.length]);

  // Directors Auto-slide
  useEffect(() => {
    const directorInterval = setInterval(() => {
      setCurrentDirectorIndex((prev) => (prev + 1) % directors.length);
    }, 6000); // Slide every 6 seconds
    return () => clearInterval(directorInterval);
  }, [directors.length]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % qualityImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + qualityImages.length) % qualityImages.length,
    );
  };

  return (
    <div className="font-sans text-slate-800 bg-slate-50 selection:bg-amber-400 selection:text-slate-900 overflow-x-hidden">
      {/* 1. ABOUT HERO SECTION */}
      <header className="relative bg-slate-900 pt-24 pb-32 lg:pt-32 lg:pb-48 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-indigo-900 transform translate-x-1/3 -skew-x-12 z-0 opacity-40"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-12">
          {/* Text Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="md:w-3/5"
          >
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-amber-400 font-bold px-4 py-1 mb-8 rounded-full uppercase tracking-wider text-[10px] sm:text-xs shadow-lg">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
              ISO & HACCP Certified
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 tracking-tighter">
              COMPLETE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                FLEXIBLE PACKAGING
              </span>
              <br />
              SOLUTIONS.
            </h1>

            {/* Sub-text */}
            <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-lg font-medium border-l-4 border-amber-400 pl-6 leading-relaxed">
              Specializing in Pre-Laminated Pouches, BOPP Woven Sack Bags, and
              Laminated Printed Rolls.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="bg-amber-400 text-slate-900 px-8 py-4 font-black text-lg hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(251,191,36,0.3)] text-center rounded-sm uppercase tracking-wide"
              >
                View Product Range
              </Link>
            </div>
          </motion.div>

          {/* Hero Image / Graphic */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:w-2/5 relative hidden md:block"
          >
            <div className="aspect-[4/5] bg-slate-800 shadow-2xl border-4 border-slate-700 overflow-hidden relative group rounded-sm">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10"></div>

              {/* Image Placeholder */}
              <div className="absolute inset-0 bg-slate-700 flex items-center justify-center overflow-hidden">
                <img
                  src="/training.jpeg" // Ensure this path is correct
                  className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-1000 ease-out"
                  alt="Flexible Packaging Factory"
                />
              </div>

              {/* Floating Stat Card */}
              <div className="absolute bottom-6 left-6 z-20 bg-white/95 backdrop-blur-sm p-6 shadow-xl border-l-4 border-indigo-600 max-w-[200px] hover:-translate-y-1 transition-transform duration-300">
                <p className="text-3xl font-black text-slate-900">
                  400<span className="text-lg text-slate-500 ml-1">MT</span>
                </p>
                <p className="text-xs font-bold text-slate-600 uppercase tracking-wider mt-1">
                  Monthly Capacity
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* 2. THE COMPANY STORY */}
      <section className="py-20 md:py-32 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="max-w-4xl"
          >
            <h4 className="text-indigo-600 font-bold uppercase tracking-widest mb-4 text-sm md:text-base">
              Who We Are
            </h4>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-8 tracking-tighter leading-tight">
              At the forefront of the flexible packaging industry.
            </h2>
            <div className="text-lg text-slate-600 space-y-6 leading-relaxed font-medium">
              <p>
                Nageshwar Flexi Pack Pvt. Ltd. (NFPPL) specialises in
                high-quality gravure printing. With deep relevant experience in
                the Flexible Packing Industry, we have positioned ourselves as a
                key partner for brands looking for reliability and precision.
              </p>
              <p>
                Our state-of-the-art technology enables us to remain at the
                forefront of our industry and provide the best solutions to all
                the new challenges presented by our customers. We strive to meet
                every customer's technical demand and design requirements for
                utmost satisfaction.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. LEADERSHIP & VISION */}
      <section className="py-20 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            {/* Left: Director Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative order-2 md:order-1"
            >
              <div className="aspect-[3/4] md:aspect-[4/5] bg-slate-200 shadow-2xl border-8 border-white flex items-center justify-center overflow-hidden relative">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentDirectorIndex}
                    src={directors[currentDirectorIndex].image}
                    alt={directors[currentDirectorIndex].name}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover absolute inset-0"
                  />
                </AnimatePresence>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 md:-right-10 bg-amber-400 p-6 md:p-8 shadow-xl z-10">
                <p className="text-slate-900 font-black text-lg md:text-xl uppercase tracking-widest leading-none">
                  Visionary
                  <br />
                  Leadership
                </p>
              </div>
            </motion.div>

            {/* Right: The Quote */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-1 md:order-2"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentDirectorIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-bold text-slate-900 mb-8">
                    {directors[currentDirectorIndex].heading}
                  </h2>
                  <blockquote className="border-l-8 border-indigo-600 pl-6 md:pl-8 py-2 bg-white/50 md:bg-transparent rounded-r-lg md:rounded-none">
                    <p className="text-3xl md:text-5xl text-slate-800 font-black italic leading-tight mb-6">
                      {directors[currentDirectorIndex].quote}
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="h-1 w-12 bg-slate-300"></div>
                      <footer>
                        <p className="text-slate-900 font-bold text-lg md:text-xl">
                          {directors[currentDirectorIndex].name}
                        </p>
                        <p className="text-slate-500 font-medium uppercase tracking-wider text-xs md:text-sm">
                          {directors[currentDirectorIndex].title}
                        </p>
                      </footer>
                    </div>
                  </blockquote>
                  <p className="mt-8 text-slate-600 font-medium leading-relaxed min-h-[120px]">
                    {directors[currentDirectorIndex].description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Manual Dot Navigation for Directors */}
              <div className="flex gap-3 mt-6 border-t border-slate-200 pt-6">
                {directors.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentDirectorIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentDirectorIndex === idx
                        ? "bg-indigo-600 w-8"
                        : "bg-slate-300 hover:bg-slate-400 w-2"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. INFRASTRUCTURE & SCALE */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 md:mb-20">
            <h4 className="text-indigo-600 font-bold uppercase tracking-widest mb-4">
              Infrastructure
            </h4>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tighter">
              Built for efficient execution.
            </h2>
            <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Sound infrastructure is important for the growth of a company. At
              NFPPL, we have developed a strong infrastructure equipped with the
              latest machinery and technology.
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {[
              { val: "1 Lac", label: "Sq Ft Total Area" },
              { val: "40k", label: "Sq Ft Mfg Shed" },
              { val: "200", unit: "KW", label: "Solar Plant Capacity" },
              { val: "400", unit: "MT", label: "Monthly Capacity" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="bg-slate-50 p-4 sm:p-8 md:p-10 shadow-sm border border-slate-100 text-center hover:bg-slate-900 hover:text-white group transition-all duration-300 rounded-sm cursor-default"
              >
                <h3 className="text-2xl sm:text-4xl md:text-5xl font-black text-indigo-900 group-hover:text-amber-400 mb-2 md:mb-4 transition-colors">
                  {stat.val}
                  <span className="text-2xl">{stat.unit}</span>
                </h3>
                <p className="text-slate-600 group-hover:text-slate-300 font-bold uppercase tracking-wider text-xs md:text-sm">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-12 bg-indigo-900 text-white p-6 md:p-8 text-center flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 shadow-xl rounded-sm"
          >
            <span className="bg-amber-400 text-slate-900 font-bold px-4 py-1 uppercase tracking-wider text-[10px] md:text-xs rounded-full">
              Expansion Alert
            </span>
            <p className="text-base md:text-lg font-medium">
              We shall soon be adding a new manufacturing facility having 50,000
              sq. feet working area.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 5. TECHNOLOGY & MACHINERY */}
      <section className="py-20 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 md:mb-16 border-l-8 border-amber-400 pl-6 md:pl-8">
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tighter mb-4">
              High Calibre Machinery
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl">
              Our facility in Kanpur is equipped with leading-edge technology to
              ensure precision in every print.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Rotogravure Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-10 border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">
                Rotogravure Printing
              </h3>
              <ul className="space-y-4 text-slate-600 font-medium">
                {[
                  "C Trivedi Rotogravure Printing Machine with Web Liner.",
                  "High speed Pelican Rotogravure shaftless printing machine.",
                  "Auto registration controller and ink circulating tanks for consistent colour shade.",
                  "Specialized UV curable inks with metalized finish capabilities.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-amber-400 text-xl mt-[-2px]">▪</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Lamination Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-10 border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">
                Lamination & Pouching
              </h3>
              <ul className="space-y-4 text-slate-600 font-medium">
                {[
                  "High Speed Solvent Less Lamination Machine with Twin Adhesive Mixer.",
                  "Advanced Slitting Machine with Trim Winder.",
                  "Capable of handling aluminium foil without wrinkles.",
                  "Producing pouches as big as 1100 x 1000 mm size.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-indigo-600 text-xl mt-[-2px]">▪</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. QUALITY & TESTING (AMBER HIGHLIGHT) */}
      <section className="py-20 md:py-32 bg-amber-400 text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="font-bold uppercase tracking-widest mb-4 opacity-80">
                Quality & Testing
              </h4>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-tight">
                Quality is the core of our business.
              </h2>
              <p className="text-lg md:text-xl font-medium mb-6 leading-relaxed">
                Our quality control department is fully equipped to handle all
                necessary tests using latest testing equipment.
              </p>
              <p className="text-lg mb-8 leading-relaxed opacity-90">
                All incoming raw material, semi-finished & finished goods
                undergo thorough testing for its quality using our standard
                operating procedure so that a defect-free product goes out of
                our manufacturing premises.
              </p>
            </motion.div>

            <motion.div
              initial={{ scale: 0.9, rotate: 0 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }} // Slightly faster transition for snappier feel
              className="aspect-[4/3] bg-slate-900 flex items-center justify-center text-slate-400 font-bold text-xl shadow-2xl overflow-hidden rounded-sm border-4 border-white relative group"
            >
              {/* Normal Fade Auto Slider */}
              <div className="relative w-full h-full">
                <AnimatePresence>
                  <motion.img
                    key={currentImageIndex}
                    src={qualityImages[currentImageIndex]}
                    alt={`Quality Lab ${currentImageIndex + 1}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Left Arrow */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white text-slate-900 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 19.5L8.25 12l7.5-7.5"
                    />
                  </svg>
                </button>

                {/* Right Arrow */}
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white text-slate-900 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.25 4.5l7.5 7.5-7.5 7.5"
                    />
                  </svg>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* 7. CALL TO ACTION */}
      <section className="py-24 bg-slate-900 text-center relative overflow-hidden">
        {/* Background glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/20 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-10 tracking-tighter leading-tight">
            Ready to experience our infrastructure firsthand?
          </h2>
          <Link
            to="/contact"
            className="inline-block bg-indigo-600 text-white px-10 py-5 font-black text-lg tracking-wide uppercase hover:bg-amber-400 hover:text-slate-900 transition-colors shadow-2xl rounded-sm hover:-translate-y-1 transform duration-200"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
