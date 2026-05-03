"use client";

import { Printer, Image, Coffee, BookOpen, Presentation, Paintbrush } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, stagger, cardPop, viewport } from "@/lib/motion";

const services = [
  { title: "Business Card Printing",  icon: Printer,      accent: "cyan"    },
  { title: "T-Shirt Printing",        icon: Paintbrush,   accent: "magenta" },
  { title: "Mug Sublimation",         icon: Coffee,       accent: "yellow"  },
  { title: "Tarpaulin Printing",      icon: Image,        accent: "cyan"    },
  { title: "Flyers & Brochures",      icon: BookOpen,     accent: "magenta" },
  { title: "Custom Design Services",  icon: Presentation, accent: "yellow"  },
];

const accentMap: Record<string, { card: string; icon: string }> = {
  cyan:    { card: "cmy-card-cyan",    icon: "icon-cyan"    },
  magenta: { card: "cmy-card-magenta", icon: "icon-magenta" },
  yellow:  { card: "cmy-card-yellow",  icon: "icon-yellow"  },
};

export function Services() {
  return (
    <section className="py-24 px-6 sm:px-12 md:px-24 bg-[#f5f6fa]" id="services">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold text-[#00bcd4] uppercase tracking-widest mb-3">What We Do</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-[#1a1a2e]">Our Services</motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            const a = accentMap[service.accent];
            return (
              <motion.div
                key={index}
                variants={cardPop}
                className={`cmy-card ${a.card} rounded-2xl p-8 flex flex-col items-center text-center gap-5 hover:scale-[1.02] transition-transform`}
              >
                <div className={`${a.icon} w-16 h-16 rounded-2xl flex items-center justify-center`}>
                  <Icon size={26} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-[#1a1a2e]">{service.title}</h3>
                <p className="text-sm text-[#6b7280] leading-relaxed">
                  High-quality {service.title.toLowerCase()} tailored to your specific needs.
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
