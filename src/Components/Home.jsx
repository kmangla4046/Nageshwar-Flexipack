import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";

// --- ANIMATION VARIANTS ---
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

// --- STATIC DATA ---
const stats = [
  { value: "1 Lac", label: "Sq Ft Total Area" },
  { value: "40k", label: "Sq Ft Manufacturing" },
  { value: "200 KW", label: "Solar Plant" },
  { value: "600 MT", label: "Monthly Capacity" },
];

const services = [
  {
    num: "01",
    title: "Design & Pre-Press",
    desc: "Electronically engraved, digitally colour calibrated rotogravure cylinders for perfect printing.",
    img: "/prepress.jpg",
  },
  {
    num: "02",
    title: "Gravure Printing",
    desc: "High speed automatic eight colour machines printing on a wide variety of substrates.",
    img: "/pelican-printing-machine.png",
  },
  {
    num: "03",
    title: "Advanced Lamination",
    desc: "Composite layers using PET, Foil, BOPP, Nylon, and Paper ranging from 10 to 200 microns.",
    img: "/lamination.jpg",
  },
  {
    num: "04",
    title: "Pouch Making",
    desc: "Producing millions of pouches including Three Side Seal, Vacuum, and Stand up formats.",
    img: "/pouch-making.jpeg",
  },
];

const products = [
  {
    name: "Side Gusseted Pouch",
    size: "large",
    img: "/side-gusset.jpeg",
  },
  { name: "2 Layer Roll", size: "small", img: "/2_layer_roll.jpeg" },
  { name: "Spout Pouch", size: "small", img: "/spout-pouch.png" },
  { name: "Centre Seal Pouch", size: "medium", img: "Centre-seal-pouch.jpg" },
];

const industries = [
  {
    title: "Food",
    desc: "Aata, Rice, Dal, Spices, Salt, Confectionary, Jam, Ketchup, Pickles, Candies, Biscuits",
  },
  { title: "Pesticides & Fertilizer", desc: "Granules & Powder Packing" },
  { title: "Automobile", desc: "Auto Parts Packing, Butyl Tubes" },
  { title: "Detergent & Hygiene", desc: "Washing Powder, Soap, Personal Care" },
];

const clients = [
  { name: "Ashok Masale", logo: "/ashok.jpg" },
  { name: "Niine", logo: "/niine.png" },
  { name: "Nutrise", logo: "/Nutrise.png" },
  { name: "Kapila", logo: "/kapila.jpg" },
  { name: "Zaika", logo: "/Zaika.png" },
  { name: "Patanjali", logo: "/Patanjali.png" },
  { name: "Bambino", logo: "/bambino.png" },
  { name: "Andani", logo: "/andani.png" },
];

