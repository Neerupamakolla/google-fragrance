// "use client";

// import { ArrowRight, Menu, Search, Sparkles } from "lucide-react";
// import { useState } from "react";

// import {
//   ArrowRight,
//   Check,
//   Menu,
//   Search,
//   Sparkles,
// } from "lucide-react";
"use client";

import { useState } from "react";

import {
  ArrowRight,
  Check,
  Menu,
  Search,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Collection from "@/components/Collection";
import FragranceFinder from "@/components/FragranceFinder";
import Story from "@/components/Story";
import Footer from "@/components/Footer";

export default function Home() {
  // const [selectedMood, setSelectedMood] = useState("CALM");
  // const [selectedMood, setSelectedMood] = useState("CALM");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f4ee] text-[#1a1a1a]">
      {/* Navbar */}
      <Navbar />

{/* Mobile Navigation */}
<div
  className={`fixed inset-0 z-40 bg-[#f7f4ee] transition-all duration-500 md:hidden ${
    mobileMenuOpen
      ? "visible opacity-100"
      : "invisible opacity-0"
  }`}
>
  {/* <div className="flex h-full flex-col justify-center px-8"> */}
  <div className="flex h-full flex-col justify-center px-8 pt-20">
    <p className="mb-8 text-xs uppercase tracking-[0.3em] text-black/40">
      Navigate
    </p>
    <div className="mb-8 h-px w-full bg-black/10" />
    <div className="flex flex-col gap-5">
      <a
        href="#collection"
        onClick={() => setMobileMenuOpen(false)}
        className={`text-5xl font-light transition-all duration-500 hover:translate-x-2${
          mobileMenuOpen
            ? "translate-y-0 opacity-100"
            : "translate-y-5 opacity-0"
        }`}
      >
        Collection
      </a>

      <a
        href="#discover"
        onClick={() => setMobileMenuOpen(false)}
        className={`text-5xl font-light transition-all delay-75 duration-500 ${
          mobileMenuOpen
            ? "translate-y-0 opacity-100"
            : "translate-y-5 opacity-0"
        }`}
      >
        Discover
      </a>

      <a
        href="#story"
        onClick={() => setMobileMenuOpen(false)}
        className={`text-5xl font-light transition-all delay-150 duration-500 ${
          mobileMenuOpen
            ? "translate-y-0 opacity-100"
            : "translate-y-5 opacity-0"
        }`}
      >
        Our Story
      </a>
    </div>

    <div className="mt-12">
      <button
        onClick={() => {
          setMobileMenuOpen(false);
          document
            .getElementById("discover")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
        className="flex items-center gap-3 rounded-full bg-black px-6 py-4 text-sm text-white"
      >
        Find your scent
        <ArrowRight size={16} />
      </button>
    </div>
  </div>
</div>
      {/* Hero */}
      <Hero />
      {/* Featured Collection */}
      <Collection />
{/* Fragrance Finder */}
      <FragranceFinder />
{/* Brand Story */}
       <Story />
{/* Footer */}
      <Footer />
    </main>
  );
}