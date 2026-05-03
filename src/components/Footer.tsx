"use client";

import Link from "next/link";

const quickLinks = [
  { label: "Services",  href: "#services" },
  { label: "Products",  href: "#products" },
  { label: "About Us",  href: "#about"    },
  { label: "Contact",   href: "#contact"  },
];

const contactInfo = [
  "123 Print Avenue",
  "(555) 123-4567",
  "hello@imprynt.com",
];

export function Footer() {
  return (
    <footer className="bg-[#1a1a2e] py-14 px-6 sm:px-12 md:px-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <Link href="/" className="text-2xl font-bold text-white">
            Impr<span className="text-[#00bcd4]">y</span><span className="text-[#d81b60]">n</span><span className="text-[#fdd835]">t</span>
          </Link>
          <p className="text-sm text-[#9ca3af] leading-relaxed">
            Print Fast. Print Bold. Quality printing for everyone.
          </p>
          <div className="flex gap-1.5 pt-2">
            <span className="w-8 h-1.5 rounded-full bg-[#00bcd4]" />
            <span className="w-8 h-1.5 rounded-full bg-[#d81b60]" />
            <span className="w-8 h-1.5 rounded-full bg-[#fdd835]" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-wide">Quick Links</h3>
          <ul className="space-y-3 text-sm text-[#9ca3af]">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-[#00bcd4] transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-wide">Contact Info</h3>
          <ul className="space-y-3 text-sm text-[#9ca3af]">
            {contactInfo.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold text-white mb-5 text-sm uppercase tracking-wide">Newsletter</h3>
          <p className="text-sm text-[#9ca3af] mb-4">Subscribe for offers and updates.</p>
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-[#6b7280] bg-[#252535] border border-[#2a2a3e] outline-none focus:border-[#00bcd4] transition-colors"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl text-sm font-semibold btn-cyan"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-[#2a2a3e] text-center text-sm text-[#6b7280]">
        &copy; {new Date().getFullYear()} Imprynt. All rights reserved.
      </div>
    </footer>
  );
}

