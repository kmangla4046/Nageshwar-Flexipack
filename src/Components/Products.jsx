import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

// --- ANIMATION VARIANTS ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// --- PRODUCT DATA ENHANCED WITH DESCRIPTIONS & CATEGORIES ---
const allProducts = [
  {
    id: 1,
    name: "Stand Up Pouch",
    category: "Specialty",
    desc: "Features a bottom gusset for upright shelf display. Perfect for premium FMCG products.",
    tags: ["High Visibility", "Food Safe", "Customizable"],
    img: "/Stand-up-pouch.jpeg",
  },
  {
    id: 2,
    name: "Laminated Printed Roll",
    category: "Roll Stock",
    desc: "High-quality laminated film in rolls for automated Form-Fill-Seal (FFS) machines.",
    tags: ["High Speed FFS", "Up to 200 Microns", "Vivid Print"],
    img: "laminatedRolls.jpeg",
  },
  {
    id: 3,
    name: "Ziplock / Zipper Pouch",
    category: "Pouches",
    desc: "Resealable convenience to keep contents fresh. Used for snacks, pet food, and dry goods.",
    tags: ["Resealable", "Extended Freshness", "Premium"],
    img: "/Zipper-pouch.jpg",
  },
  {
    id: 4,
    name: "Vacuum Pouch",
    category: "Pouches",
    desc: "High-barrier vacuum packaging to extend shelf life for meat, cheese, and sensitive products.",
    tags: ["High Oxygen Barrier", "Puncture Resistant"],
    img: "vacuum.jpeg",
  },
  {
    id: 5,
    name: "Three Side Seal Pouch",
    category: "Pouches",
    desc: "Cost-effective flat pouch sealed on three sides. Ideal for single-serve items and spices.",
    tags: ["Economical", "Space Saving", "Versatile"],
    img: "Three-side-seal-pouch.png",
  },
  {
    id: 6,
    name: "Centre Seal Pouch",
    category: "Pouches",
    desc: "Fin-seal pouch designed for high-speed automated packing of snacks and grains.",
    tags: ["High Volume", "Classic Format", "Snack Industry"],
    img: "/Centre-seal-pouch.jpg",
  },
  {
    id: 7,
    name: "Paper Pouch",
    category: "Specialty",
    desc: "Combines the organic look of kraft paper with high-barrier protection of inner laminates.",
    tags: ["Organic Look", "High Barrier", "Premium Shelf Appeal"],
    img: "paper.jpeg",
  },
  {
    id: 8,
    name: "Side Gusseted Pouch",
    category: "Specialty",
    desc: "Expands on the sides for bulkier items. The industry standard for coffee and tea packaging.",
    tags: ["Bulk Capacity", "Aroma Protection", "Stable Shape"],
    img: "/side-gusset.jpeg",
  },
  {
    id: 10,
    name: "Without Zipper Pouch",
    category: "Pouches",
    desc: "Ideal for products requiring a secure seal without the need for a resealable zipper closure.",
    tags: ["Secure Seal", "Bulk Transport", "Tear Resistant"],
    img: "/withoutZipper.jpeg",
  },
  {
    id: 11,
    name: "Spout Pouch",
    category: "Specialty",
    desc: "Spouted flexible pouch ideal for packaging beverages, sauces, and cleaning liquids.",
    tags: ["Liquid Friendly", "Easy Pour", "Resealable"],
    img: "/spout-pouch.png",
  },
  {
    id: 12,
    name: "2 Layer Roll",
    category: "Roll Stock",
    desc: "2-layer laminated rolls optimized for high-speed FFS machines with optimal seal strength.",
    tags: ["Flexible", "Durable Seal"],
    img: "/2_layer_roll.jpeg",
  },
  {
    id: 13,
    name: "3 Layer Roll",
    category: "Roll Stock",
    desc: "Advanced 3-layer laminated rolls offering enhanced barrier properties for extended shelf life.",
    tags: ["High Barrier", "Extended Shelf Life"],
    img: "/3_layer_roll.png",
  },
  {
    id: 14,
    name: "2 Ply Job (Pouch)",
    category: "Pouches",
    desc: "Cost-effective 2-ply pouches suitable for standard food and non-food packaging requirements.",
    tags: ["Cost Effective", "Reliable"],
    img: "/2_ply_pouch.png",
  },
  {
    id: 15,
    name: "3 Ply Job (Pouch)",
    category: "Pouches",
    desc: "Heavy-duty 3-ply pouches designed for maximum protection against moisture, oxygen, and physical handling.",
    tags: ["Maximum Protection", "Heavy Duty"],
    img: "/3_ply_pouch.png",
  },
];

