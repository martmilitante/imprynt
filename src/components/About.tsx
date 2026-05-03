"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger, slideLeft, slideRight, cardPop, viewport } from "@/lib/motion";

const stats = [
  { value: "10+",  label: "Years in Service", cls: "stat-cyan"    },
  { value: "10k+", label: "Completed Orders", cls: "stat-magenta" },
  { value: "99%",  label: "Satisfaction",     cls: "stat-yellow"  },
];

export function About() {
  return (
    <section className="py-24 px-6 sm:px-12 md:px-24 bg-[#f5f6fa]" id="about">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
        {/* Text */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold text-[#d81b60] uppercase tracking-widest mb-4">Our Story</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-6">About Imprynt</motion.h2>
          <motion.p variants={fadeUp} className="text-base text-[#6b7280] mb-4 leading-relaxed">
            Founded with a passion for quality and speed, Imprynt is your go-to destination for high-quality
            prints for business and personal needs. From vibrant tarpaulins to elegant business cards,
            we ensure every print makes a lasting impression.
          </motion.p>
          <motion.p variants={fadeUp} className="text-base text-[#6b7280] mb-10 leading-relaxed">
            Our mission is simple: fast, reliable, and bold printing solutions that help your brand stand out.
            We combine state-of-the-art technology with an unwavering commitment to customer satisfaction.
          </motion.p>

          {/* Stat badges */}
          <motion.div
            className="flex flex-wrap gap-5"
            variants={stagger}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={cardPop}
                className={`${stat.cls} w-28 h-28 rounded-2xl flex flex-col items-center justify-center text-center`}
              >
                <span className="text-2xl font-bold">{stat.value}</span>
                <span className="text-xs mt-1 px-2 leading-tight opacity-80">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* About image */}
        <motion.div
          variants={slideRight}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="rounded-3xl overflow-hidden relative h-96 border border-[#e5e7eb]"
        >
          <img
            src="https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800&auto=format&fit=crop"
            alt="Printing press in action"
            className="w-full h-full object-cover"
          />
          {/* CMY color strip at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-2 flex">
            <div className="flex-1 bg-[#00bcd4]" />
            <div className="flex-1 bg-[#d81b60]" />
            <div className="flex-1 bg-[#fdd835]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
