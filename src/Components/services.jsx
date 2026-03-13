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
    <div className="font-sans text-slate-800 bg-white selection:bg-amber-400 selection:text-slate-900 overflow-x-hidden">
      {/* 1. SERVICES HERO */}
      <header className="relative bg-slate-900 pt-24 pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
        <div className="absolute top-0 right-0 w-full md:w-2/3 h-full bg-indigo-900 transform translate-x-1/4 -skew-x-12 z-0 opacity-40"></div>
        <div className="absolute top-20 left-10 w-64 h-64 bg-amber-500 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-block bg-white/10 backdrop-blur-md border border-white/20 text-amber-400 font-bold px-6 py-2 mb-8 rounded-full uppercase tracking-widest text-xs shadow-lg">
              Capabilities & Infrastructure
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-black text-white leading-[0.9] mb-8 tracking-tighter uppercase">
              Engineered for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200">
                Precision.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 font-medium leading-relaxed max-w-2xl mx-auto">
              From pixel-perfect pre-press design to the final custom pouch, we
              control the entire flexible packaging lifecycle under one massive
              roof.
            </p>
          </motion.div>
        </div>
      </header>

      {/* 2. SUBSTRATES MARQUEE / TICKER */}
      <section className="bg-amber-400 py-6 border-b-4 border-slate-900 overflow-hidden relative">
        <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite]">
          {[...substrates, ...substrates, ...substrates].map((item, idx) => (
            <div key={idx} className="flex items-center mx-4 md:mx-8">
              <span className="text-lg md:text-2xl font-black text-slate-900 uppercase tracking-widest">
                {item}
              </span>
              <span className="ml-8 md:ml-16 text-slate-900/30 text-lg md:text-2xl">✦</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. DEEP DIVE ALTERNATING SECTIONS */}
      <section className="py-24 bg-slate-50">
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
                  className={`absolute top-0 ${isEven ? "right-0 md:left-0" : "left-0 md:right-0"} -translate-y-10 lg:-translate-y-20 text-[10rem] lg:text-[18rem] font-black text-slate-200/50 leading-none select-none pointer-events-none z-0`}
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
                  <h4 className="text-amber-500 font-bold text-xl mb-2 tracking-widest">
                    {service.title}
                  </h4>
                  <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tighter leading-tight">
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
                        className="flex items-start gap-4 p-4 bg-white border border-slate-100 shadow-sm rounded-sm hover:border-indigo-200 hover:shadow-md transition-all"
                      >
                        <span className="text-indigo-600 bg-indigo-50 p-1 rounded-sm">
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
                    className={`aspect-[4/3] bg-slate-800 shadow-2xl relative group overflow-hidden border-8 border-white ${isEven ? "rounded-tl-[100px]" : "rounded-tr-[100px]"}`}
                  >
                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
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

      {/* 4. THE NFPPL ADVANTAGE (Dark Section) */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative lines */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
              Why choose our facility?
            </h2>
            <p className="text-xl text-slate-400 font-medium max-w-2xl mx-auto">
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
                desc: "400 MT monthly production capacity ensures we can handle bulk orders.",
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
                className="bg-slate-800 border border-slate-700 p-6 md:p-8 hover:bg-slate-800/80 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-4xl md:text-5xl mb-4 md:mb-6">{adv.icon}</div>
                <h3 className="text-lg md:text-2xl font-bold text-white mb-2 md:mb-4">
                  {adv.title}
                </h3>
                <p className="text-slate-400 font-medium leading-relaxed text-xs md:text-base">
                  {adv.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h4 className="text-indigo-600 font-bold uppercase tracking-widest mb-4">
            Next Steps
          </h4>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-10 tracking-tighter">
            See what these machines can produce.
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link
              to="/products"
              className="bg-slate-900 text-white px-10 py-5 font-black text-lg tracking-wide uppercase hover:bg-amber-400 hover:text-slate-900 transition-colors shadow-xl rounded-sm"
            >
              View Our Products
            </Link>
            <Link
              to="/contact"
              className="bg-white border-2 border-slate-900 text-slate-900 px-10 py-5 font-black text-lg tracking-wide uppercase hover:bg-slate-100 transition-colors rounded-sm"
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
