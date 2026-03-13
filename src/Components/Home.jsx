import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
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
  { value: "400 MT", label: "Monthly Capacity" },
];

const services = [
  {
    num: "01",
    title: "Design & Pre-Press",
    desc: "Electronically engraved, digitally colour calibrated rotogravure cylinders for perfect printing.",
  },
  {
    num: "02",
    title: "Gravure Printing",
    desc: "High speed automatic eight colour machines printing on a wide variety of substrates.",
  },
  {
    num: "03",
    title: "Advanced Lamination",
    desc: "Composite layers using PET, Foil, BOPP, Nylon, and Paper ranging from 10 to 200 microns.",
  },
  {
    num: "04",
    title: "Pouch Making",
    desc: "Producing millions of pouches including Three Side Seal, Vacuum, and Stand up formats.",
  },
];

const products = [
  {
    name: "Three Side Seal Pouch",
    size: "large",
    img: "/Three-side-seal-pouch.png",
  },
  { name: "Stand up Pouch", size: "small", img: "/Stand-up-pouch.png" },
  { name: "Ziplock / Zipper Pouch", size: "small", img: "/Zipper-pouch.jpg" },
  { name: "Centre Seal Pouch", size: "medium", img: "Centre-seal-pouch.jpg" },
];

const industries = [
  { title: "Food", desc: "Aata, Rice, Dal, Spices, Salt, Confectionary" },
  { title: "Pesticides & Fertilizer", desc: "Granules & Powder Packing" },
  { title: "Automobile", desc: "Auto Parts Packing, Butyl Tubes" },
  { title: "Detergent & Hygiene", desc: "Washing Powder, Soap, Personal Care" },
];

const clients = [
  "Niine",
  "Nutrise",
  "Kavila",
  "Shivtaj",
  "Zaika",
  "Patanjali",
  "Bambino",
  "Ashok Masale",
];