// --- MAIN HOME COMPONENT ---
export default function Home() {
  const images = [
    "/factory(1).jpeg",
    "/factory(2).jpeg",
    "/factory(3).jpeg",
    "/factory(4).jpeg"
  ];
  
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion)");
      setPrefersReducedMotion(mediaQuery.matches);
      const listener = () => setPrefersReducedMotion(mediaQuery.matches);
      mediaQuery.addEventListener("change", listener);
      return () => mediaQuery.removeEventListener("change", listener);
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const industriesRef = useRef(null);
  const { scrollYProgress: industriesScrollYProgress } = useScroll({
    target: industriesRef,
    offset: ["start end", "end start"],
  });
  const xTransform = useTransform(
    industriesScrollYProgress,
    [0, 1],
    ["-10%", "10%"],
  );

  return (
    <div className="font-sans text-slate-800 bg-theme-bg selection:bg-theme-subtle selection:text-theme-dark overflow-x-hidden">
      {/* HERO SECTION */}
      <header
        className="relative min-h-[85vh] flex items-center overflow-hidden bg-theme-bg border-t-4 border-theme-subtle pt-20 pb-12"
      >
        {/* 1. Background Image Slider (Left side, approx. 70% width) */}
        <div className="absolute top-0 left-0 w-full md:w-[75%] lg:w-[70%] h-full z-0 pointer-events-none overflow-hidden">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 0.75, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url('${images[currentIndex]}')` }}
            />
          </AnimatePresence>
        </div>

        {/* 2. Top gradient shadow on mobile */}
        <div className="absolute top-0 left-0 w-full h-1/5 bg-gradient-to-b from-theme-subtle/20 to-transparent md:hidden z-0 pointer-events-none" />

        {/* 3. Left vertical border line */}
        <div className="absolute left-0 top-0 h-full w-1.5 bg-theme-subtle z-20 hidden md:block" />

        {/* 4. Slanted divider/bg blocks (Dark Green bg on the right, slanted towards the left) */}
        {/* Skewed main block */}
        <div className="absolute top-0 right-0 w-full md:w-[60%] lg:w-[45%] h-full bg-theme-dark transform translate-x-[15%] lg:translate-x-[10%] -skew-x-12 z-0 hidden md:block" />
        {/* Solid vertical block fill on right edge */}
        <div className="absolute top-0 right-0 w-[16%] lg:w-[11%] h-full bg-theme-dark z-0 hidden md:block" />

        {/* 5. Grid Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />

        {/* 6. Text Elements & Action button (Aligned to right on md+) */}
        <div className="absolute inset-0 md:left-auto md:right-0 md:w-[38%] lg:w-[34%] z-20 flex items-center justify-center px-8 md:justify-end md:pr-8 lg:pr-16 bg-theme-bg/60 md:bg-transparent">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="w-full flex flex-col items-center text-center md:items-end md:text-right"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 font-bold px-4 py-1 mb-8 rounded-full uppercase tracking-wider text-[10px] md:text-xs shadow-none bg-theme-subtle/20 text-theme-subtle">
                <span className="w-2 h-2 rounded-full animate-pulse bg-theme-subtle" />
                ISO & HACCP Certified
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1 variants={itemVariants} className="mb-6 tracking-tighter uppercase">
              <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-black leading-tight text-theme-dark md:text-white">
                Nageshwar FlexiPack
              </span>
              <span className="block text-[10px] sm:text-xs font-bold tracking-[0.4em] mt-2 uppercase text-theme-subtle">
                Private Limited
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] mb-6 flex items-center justify-center md:justify-end gap-2 text-theme-dark md:text-theme-light whitespace-nowrap"
            >
              Create &nbsp;·&nbsp; Enhance &nbsp;·&nbsp; Sustain
              <span className="w-8 h-[2px] inline-block bg-theme-subtle" />
            </motion.p>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-sm md:text-base mb-10 max-w-sm font-medium border-l-4 md:border-l-0 md:border-r-4 pl-5 md:pl-0 md:pr-5 leading-relaxed border-theme-subtle text-charcoal-600 md:text-theme-bg/90"
            >
              Complete flexible packaging solutions driven by state-of-the-art gravure printing technology.
            </motion.p>

            {/* Explore Button */}
            <motion.div variants={itemVariants}>
              <Link
                to="/products"
                className="px-6 py-3 md:px-8 md:py-4 font-black text-sm md:text-base transition-all duration-300 shadow-none text-center rounded-sm uppercase tracking-wide inline-block bg-theme-bg text-theme-dark hover:bg-theme-light"
              >
                Explore Full Catalog
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* 7. Scroll Indicator at bottom */}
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

      {/* OVERLAPPING STATS */}
      <section
        className="relative z-20 mt-12 md:mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        id="about"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="shadow-2xl grid grid-cols-2 md:grid-cols-4 gap-[1px] bg-theme-dark border border-[#0f4425]"
        >
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 md:p-8 lg:p-12 text-center transition-colors flex flex-col justify-center group cursor-default bg-theme-dark hover:bg-[#236b35]"
            >
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold mb-1 md:mb-2 group-hover:scale-110 transition-transform duration-300 text-theme-subtle">
                {stat.value}
              </h3>
              <p className="font-bold uppercase tracking-wider text-[7px] sm:text-[9px] opacity-80 group-hover:opacity-100 text-theme-light">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-24 md:py-32 bg-theme-bg" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col md:flex-row justify-between items-end mb-16"
          >
            <div className="max-w-2xl">
              <h4 className="text-theme-subtle font-bold uppercase tracking-widest mb-2 text-sm">
                Our Proficiencies
              </h4>
              <h2 className="text-3xl md:text-5xl font-extrabold text-theme-dark leading-tight">
                Leading-edge technology for precision packaging.
              </h2>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8"
          >
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="group hover:-translate-y-2 transition-all duration-300 relative rounded-sm flex flex-col bg-theme-bg overflow-hidden shadow-md hover:shadow-xl hover:shadow-theme-subtle/30 cursor-pointer border border-[#e8e8e0]"
              >
                <div className="w-full aspect-square md:aspect-[4/5] relative overflow-hidden bg-white flex items-center justify-center">
                  {/* Image with hover scaling */}
                  <img
                    src={service.img}
                    alt={service.title}
                    className={`w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-out mix-blend-multiply relative z-0 ${
                      idx === 1 || idx === 2 ? "p-2 md:p-4" : "p-6 md:p-8"
                    }`}
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-theme-dark via-theme-dark/60 to-transparent z-10 pointer-events-none opacity-90 group-hover:opacity-100 transition-opacity" />

                  {/* Number tag */}
                  <span className="absolute top-4 right-4 text-3xl sm:text-4xl font-extrabold text-theme-subtle/60 z-20 opacity-90 transition-colors group-hover:text-theme-subtle">
                    {service.num}
                  </span>

                  {/* Title tag */}
                  <div className="absolute bottom-6 left-0 right-0 px-4 text-center z-20">
                    <h3 className="text-xl md:text-2xl font-black text-white drop-shadow-sm uppercase tracking-wide group-hover:text-[#e6f6eb] transition-colors leading-tight">
                      {service.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section
        className="py-24 md:py-32 relative bg-theme-dark text-white"
        id="products"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h4 className="text-theme-subtle font-bold uppercase tracking-widest mb-4 text-sm">
              Product Range
            </h4>
            <h2 className="text-3xl md:text-6xl font-black leading-tight tracking-tighter text-center">
              Diverse Formats.
              <br />
              <span className="text-theme-subtle/60">Zero Compromise.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 auto-rows-[160px] md:auto-rows-[250px]">
            {products.slice(0, 4).map((product, idx) => {
              let spanClass = "col-span-1 row-span-1";
              if (product.size === "large")
                spanClass = "col-span-2 row-span-2";
              if (product.size === "medium")
                spanClass = "col-span-2 row-span-1";

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.02, zIndex: 10 }}
                  className={`${spanClass} group relative overflow-hidden flex items-end p-4 md:p-8 shadow-lg cursor-pointer rounded-sm bg-theme-dark`}
                >
                  {/* --- IMAGE BLOCK --- */}
                  {product.img && (
                    <img
                      src={product.img}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover z-0 group-hover:scale-110 transition-transform duration-700"
                    />
                  )}

                  {/* --- HOVER OVERLAY --- */}
                  <div className="absolute inset-0 bg-gradient-to-t from-theme-dark via-theme-dark/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300 z-0"></div>

                  {/* Text Content */}
                  <div className="relative z-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 w-full">
                    <h3 className="text-lg md:text-2xl font-bold text-white mb-1 md:mb-2 drop-shadow-md">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1 md:gap-2 text-theme-subtle font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 uppercase tracking-wider text-[10px] md:text-xs">
                      View Packaging <span>&rarr;</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <Link
                to="/products"
                className="inline-block bg-theme-bg text-theme-dark px-10 py-5 font-black text-lg tracking-wide uppercase hover:bg-theme-light transition-colors shadow-xl rounded-sm"
              >
                Explore Full Product Range
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES SERVED */}
      <section
        ref={industriesRef}
        className="py-24 md:py-32 bg-theme-subtle relative overflow-hidden"
      >
        <motion.div
          style={{ x: xTransform }}
          className="absolute top-10 left-0 whitespace-nowrap opacity-10 pointer-events-none z-0"
        >
          <h2 className="text-[6rem] md:text-[12rem] font-black text-theme-dark leading-none">
            INDUSTRIES SERVED INDUSTRIES SERVED
          </h2>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <div className="lg:col-span-1">
              <h2 className="text-4xl md:text-5xl font-extrabold text-theme-dark mb-6 tracking-tighter">
                Packaging the world's essentials.
              </h2>
              <p className="text-lg md:text-xl text-theme-dark font-medium mb-8 leading-relaxed">
                From FMCG to heavy industry, our tailored composite layer
                combinations protect your products.
              </p>
            </div>
            <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
              {industries.map((ind, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="border-t-4 border-theme-dark pt-4 md:pt-6"
                >
                  <h3 className="text-lg md:text-3xl font-bold text-theme-dark mb-1 md:mb-2 leading-tight">
                    {ind.title}
                  </h3>
                  <p className="text-theme-dark font-medium text-xs md:text-base leading-relaxed">{ind.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT MARQUEE */}
      <section className="py-20 bg-theme-bg border-b border-[#e8e8e0]">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h4 className="text-charcoal-400 font-bold uppercase tracking-widest mb-10 text-sm">
            Trusted By Industry Leaders
          </h4>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {clients.map((m, g) => (
              <motion.div
                key={g}
                whileHover={{ scale: 1.05 }}
                className="transition-transform cursor-default select-none flex items-center justify-center p-2"
              >
                <img
                  src={m.logo}
                  alt={m.name}
                  title={m.name}
                  className="max-h-12 md:max-h-20 max-w-[120px] md:max-w-[160px] object-contain mix-blend-multiply opacity-90 hover:opacity-100 transition-all duration-300"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
