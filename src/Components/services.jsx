import React from "react";
import { motion } from "framer-motion";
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

// --- EXPANDED SERVICES DATA ---
const detailedServices = [
  {
    id: "01",
    title: "Design & Pre-Press",
    headline: "Precision from the very first pixel.",
    desc: "Before a single drop of ink hits the substrate, our pre-press division ensures absolute accuracy. We utilize electronically engraved, digitally colour-calibrated rotogravure cylinders to guarantee perfect print reproduction.",
    points: [
      "Electronically Engraved Cylinders",
      "Digital Colour Calibration",
      "Flawless Artwork Reproduction",
    ],
    img: "/prepress.jpeg",
  },
  {
    id: "02",
    title: "Gravure Printing",
    headline: "High-speed, high-fidelity colour.",
    desc: "Our core strength lies in our advanced rotogravure printing technology. Utilizing high-speed automatic 8-colour shaftless machines, we achieve consistent, vibrant colour across massive production runs.",
    points: [
      "High-speed Pelican Shaftless Machines",
      "Auto Registration Controllers",
      "Specialized UV & Metalized Inks",
      "Ink Circulating Tanks for Consistency",
    ],
    img: "printing-machine.jpeg",
  },
  {
    id: "03",
    title: "Advanced Lamination",
    headline: "Engineered layers for ultimate protection.",
    desc: "We engineer composite layers ranging from 10 to 200 microns to protect your product from moisture, oxygen, and light. Our solvent-less machines ensure eco-friendly, food-safe packaging without wrinkling.",
    points: [
      "High Speed Solvent-Less Lamination",
      "Twin Adhesive Mixers",
      "Wrinkle-free Aluminium Foil Handling",
      "10 to 200 Micron Thickness Range",
    ],
    img: "/lamination-machine.jpeg",
  },
  {
    id: "04",
    title: "Slitting & Pouch Making",
    headline: "Formats tailored to your product.",
    desc: "The final stage transforms laminated rolls into functional packaging. Our high-capacity pouching machines can produce millions of pouches in diverse formats, capable of handling sizes up to 1100 x 1000 mm.",
    points: [
      "Advanced Slitting with Trim Winder",
      "High-Capacity Pouching Machines",
      "Massive 1100 x 1000 mm Capabilities",
      "Three-Side, Vacuum, and Stand-up Formats",
    ],
    img: "pouch-making.jpeg",
  },
];

const substrates = [
  "PET",
  "Aluminium Foil",
  "BOPP",
  "Nylon",
  "Paper",
  "CPP",
  "LDPE",
];

