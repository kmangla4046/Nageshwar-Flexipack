import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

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
      title: "Director, NFPL",
      image: "/Shubham-Tandon.jpeg",
      quote: `"Create. Enhance. Sustain."`,
      description: `Under Mr. Tandon's leadership, NFPL has grown to serve diverse industries ranging from Food & Beverages to Hygiene & Personal Care, ensuring that every product we package is protected and presented perfectly.`,
      heading: "Driven by a clear mission.",
    },
    {
      name: "Ms. Arushi Garg Tandon",
      title: "Director, NFPL",
      image: "/Arushi-Garg-Tandon.jpeg",
      quote: `"Innovate. Empower. Deliver."`,
      description: `Ms. Arushi brings a strategic edge to NFPL's operations, focusing on building sustainable client relationships and integrating modern organizational practices to drive the company's continuous expansion.`,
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
    <div className="font-sans text-slate-800 bg-theme-bg selection:bg-theme-subtle selection:text-theme-dark overflow-x-hidden">
      {/* 1. ABOUT HERO SECTION */}
      <header className="relative min-h-[85vh] flex items-center border-t-4 border-theme-subtle overflow-hidden bg-theme-bg pt-20 pb-12">
        {/* Mobile Gradient Overlay */}
        <div className="absolute top-0 left-0 w-full h-1/5 bg-gradient-to-b from-theme-subtle/20 to-transparent md:hidden z-0 pointer-events-none" />
        
        {/* Left accent border (desktop) */}
        <div className="absolute left-0 top-0 h-full w-1.5 bg-theme-subtle z-20 hidden md:block" />
        
        {/* Slanted dark green backgrounds */}
        <div className="absolute top-0 right-0 w-full md:w-[60%] lg:w-[45%] h-full bg-theme-dark transform translate-x-[15%] lg:translate-x-[10%] -skew-x-12 z-0 hidden md:block" />
        <div className="absolute top-0 right-0 w-[16%] lg:w-[11%] h-full bg-theme-dark z-0 hidden md:block" />
        
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgb(0, 0, 0) 1px, transparent 1px), linear-gradient(90deg, rgb(0, 0, 0) 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />
        
        {/* Left Side: Image and Monthly Capacity */}
        <div className="absolute left-0 top-0 h-full w-[55%] lg:w-[60%] z-10 hidden md:flex items-center pl-8 lg:pl-16">
          <motion.div
            initial={{ opacity: 0, x: -55 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-[55%] max-w-[420px] relative"
          >
            <div className="aspect-[4/5] shadow-2xl border-4 overflow-hidden relative group rounded-sm bg-green-100 border-white">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent z-10" />
              <img
                className="w-full h-full scale-125 object-cover opacity-90 group-hover:scale-150 transition-transform duration-1000 ease-out"
                alt="Flexible Packaging Factory"
                src="/training.jpeg"
              />
              
              {/* Capacity Card */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 p-4 sm:p-6 shadow-xl border-l-4 border-theme-subtle max-w-[180px] sm:max-w-[200px] hover:-translate-y-1 transition-transform duration-300 bg-white/95">
                <p className="text-2xl sm:text-3xl font-black text-theme-dark">
                  600<span className="text-base sm:text-lg text-slate-500 ml-1">MT</span>
                </p>
                <p className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">
                  Monthly Capacity
                </p>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Right Side: Text & Actions */}
        <div className="absolute inset-0 md:left-auto md:right-0 md:w-[38%] lg:w-[34%] z-20 flex items-center justify-center px-8 md:justify-end md:pr-8 lg:pr-16 bg-theme-dark/80 md:bg-transparent">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="w-full flex flex-col items-center text-center md:items-end md:text-right"
          >
            {/* Trust Badge */}
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 font-bold px-4 py-1 mb-8 rounded-full uppercase tracking-wider text-[10px] md:text-xs shadow-none bg-theme-subtle/20 text-theme-subtle">
                <span className="w-2 h-2 rounded-full animate-pulse bg-theme-subtle" />
                ISO &amp; HACCP Certified
              </div>
            </motion.div>
            
            {/* Main Title */}
            <motion.h1
              variants={fadeInUp}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-black leading-tight mb-6 tracking-tighter text-white"
            >
              COMPLETE <br />
              <span className="text-theme-subtle">FLEXIBLE PACKAGING</span><br />
              SOLUTIONS.
            </motion.h1>
            
            {/* Description */}
            <motion.p
              variants={fadeInUp}
              className="text-sm md:text-base mb-10 max-w-sm font-medium border-l-4 md:border-l-0 md:border-r-4 pl-5 md:pl-0 md:pr-5 leading-relaxed border-theme-subtle text-theme-bg/90"
            >
              Specialising in 2 PLY, 3 PLY, 4 PLY Paper Laminate &amp; Pouches
            </motion.p>
            
            {/* CTA Button */}
            <motion.div variants={fadeInUp}>
              <Link
                className="px-6 py-3 md:px-8 md:py-4 font-black text-sm md:text-base transition-all duration-300 shadow-none text-center rounded-sm uppercase tracking-wide inline-block bg-theme-bg text-theme-dark hover:bg-theme-light"
                to="/products"
              >
                View Product Range
              </Link>
            </motion.div>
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

      {/* 2. THE COMPANY STORY */}
      <section className="py-20 md:py-32 bg-theme-bg border-b border-[#e8e8e0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="max-w-4xl"
          >
            <h4 className="text-theme-subtle font-bold uppercase tracking-widest mb-4 text-sm md:text-base">
              Who We Are
            </h4>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-8 tracking-tighter leading-tight text-theme-dark">
              At the forefront of the flexible packaging industry.
            </h2>
            <div className="text-lg space-y-6 leading-relaxed font-medium text-charcoal-400">
              <p>
                Nageshwar FlexiPack Pvt. Ltd. specialises in high-quality Roto
                Gravure printing. With deep relevant experience in the Flexible
                Packing Industry, we have positioned ourselves as a key partner
                for brands looking for reliability and precision.
              </p>
              <p>
                Our state-of-the-art technology enables us to remain at the
                forefront of our industry and provide the best solutions to all
                the new challenges presented by our customers.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. LEADERSHIP & VISION */}
      <section className="py-20 md:py-32 bg-[#f2fbf4]">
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
              <div className="aspect-[4/3] sm:aspect-[3/4] md:aspect-[4/5] shadow-2xl border-4 md:border-8 flex items-center justify-center overflow-hidden relative bg-[#e6f6eb] border-theme-light">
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
              <div className="absolute -bottom-6 -right-6 md:-right-10 bg-theme-dark p-6 md:p-8 shadow-xl z-10 hidden sm:block text-white">
                <p className="font-black text-lg md:text-xl uppercase tracking-widest leading-none">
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
                  <h2 className="text-3xl font-bold mb-8 text-theme-dark">
                    {directors[currentDirectorIndex].heading}
                  </h2>
                  <blockquote className="border-l-8 border-theme-subtle pl-6 md:pl-8 py-2 bg-white/50 md:bg-transparent rounded-r-lg md:rounded-none">
                    <p className="text-2xl md:text-4xl lg:text-5xl font-black italic leading-tight mb-6 break-words hyphens-auto text-theme-dark">
                      {directors[currentDirectorIndex].quote}
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="h-1 w-12 bg-theme-light"></div>
                      <footer>
                        <p className="font-bold text-lg md:text-xl text-[#0f4425]">
                          {directors[currentDirectorIndex].name}
                        </p>
                        <p className="text-[#b5903a] font-medium uppercase tracking-wider text-xs md:text-sm">
                          {directors[currentDirectorIndex].title}
                        </p>
                      </footer>
                    </div>
                  </blockquote>
                  <p className="mt-8 font-medium leading-relaxed min-h-[120px] text-sm md:text-base text-charcoal-400">
                    {directors[currentDirectorIndex].description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Manual Dot Navigation for Directors */}
              <div className="flex gap-3 mt-6 border-t pt-6 border-theme-light">
                {directors.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentDirectorIndex(idx)}
                    className="p-2 -m-2 group flex items-center justify-center"
                    aria-label={`Go to slide ${idx + 1}`}
                  >
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        currentDirectorIndex === idx
                          ? "bg-theme-subtle w-8"
                          : "h-2 w-2 bg-[#8dd4a0] group-hover:bg-[#5ab874]"
                      }`}
                    />
                  </button>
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
            <h4 className="text-theme-dark font-bold uppercase tracking-widest mb-4">
              Infrastructure
            </h4>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tighter">
              Built for efficient execution.
            </h2>
            <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Sound infrastructure is important for the growth of a company. At
              NFPL, we have developed a strong infrastructure equipped with the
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
              { val: "600", unit: "MT", label: "Monthly Capacity" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="bg-theme-bg p-4 sm:p-8 md:p-10 shadow-sm border border-[#e8e8e0] text-center hover:bg-theme-dark hover:text-white group transition-all duration-300 rounded-sm cursor-default"
              >
                <h3 className="text-2xl sm:text-4xl md:text-5xl font-black text-theme-dark group-hover:text-theme-subtle mb-2 md:mb-4 transition-colors">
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
            className="mt-12 bg-theme-dark text-white p-6 md:p-8 text-center flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 shadow-xl rounded-sm"
          >
            <span className="bg-theme-subtle text-theme-dark font-bold px-4 py-1 uppercase tracking-wider text-[10px] md:text-xs rounded-full">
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
      <section className="py-20 md:py-32 bg-theme-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 md:mb-16 border-l-8 border-theme-subtle pl-6 md:pl-8">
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
              className="bg-white p-8 md:p-10 border border-[#e8e8e0] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 border-b border-[#e8e8e0] pb-4">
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
                    <span className="text-theme-subtle text-xl mt-[-2px]">▪</span>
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
              className="bg-white p-8 md:p-10 border border-[#e8e8e0] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 border-b border-[#e8e8e0] pb-4">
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
                    <span className="text-theme-dark text-xl mt-[-2px]">▪</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. QUALITY & TESTING */}
      <section className="py-20 md:py-32 bg-theme-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="font-bold uppercase tracking-widest mb-4 text-theme-subtle opacity-90">
                Quality &amp; Testing
              </h4>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-tight text-white">
                Quality is the core of our business.
              </h2>
              <p className="text-lg md:text-xl font-bold mb-6 leading-relaxed text-theme-bg">
                Our quality control department is fully equipped to handle all
                necessary tests using latest testing equipment.
              </p>
              <p className="text-lg mb-8 leading-relaxed text-theme-bg/90">
                All incoming raw material, semi-finished &amp; finished goods
                undergo thorough testing for its quality using our standard
                operating procedure so that a defect-free product goes out of
                our manufacturing premises.
              </p>
            </motion.div>

            <motion.div
              initial={{ scale: 0.9, rotate: 0 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="aspect-[4/3] bg-theme-dark flex items-center justify-center text-theme-light font-bold text-xl shadow-2xl overflow-hidden rounded-sm border-4 border-white relative group"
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
      <section className="py-24 bg-theme-bg text-center relative overflow-hidden">
        {/* Background glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-theme-subtle/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold text-theme-dark mb-10 tracking-tighter leading-tight">
            Ready to experience our infrastructure firsthand?
          </h2>
          <Link
            to="/contact"
            className="inline-block bg-theme-dark text-theme-bg px-10 py-5 font-black text-lg tracking-wide uppercase hover:bg-[#0f4425] transition-all shadow-2xl rounded-sm hover:-translate-y-1 transform duration-200"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
