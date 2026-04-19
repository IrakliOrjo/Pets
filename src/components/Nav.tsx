"use client";

import { useState } from "react";

const links = [
  { href: "#about", label: "Our Approach" },
  { href: "#services", label: "Small Groups" },
  { href: "#gallery", label: "Meet the Pack" },
  { href: "#contact", label: "Join Us" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-cream/90 backdrop-blur-md border-b border-sage/10 transition-all duration-300">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto tracking-tight">
        <a
          href="#"
          className="text-2xl font-bold text-terracotta flex items-center gap-2"
        >
          <span
            className="material-symbols-outlined text-sage"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            pets
          </span>
          PawsAndGo
        </a>

        <div className="hidden md:flex items-center gap-8 font-semibold">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-bark/80 hover:text-terracotta transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-flex bg-terracotta text-white px-7 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:bg-terracotta/90 transition-all text-sm"
        >
          Book a Meet &amp; Greet
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-bark p-2"
        >
          <span className="material-symbols-outlined text-3xl">
            {open ? "close" : "menu_open"}
          </span>
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-6 pt-2 flex flex-col gap-1 border-t border-sage/10 bg-cream/95">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3 px-2 rounded-2xl text-bark/80 hover:bg-sage/10 hover:text-terracotta font-semibold transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex justify-center items-center gap-2 bg-terracotta text-white px-6 py-3 rounded-full font-bold shadow-md"
          >
            Book a Meet &amp; Greet
          </a>
        </div>
      </div>
    </nav>
  );
}