const Services = () => {
  return (
    <div className="font-sans text-slate-800 bg-theme-bg selection:bg-theme-subtle selection:text-theme-dark overflow-x-hidden">
      {/* 1. SERVICES HERO */}
      <header className="relative min-h-[85vh] flex items-center overflow-hidden bg-theme-bg border-t-4 border-theme-subtle pt-20 pb-12">
        {/* Left accent border */}
        <div className="absolute left-0 top-0 h-full w-1.5 bg-theme-subtle z-20 hidden md:block" />

        {/* Slanted dark green backgrounds */}
        <div className="absolute top-0 right-0 w-full md:w-[60%] lg:w-[45%] h-full bg-theme-dark transform translate-x-[15%] lg:translate-x-[10%] -skew-x-12 z-0 hidden md:block" />
        <div className="absolute top-0 right-0 w-[16%] lg:w-[11%] h-full bg-theme-dark z-0 hidden md:block" />

        {/* Grid Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />

        {/* Mobile Gradient Overlay */}
        <div className="absolute inset-0 bg-theme-dark/80 md:hidden z-0" />

        <div className="absolute inset-0 md:left-auto md:right-0 md:w-[38%] lg:w-[34%] z-20 flex items-center justify-center px-8 md:justify-end md:pr-8 lg:pr-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="w-full flex flex-col items-center text-center md:items-end md:text-right"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 font-bold px-4 py-1 mb-8 rounded-full uppercase tracking-wider text-[10px] md:text-xs bg-theme-subtle/20 text-theme-subtle">
                <span className="w-2 h-2 rounded-full animate-pulse bg-theme-subtle" />
                Capabilities & Infrastructure
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1 variants={fadeInUp} className="mb-6 tracking-tighter uppercase">
              <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-black leading-tight text-white">
                Engineered for
              </span>
              <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-black leading-tight text-theme-subtle">
                Precision.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={fadeInUp}
              className="text-sm md:text-base mb-10 max-w-sm font-medium border-l-4 md:border-l-0 md:border-r-4 pl-5 md:pl-0 md:pr-5 leading-relaxed border-theme-subtle text-theme-bg/90"
            >
              From pixel-perfect pre-press design to the final custom pouch, we
              control the entire flexible packaging lifecycle under one massive roof.
            </motion.p>

            <motion.div variants={fadeInUp}>
              <Link
                to="/products"
                className="px-6 py-3 md:px-8 md:py-4 font-black text-sm md:text-base transition-all duration-300 text-center rounded-sm uppercase tracking-wide inline-block bg-theme-bg text-theme-dark hover:bg-theme-light"
              >
                View Our Products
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

      {/* 2. SUBSTRATES MARQUEE / TICKER */}
      <section className="bg-theme-subtle py-6 border-b-4 border-theme-dark overflow-hidden relative">
        <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite]">
          {[...substrates, ...substrates, ...substrates].map((item, idx) => (
            <div key={idx} className="flex items-center mx-4 md:mx-8">
              <span className="text-lg md:text-2xl font-black text-theme-dark uppercase tracking-widest">
                {item}
              </span>
              <span className="ml-8 md:ml-16 text-theme-dark/30 text-lg md:text-2xl">✦</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. DEEP DIVE ALTERNATING SECTIONS */}
      <section className="py-24 bg-theme-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
          {detailedServices.map((service, idx) => {
            const isEven = idx % 2 === 1;

            return (
              <div
                key={service.id}
                className={`flex flex-col ${isEven ? "md:flex-row-reverse" : "md:flex-row"} gap-12 lg:gap-24 items-center relative`}
              >
                {/* Massive Background Number */}
                <div
                  className={`absolute top-0 ${isEven ? "right-0 md:left-0" : "left-0 md:right-0"} -translate-y-10 lg:-translate-y-20 text-[10rem] lg:text-[18rem] font-black text-theme-dark/10 leading-none select-none pointer-events-none z-0`}
                >
                  {service.id}
                </div>

                {/* Text Content */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="w-full md:w-1/2 relative z-10"
                >
                  <h4 className="text-theme-subtle font-bold text-xl mb-2 tracking-widest">
                    {service.title}
                  </h4>
                  <h2 className="text-3xl md:text-5xl font-extrabold text-theme-dark mb-6 tracking-tighter leading-tight">
                    {service.headline}
                  </h2>
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
                    {service.desc}
                  </p>

                  <ul className="space-y-4">
                    {service.points.map((point, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-start gap-4 p-4 bg-white border border-[#e8e8e0] shadow-sm rounded-sm hover:border-theme-subtle hover:shadow-md transition-all"
                      >
                        <span className="text-theme-dark bg-theme-subtle/20 p-1 rounded-sm">
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="3"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </span>
                        <span className="text-slate-800 font-bold">
                          {point}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                {/* Image Showcase */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="w-full md:w-1/2 relative z-10"
                >
                  <div
                    className={`aspect-[4/3] bg-theme-dark shadow-2xl relative group overflow-hidden border-8 border-white ${isEven ? "rounded-tl-[100px]" : "rounded-tr-[100px]"}`}
                  >
                    <div className="absolute inset-0 bg-theme-dark/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img
                      src={service.img}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. THE NFPL ADVANTAGE */}
      <section className="py-24 bg-[#f2fbf4] text-theme-dark relative overflow-hidden">
        {/* Decorative lines */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-theme-subtle/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-theme-subtle/30 to-transparent"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 text-theme-dark">
              Why choose our facility?
            </h2>
            <p className="text-xl text-[#555555] font-medium max-w-2xl mx-auto">
              We don't just print; we engineer packaging that performs under
              pressure.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8"
          >
            {[
              {
                title: "Scale & Capacity",
                desc: "600 MT monthly production capacity ensures we can handle bulk orders.",
                icon: "🏭",
              },
              {
                title: "Strict Quality Control",
                desc: "Dedicated testing labs for raw materials and finished goods.",
                icon: "🔬",
              },
              {
                title: "Sustainable Power",
                desc: "Powered by our own 200 KW Solar Plant, reducing carbon footprint.",
                icon: "☀️",
              },
            ].map((adv, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="bg-white border border-[#e8e8e0] p-6 md:p-8 hover:bg-theme-bg hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div className="text-4xl md:text-5xl mb-4 md:mb-6">{adv.icon}</div>
                <h3 className="text-lg md:text-2xl font-bold text-theme-dark mb-2 md:mb-4">
                  {adv.title}
                </h3>
                <p className="text-charcoal-400 font-medium leading-relaxed text-xs md:text-base">
                  {adv.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <section className="py-24 bg-theme-subtle text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h4 className="text-theme-dark font-bold uppercase tracking-widest mb-4">
            Next Steps
          </h4>
          <h2 className="text-4xl md:text-5xl font-extrabold text-theme-dark mb-10 tracking-tighter">
            See what these machines can produce.
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link
              to="/products"
              className="bg-theme-dark text-theme-bg px-10 py-5 font-black text-lg tracking-wide uppercase hover:bg-[#0f4425] transition-colors shadow-xl rounded-sm"
            >
              View Our Products
            </Link>
            <Link
              to="/contact"
              className="bg-white border-2 border-theme-dark text-theme-dark px-10 py-5 font-black text-lg tracking-wide uppercase hover:bg-theme-light transition-colors rounded-sm"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Services;
