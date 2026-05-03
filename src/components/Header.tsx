import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#e5e7eb]">
      <div className="max-w-6xl mx-auto flex h-16 items-center justify-between px-6 sm:px-12">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-tight text-[#1a1a2e]">
          Impr<span className="text-[#00bcd4]">y</span><span className="text-[#d81b60]">n</span><span className="text-[#fdd835]">t</span>
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex gap-8 text-sm font-medium text-[#6b7280]">
          {[
            { label: "Services", href: "#services" },
            { label: "Products", href: "#products" },
            { label: "About",    href: "#about"    },
            { label: "Contact",  href: "#contact"  },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-[#00bcd4] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="#products"
            className="hidden sm:inline-flex items-center px-5 py-2 rounded-xl text-sm font-semibold btn-outline-dark"
          >
            View Products
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center px-5 py-2 rounded-xl text-sm font-semibold btn-cyan"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </header>
  );
}
