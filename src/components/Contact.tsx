"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { fadeUp, stagger, slideLeft, slideRight, viewport } from "@/lib/motion";

const formSchema = z.object({
  name:    z.string().min(2, "Name is required"),
  email:   z.string().email("Invalid email address"),
  phone:   z.string().min(5, "Phone is required"),
  service: z.string().min(2, "Service type is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

const contactDetails = [
  { bg: "#e0f7fa", icon: "📍", label: "123 Print Avenue, Design District, NY 10001" },
  { bg: "#fce4ec", icon: "📞", label: "(555) 123-4567"                              },
  { bg: "#fffde7", icon: "✉️", label: "hello@imprynt.com"                           },
  { bg: "#e0f7fa", icon: "🕐", label: "Mon – Fri, 9:00 AM – 6:00 PM"               },
];

export function Contact() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", phone: "", service: "", message: "" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    alert("Message sent successfully!");
  }

  const inputClass = "w-full px-4 py-3 rounded-xl text-sm text-[#1a1a2e] placeholder-[#9ca3af] cmy-input";

  return (
    <section className="py-24 px-6 sm:px-12 md:px-24 bg-white" id="contact">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14">
        {/* Info side */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold text-[#00bcd4] uppercase tracking-widest mb-4">Let's Talk</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-6">Contact Us</motion.h2>
          <motion.p variants={fadeUp} className="text-base text-[#6b7280] mb-10 leading-relaxed">
            Ready to get started? Fill out the form or reach out directly to our team.
          </motion.p>

          <motion.ul variants={stagger} className="space-y-5">
            {contactDetails.map((detail, i) => (
              <motion.li key={i} variants={fadeUp} className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: detail.bg }}
                >
                  {detail.icon}
                </div>
                <span className="text-sm text-[#1a1a2e]">{detail.label}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Form side */}
        <motion.div
          variants={slideRight}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="cmy-card cmy-card-cyan rounded-3xl p-8"
        >
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <input placeholder="Your Name" className={inputClass} {...form.register("name")} />
              {form.formState.errors.name && (
                <p className="text-xs text-red-500 mt-1">{form.formState.errors.name.message}</p>
              )}
            </div>
            <div>
              <input type="email" placeholder="Email Address" className={inputClass} {...form.register("email")} />
              {form.formState.errors.email && (
                <p className="text-xs text-red-500 mt-1">{form.formState.errors.email.message}</p>
              )}
            </div>
            <input type="tel" placeholder="Phone Number" className={inputClass} {...form.register("phone")} />
            <input placeholder="Service Type (e.g. T-Shirt Printing)" className={inputClass} {...form.register("service")} />
            <div>
              <textarea
                placeholder="How can we help you?"
                rows={5}
                className={`${inputClass} resize-none`}
                {...form.register("message")}
              />
              {form.formState.errors.message && (
                <p className="text-xs text-red-500 mt-1">{form.formState.errors.message.message}</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl text-base font-semibold btn-cyan"
            >
              Send Message →
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
