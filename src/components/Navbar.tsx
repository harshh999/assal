"use client";

import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#our-story" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#30251F] bg-[#FFF8ED]">
      <nav
        className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-4 sm:h-[88px] sm:px-6"
        aria-label="Primary navigation"
      >
        {/* Official Brand Logo — cropped & original proportions preserved */}
        <a
          href="#top"
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#701D2B]"
          aria-label="Assal LariLappa Home"
        >
          <Image
            src="/lari-lappa-logo.png"
            alt="Assal LariLappa — Lassi & More"
            width={2000}
            height={666}
            priority
            className="h-12 w-auto object-contain sm:h-16"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <div className="flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#30251F] transition-colors hover:text-[#701D2B]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#menu"
            className="inline-flex items-center rounded-md border-2 border-[#30251F] bg-[#701D2B] px-5 py-2 text-sm font-semibold text-white transition-transform duration-150 hover:bg-[#581521] active:translate-y-0.5"
          >
            Explore Menu
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#menu"
            className="inline-flex items-center rounded-md border border-[#30251F] bg-[#701D2B] px-3.5 py-2 text-xs font-semibold text-white active:translate-y-0.5"
          >
            Explore Menu
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#30251F] bg-white text-[#30251F] transition-colors hover:bg-[#E9A23B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t-2 border-[#30251F] bg-[#FFF8ED] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-md px-3 py-3 text-base font-medium text-[#30251F] transition-colors hover:bg-[#E9A23B]/25 hover:text-[#701D2B]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#menu"
              onClick={closeMenu}
              className="mt-2 inline-flex items-center justify-center rounded-md border-2 border-[#30251F] bg-[#701D2B] px-5 py-3 text-sm font-semibold text-white"
            >
              Explore Our Menu
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
