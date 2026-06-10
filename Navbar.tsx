"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Plane,
  Globe,
  BrainCircuit,
  Radio,
  Dna,
  BarChart3,
  Leaf,
  Sparkles,
  Menu,
  Wallet,
  X,
} from "lucide-react";

const navLinks = [
  { href: "/", label: "Home", icon: Globe },
  { href: "/search", label: "Flights", icon: Plane },
  { href: "/sky-ai", label: "Sky AI", icon: BrainCircuit },
  { href: "/command-center", label: "Command Center", icon: Radio },
  { href: "/destinations", label: "Destinations", icon: Globe },
  { href: "/price-prediction", label: "Predictions", icon: BarChart3 },
  { href: "/budget-simulator", label: "Budget", icon: Wallet },
  { href: "/travel-dna", label: "Travel DNA", icon: Dna },
  { href: "/sustainability", label: "Eco", icon: Leaf },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-strong shadow-lg shadow-black/30"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-[1440px] mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-cyan to-purple flex items-center justify-center group-hover:shadow-lg group-hover:shadow-cyan/30 transition-all duration-300">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight font-[var(--font-display)] text-white">
              Sky<span className="text-gradient-cyan">Verse</span>
            </span>
            <span className="ml-1.5 text-[10px] font-bold tracking-widest uppercase text-purple opacity-70">
              AI
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "text-cyan bg-cyan/10 shadow-sm shadow-cyan/10"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <link.icon className="w-4 h-4" />
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/admin"
            className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
          >
            Admin
          </Link>
          <Link
            href="/search"
            className="relative px-5 py-2.5 rounded-xl text-sm font-bold text-space-black bg-gradient-to-r from-cyan to-aurora hover:shadow-lg hover:shadow-cyan/30 transition-all duration-300 active:scale-95"
          >
            Book a Flight
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden glass-strong border-t border-white/5 px-6 py-4 space-y-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "text-cyan bg-cyan/10"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <link.icon className="w-5 h-5" />
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/search"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center px-5 py-3 mt-3 rounded-xl text-sm font-bold text-space-black bg-gradient-to-r from-cyan to-aurora"
          >
            Book a Flight
          </Link>
        </div>
      )}
    </header>
  );
}
