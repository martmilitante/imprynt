"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, stagger, cardPop, viewport } from "@/lib/motion";

const products = [
  { title: "Premium Business Cards", description: "Matte or Glossy finish",             price: "$15",      accent: "cyan",    img: "https://images.unsplash.com/photo-1572502742703-a3049c7283b7?w=400&auto=format&fit=crop" },
  { title: "Custom Mugs",            description: "11oz ceramic mugs with your design",  price: "$10",      accent: "magenta", img: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&auto=format&fit=crop" },
  { title: "Personalized T-Shirts",  description: "Cotton tees, full-color print",       price: "$20",      accent: "yellow",  img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&auto=format&fit=crop" },
  { title: "Vinyl Stickers",         description: "Die-cut, waterproof stickers",        price: "$5",       accent: "cyan",    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&auto=format&fit=crop" },
  { title: "Event Tarpaulins",       description: "Durable, high-resolution prints",     price: "$25",      accent: "magenta", img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&auto=format&fit=crop" },
  { title: "Custom Invitations",     description: "Elegant cards for any occasion",      price: "$1.50 ea", accent: "yellow",  img: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=400&auto=format&fit=crop" },
];

const accentColors: Record<string, { price: string; bg: string; border: string; btn: string }> = {
  cyan:    { price: "text-[#006978]", bg: "bg-[#e0f7fa]", border: "cmy-card-cyan",    btn: "btn-cyan"    },
  magenta: { price: "text-[#b0003a]", bg: "bg-[#fce4ec]", border: "cmy-card-magenta", btn: "btn-magenta" },
  yellow:  { price: "text-[#c79100]", bg: "bg-[#fffde7]", border: "cmy-card-yellow",  btn: "btn-yellow"  },
};

export function Products() {
  return (
    <section className="py-24 px-6 sm:px-12 md:px-24 bg-white" id="products">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold text-[#d81b60] uppercase tracking-widest mb-3">Fresh Off The Press</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-[#1a1a2e]">Featured Products</motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {products.map((product, index) => {
            const a = accentColors[product.accent];
            return (
              <motion.div
                key={index}
                variants={cardPop}
                className={`cmy-card ${a.border} rounded-2xl flex flex-col overflow-hidden hover:scale-[1.02] transition-transform`}
              >
                {/* Product image */}
                <div className="mx-5 mt-5 rounded-xl h-36 overflow-hidden">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5 flex flex-col flex-1 gap-2">
                  <h3 className="font-semibold text-base text-[#1a1a2e]">{product.title}</h3>
                  <p className="text-sm text-[#6b7280] flex-1">{product.description}</p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#e5e7eb]">
                    <span className={`text-xl font-bold ${a.price}`}>{product.price}</span>
                    <Link
                      href="#contact"
                      className={`px-4 py-2 rounded-xl text-sm font-semibold ${a.btn}`}
                    >
                      Order Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

