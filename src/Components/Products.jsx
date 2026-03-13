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
    category: "Pouches",
    desc: "Features a bottom gusset, allowing it to stand upright on shelves. Perfect for premium display of FMCG products.",
    tags: ["High Visibility", "Food Safe", "Customizable"],
    img: "/Stand-up-pouch.png",
  },
  {
    id: 2,
    name: "Laminated Printed Roll",
    category: "Roll Stock",
    desc: "High-quality, multi-layer laminated film delivered in rolls for your automated Form-Fill-Seal (FFS) machines.",
    tags: ["High Speed FFS", "Up to 200 Microns", "Vivid Print"],
    img: "laminatedRolls.jpeg",
  },
  {
    id: 3,
    name: "Ziplock / Zipper Pouch",
    category: "Pouches",
    desc: "Resealable convenience that keeps contents fresh. Widely used for premium snacks, pet food, and dry goods.",
    tags: ["Resealable", "Extended Freshness", "Premium"],
    img: "/Zipper-pouch.jpg",
  },
  {
    id: 4,
    name: "Vacuum Pouch",
    category: "Pouches",
    desc: "High-barrier packaging designed to remove air and extend shelf life. Essential for meat, cheese, and sensitive products.",
    tags: ["High Oxygen Barrier", "Puncture Resistant"],
    img: "vacuum.jpeg",
  },
  {
    id: 5,
    name: "Three Side Seal Pouch",
    category: "Pouches",
    desc: "A cost-effective, flat pouch sealed on three sides. Ideal for single-serve items, spices, and confectionary.",
    tags: ["Economical", "Space Saving", "Versatile"],
    img: "Three-side-seal-pouch.png",
  },
  {
    id: 6,
    name: "Centre Seal Pouch",
    category: "Pouches",
    desc: "Traditional fin-seal pouch. Highly efficient for high-speed automated packing of chips, dal, and grains.",
    tags: ["High Volume", "Classic Format", "Snack Industry"],
    img: "/Centre-seal-pouch.jpg",
  },
  {
    id: 7,
    name: "Paper Pouch",
    category: "Specialty",
    desc: "A hybrid structure combining the rustic, organic look of kraft paper with the high-barrier protection of inner laminates.",
    tags: ["Organic Look", "High Barrier", "Premium Shelf Appeal"],
    img: "paper.jpeg",
  },
  {
    id: 8,
    name: "Side Gusseted Pouch",
    category: "Pouches",
    desc: "Expands on the sides to accommodate bulkier items. The industry standard for coffee and tea packaging.",
    tags: ["Bulk Capacity", "Aroma Protection", "Stable Shape"],
    img: "/side-gusset.jpeg",
  },
  {
    id: 9,
    name: "HDPE Sack Bag",
    category: "Specialty",
    desc: "Heavy-duty woven bags designed for extreme durability. Ideal for agricultural products, cement, and bulk powders.",
    tags: ["Extreme Durability", "Bulk Transport", "Tear Resistant"],
    img: "/hdpe.jpeg",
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
    <div className="font-sans text-slate-800 bg-slate-50 selection:bg-amber-400 selection:text-slate-900 min-h-screen">
      {/* 1. CATALOG HERO */}
      <header className="bg-slate-900 pt-20 pb-16 md:pt-32 md:pb-24 border-b-8 border-amber-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="max-w-3xl mx-auto"
          >
            <h4 className="text-indigo-400 font-bold uppercase tracking-widest mb-4 text-sm">
              Product Catalog
            </h4>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6 tracking-tighter">
              Packaging that <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200">
                performs under pressure.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 font-medium leading-relaxed">
              Explore our diverse range of formats. From multi-layer laminated
              rolls to highly specialized vacuum pouches, we have the perfect
              fit for your product.
            </p>
          </motion.div>
        </div>
      </header>

      {/* 2. FILTER BAR */}
      <section className="bg-white shadow-sm sticky top-20 z-40 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-nowrap overflow-x-auto py-4 gap-2 md:gap-4 hide-scrollbar justify-start md:justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-bold text-sm tracking-wide uppercase whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-slate-900 text-amber-400 shadow-md scale-105"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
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
                  className="bg-white rounded-sm border border-slate-200 shadow-sm hover:shadow-xl transition-shadow duration-300 group flex flex-col overflow-hidden"
                >
                  {/* Product Image Area */}
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden relative">
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors duration-300 z-10"></div>
                    <img
                      src={product.img}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider text-indigo-600 shadow-sm">
                      {product.category}
                    </div>
                  </div>

                  {/* Product Info Area */}
                  <div className="p-6 md:p-8 flex flex-col flex-grow relative">
                    <h3 className="text-lg md:text-2xl font-bold text-slate-900 mb-2 md:mb-3 group-hover:text-indigo-600 transition-colors">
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
                          className="bg-slate-50 border border-slate-100 text-slate-500 px-2 py-1 text-xs font-bold uppercase tracking-wider rounded-sm"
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
                        <div className="flex items-center justify-between border-t border-slate-200 pt-3 lg:pt-4">
                          <span className="text-xs md:text-sm font-black text-slate-900 uppercase tracking-widest group-hover:text-amber-500 transition-colors">
                            Request Specs
                          </span>
                          <span className="text-amber-500 text-lg md:text-xl lg:transform lg:group-hover:translate-x-2 transition-transform duration-300 lg:delay-100">
                            &rarr;
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Fallback if a category is empty (good UX practice) */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-slate-400">
                No products found in this category.
              </h3>
              <button
                onClick={() => setActiveCategory("All")}
                className="mt-4 text-indigo-600 font-bold hover:underline"
              >
                View all products
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. CUSTOM REQUIREMENT CTA */}
      <section className="py-20 bg-amber-400">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tighter">
            Need a custom size or specific material?
          </h2>
          <p className="text-lg md:text-xl text-slate-800 font-medium mb-10 max-w-2xl mx-auto">
            Our machines are capable of producing pouches as large as 1100 x
            1000 mm and handling laminates from 10 to 200 microns. Tell us what
            you need.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-slate-900 text-white px-10 py-5 font-black text-lg tracking-wide uppercase hover:bg-white hover:text-slate-900 transition-colors shadow-xl rounded-sm"
          >
            Discuss Custom Orders
          </Link>
        </div>
      </section>
    </div>
  );
}
