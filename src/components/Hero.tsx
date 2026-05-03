"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, fadeIn, stagger, slideLeft, slideRight, viewport } from "@/lib/motion";

export function Hero() {
  return (
    <section className="bg-white py-24 px-6 sm:px-12 md:px-24 overflow-hidden">
      {/* CMY accent bar */}
      <motion.div
        className="max-w-6xl mx-auto mb-14 flex h-1.5 rounded-full overflow-hidden"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        style={{ transformOrigin: "left" }}
      >
        <div className="flex-1 bg-[#00bcd4]" />
        <div className="flex-1 bg-[#d81b60]" />
        <div className="flex-1 bg-[#fdd835]" />
      </motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col"
        >
          <motion.span
            variants={fadeUp}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-[#e0f7fa] text-[#006978] mb-6 self-start"
          >
            Professional Printing Services
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-7xl font-bold text-[#1a1a2e] leading-tight mb-6"
          >
            Print <span className="text-[#00bcd4]">Fast.</span><br />
            Print <span className="text-[#d81b60]">Bold.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="text-lg text-[#6b7280] max-w-lg mb-10 leading-relaxed"
          >
            High-quality prints for business and personal needs — crafted with
            precision, speed, and vivid color.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <Link
              href="#contact"
              className="inline-flex items-center px-8 py-3.5 rounded-2xl text-base font-semibold btn-cyan"
            >
              Get a Quote →
            </Link>
            <Link
              href="#products"
              className="inline-flex items-center px-8 py-3.5 rounded-2xl text-base font-semibold btn-outline-dark"
            >
              View Products
            </Link>
          </motion.div>
        </motion.div>

        {/* CMY overlapping circles */}
        <motion.div
          variants={slideRight}
          initial="hidden"
          animate="show"
          className="flex items-center justify-center"
        >
          <div className="relative w-72 h-72">
            <motion.div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-44 h-44 rounded-full bg-[#00bcd4]"
              style={{ mixBlendMode: "multiply" }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-44 h-44 rounded-full bg-[#d81b60]"
              style={{ mixBlendMode: "multiply" }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-44 h-44 rounded-full bg-[#fdd835]"
              style={{ mixBlendMode: "multiply" }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