// --- MAIN HOME COMPONENT ---
export default function Home() {
  // 1. Parallax configuration for the Hero Image
  const heroRef = useRef(null);
  const { scrollYProgress: heroScrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroYTransform = useTransform(
    heroScrollYProgress,
    [0, 1],
    ["0%", "25%"],
  );

  // 2. Parallax configuration for Industries Served section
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
    <div className="font-sans text-slate-800 bg-white selection:bg-amber-400 selection:text-slate-900 overflow-x-hidden">
      {/* HERO SECTION */}
      <header
        ref={heroRef}
        className="relative bg-slate-50 overflow-hidden pt-24 pb-20 md:pt-32 md:pb-32"
      >
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-indigo-600 transform translate-x-1/3 -skew-x-12 z-0 opacity-90 md:opacity-100"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-12 md:gap-0">
          {/* Text Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="md:w-3/5 md:pr-8 z-20"
          >
            <div className="inline-block bg-amber-400 text-slate-900 font-bold px-4 py-1 mb-6 uppercase tracking-wider text-xs md:text-sm shadow-sm rounded-sm">
              ISO & HACCP Certified
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-[5rem] lg:text-[6.5rem] font-black text-slate-900 leading-[0.9] mb-6 tracking-tighter uppercase drop-shadow-sm">
              Nageshwar <br />
              <span className="text-indigo-600">Flexi Pack</span> <br />
              Pvt. Ltd.
            </h1>

            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-lg font-medium leading-relaxed">
              Complete flexible packaging solutions driven by state-of-the-art
              gravure printing technology.
            </p>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/products"
                className="bg-slate-900 text-white px-8 py-4 font-bold text-lg hover:bg-indigo-600 transition-colors shadow-xl text-center inline-block rounded-sm"
              >
                Explore Full Catalog
              </Link>
            </motion.div>
          </motion.div>

          {/* Animated Image Container */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-2/5 relative"
          >
            <div className="aspect-[4/5] bg-slate-200 shadow-2xl border-4 md:border-8 border-white overflow-hidden relative flex items-center justify-center text-slate-400 font-bold rounded-sm">
              <motion.div
                className="absolute inset-0 bg-slate-300 flex items-center justify-center scale-110 origin-top"
                style={{ y: heroYTransform }}
              >
                <img
                  src="/factory.jpeg"
                  alt="NFPPL Manufacturing Facility"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* OVERLAPPING STATS */}
      <section
        className="relative z-20 -mt-10 md:-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        id="about"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-indigo-800 shadow-2xl grid grid-cols-2 md:grid-cols-4 gap-[1px] border border-indigo-700"
        >
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-indigo-900 p-6 md:p-8 lg:p-12 text-center hover:bg-indigo-800 transition-colors flex flex-col justify-center group cursor-default"
            >
              <h3 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-1 md:mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </h3>
              <p className="text-amber-400 font-bold uppercase tracking-wider text-[8px] sm:text-xs opacity-80 group-hover:opacity-100">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-24 md:py-32 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col md:flex-row justify-between items-end mb-16"
          >
            <div className="max-w-2xl">
              <h4 className="text-indigo-600 font-bold uppercase tracking-widest mb-2 text-sm">
                Our Proficiencies
              </h4>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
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
                className="group bg-slate-50 p-6 sm:p-8 md:p-10 border border-slate-200 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative rounded-sm flex flex-col"
              >
                <span className="absolute top-4 right-4 md:top-6 md:right-6 text-3xl md:text-5xl font-extrabold text-slate-200 group-hover:text-amber-100 transition-colors z-0">
                  {service.num}
                </span>
                <div className="relative z-10 mt-6 md:mt-8 flex-grow flex flex-col">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 mb-2 md:mb-4 pr-6 md:pr-0">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 font-medium leading-relaxed text-sm md:text-base">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section
        className="py-24 md:py-32 bg-slate-900 text-white relative"
        id="products"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h4 className="text-amber-400 font-bold uppercase tracking-widest mb-4 text-sm">
              Product Range
            </h4>
          <h2 className="text-3xl md:text-6xl font-extrabold leading-tight tracking-tighter">
            Diverse Formats.
            <br />
            <span className="text-slate-400">Zero Compromise.</span>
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
                  // Added a fallback bg color just in case imgClass is missing
                  className={`${spanClass} ${product.imgClass || "bg-slate-800"} group relative overflow-hidden flex items-end p-4 md:p-8 shadow-lg cursor-pointer rounded-sm`}
                >
                  {/* --- NEW IMAGE BLOCK --- */}
                  {/* This checks if the image exists in the array. If yes, it renders it! */}
                  {product.img && (
                    <img
                      src={product.img}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover z-0 group-hover:scale-110 transition-transform duration-700"
                    />
                  )}

                  {/* --- UPDATED HOVER OVERLAY --- */}
                  {/* Upgraded to a dark gradient so your white text is always readable over bright images */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300 z-0"></div>

                  {/* Text Content */}
                  <div className="relative z-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 w-full">
                    <h3 className="text-lg md:text-2xl font-bold text-white mb-1 md:mb-2 drop-shadow-md">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1 md:gap-2 text-amber-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 uppercase tracking-wider text-[10px] md:text-xs">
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
                className="inline-block bg-amber-400 text-slate-900 px-10 py-5 font-black text-lg tracking-wide uppercase hover:bg-white transition-colors shadow-xl rounded-sm"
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
        className="py-24 md:py-32 bg-amber-400 relative overflow-hidden"
      >
        <motion.div
          style={{ x: xTransform }}
          className="absolute top-10 left-0 whitespace-nowrap opacity-10 pointer-events-none z-0"
        >
          <h2 className="text-[6rem] md:text-[12rem] font-black text-slate-900 leading-none">
            INDUSTRIES SERVED INDUSTRIES SERVED
          </h2>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <div className="lg:col-span-1">
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tighter">
                Packaging the world's essentials.
              </h2>
              <p className="text-lg md:text-xl text-slate-800 font-medium mb-8 leading-relaxed">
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
                  className="border-t-4 border-slate-900 pt-4 md:pt-6"
                >
                  <h3 className="text-lg md:text-3xl font-bold text-slate-900 mb-1 md:mb-2 leading-tight">
                    {ind.title}
                  </h3>
                  <p className="text-slate-800 font-medium text-xs md:text-base leading-relaxed">{ind.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT MARQUEE */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h4 className="text-slate-400 font-bold uppercase tracking-widest mb-10 text-sm">
            Trusted By Industry Leaders
          </h4>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {clients.map((client, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.1, color: "#1e293b" }}
                className="text-2xl md:text-3xl font-black text-slate-300 transition-colors cursor-default select-none"
              >
                {client}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
