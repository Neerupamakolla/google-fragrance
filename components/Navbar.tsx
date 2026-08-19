"use client";

import { ArrowRight, Menu } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="relative z-50 flex items-center justify-between px-6 py-6 md:px-12 lg:px-20">
        <a
          href="#"
          onClick={closeMenu}
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-lg font-bold text-white transition-transform duration-300 hover:rotate-12">
            G
          </div>

          <span className="text-lg font-semibold tracking-tight">
            Google Fragrance
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 text-sm md:flex">
          <a
            href="#collection"
            className="transition-opacity duration-300 hover:opacity-50"
          >
            Collection
          </a>

          <a
            href="#story"
            className="transition-opacity duration-300 hover:opacity-50"
          >
            Our Story
          </a>

          <a
            href="#discover"
            className="transition-opacity duration-300 hover:opacity-50"
          >
            Discover
          </a>
        </div>

        {/* Desktop CTA */}
        <button
          onClick={() =>
            document
              .getElementById("discover")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="hidden items-center gap-2 rounded-full bg-black px-5 py-3 text-sm text-white transition duration-300 hover:scale-105 md:flex"
        >
          Find your scent
          <ArrowRight size={16} />
        </button>

        {/* Mobile Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full border border-black/10 transition hover:bg-black hover:text-white md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <span className="text-xl">×</span>
          ) : (
            <Menu size={21} />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#f7f4ee] transition-all duration-500 md:hidden ${
          mobileMenuOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-center px-8 pt-20">
          <p className="mb-8 text-xs uppercase tracking-[0.3em] text-black/40">
            Navigate
          </p>

          <div className="mb-8 h-px w-full bg-black/10" />

          <div className="flex flex-col gap-5">
            <a
              href="#collection"
              onClick={closeMenu}
              className="text-5xl font-light transition-all duration-500 hover:translate-x-2"
            >
              Collection
            </a>

            <a
              href="#discover"
              onClick={closeMenu}
              className="text-5xl font-light transition-all duration-500 hover:translate-x-2"
            >
              Discover
            </a>

            <a
              href="#story"
              onClick={closeMenu}
              className="text-5xl font-light transition-all duration-500 hover:translate-x-2"
            >
              Our Story
            </a>
          </div>

          <button
            onClick={() => {
              closeMenu();

              document
                .getElementById("discover")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mt-12 flex w-fit items-center gap-3 rounded-full bg-black px-6 py-4 text-sm text-white transition hover:scale-105"
          >
            Find your scent
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </>
  );
}