const categories = ["All", "Pouches", "Roll Stock", "Specialty"];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter logic
  const filteredProducts = allProducts.filter((product) =>
    activeCategory === "All" ? true : product.category === activeCategory,
  );

  return (
    <div className="font-sans text-slate-800 bg-theme-bg selection:bg-theme-subtle selection:text-theme-dark min-h-screen">
      {/* 1. CATALOG HERO */}
      <header className="relative min-h-[60vh] flex items-center overflow-hidden bg-theme-dark pt-20 pb-16 md:pt-32 md:pb-24 border-b-4 border-theme-subtle">
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-theme-subtle/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 font-bold px-4 py-1 mb-8 rounded-full uppercase tracking-wider text-[10px] md:text-xs bg-theme-subtle/20 text-theme-subtle">
              <span className="w-2 h-2 rounded-full animate-pulse bg-theme-subtle" />
              Product Catalog
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6 tracking-tighter">
              Packaging that{" "}
              <br className="hidden md:block" />
              <span className="text-theme-subtle">
                performs under pressure.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-theme-light font-medium leading-relaxed">
              Explore our diverse range of formats. From multi-layer laminated
              rolls to highly specialized vacuum pouches, we have the perfect
              fit for your product.
            </p>
          </motion.div>
        </div>
      </header>

      {/* 2. FILTER BAR */}
      <section className="bg-white shadow-sm sticky top-20 z-40 border-b border-[#e8e8e0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-nowrap overflow-x-auto py-4 gap-2 md:gap-4 hide-scrollbar justify-start md:justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-bold text-sm tracking-wide uppercase whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-theme-dark text-theme-subtle shadow-md scale-105"
                    : "bg-theme-bg text-theme-dark hover:bg-theme-light hover:text-theme-dark"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRODUCT GRID */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8"
          >
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={product.id}
                  className="bg-white rounded-sm border border-[#e8e8e0] shadow-sm hover:shadow-xl hover:shadow-theme-subtle/20 transition-shadow duration-300 group flex flex-col overflow-hidden"
                >
                  {/* Product Image Area */}
                  <div className="aspect-[4/3] bg-[#e6f6eb] overflow-hidden relative">
                    <div className="absolute inset-0 bg-theme-dark/0 group-hover:bg-theme-dark/5 transition-colors duration-300 z-10"></div>
                    <img
                      src={product.img}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider text-theme-dark shadow-sm">
                      {product.category}
                    </div>
                  </div>

                  {/* Product Info Area */}
                  <div className="p-6 md:p-8 flex flex-col flex-grow relative">
                    <h3 className="text-lg md:text-2xl font-bold text-theme-dark mb-2 md:mb-3 group-hover:text-[#0f4425] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-slate-600 font-medium text-xs md:text-sm leading-relaxed mb-4 md:mb-6 flex-grow line-clamp-3">
                      {product.desc}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {product.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="bg-theme-bg border border-[#e8e8e0] text-theme-dark px-2 py-1 text-xs font-bold uppercase tracking-wider rounded-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Responsive CTA */}
                    <Link
                      to="/contact"
                      state={{ product: product.name }}
                      className="mt-auto lg:absolute lg:bottom-0 lg:left-0 lg:right-0 lg:translate-y-full group-hover:translate-y-0 lg:opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out"
                    >
                      <div className="lg:bg-gradient-to-t lg:from-white lg:via-white lg:to-white/80 px-0 lg:px-8 pb-0 lg:pb-8 lg:pt-8 mt-4 lg:mt-0">
                        <div className="flex items-center justify-between border-t border-[#e8e8e0] pt-3 lg:pt-4">
                          <span className="text-xs md:text-sm font-black text-theme-dark uppercase tracking-widest group-hover:text-theme-subtle transition-colors">
                            Request Specs
                          </span>
                          <span className="text-theme-subtle text-lg md:text-xl lg:transform lg:group-hover:translate-x-2 transition-transform duration-300 lg:delay-100">
                            →
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Fallback if a category is empty */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-slate-400">
                No products found in this category.
              </h3>
              <button
                onClick={() => setActiveCategory("All")}
                className="mt-4 text-theme-dark font-bold hover:underline"
              >
                View all products
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. CUSTOM REQUIREMENT CTA */}
      <section className="py-20 bg-theme-subtle">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-theme-dark mb-6 tracking-tighter">
            Need a custom size or specific material?
          </h2>
          <p className="text-lg md:text-xl text-theme-dark font-medium mb-10 max-w-2xl mx-auto opacity-90">
            Our machines are capable of producing pouches as large as 1100 x
            1000 mm and handling laminates from 10 to 200 microns. Tell us what
            you need.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-theme-dark text-theme-bg px-10 py-5 font-black text-lg tracking-wide uppercase hover:bg-[#0f4425] hover:text-white transition-colors shadow-xl rounded-sm"
          >
            Discuss Custom Orders
          </Link>
        </div>
      </section>
    </div>
  );
}
