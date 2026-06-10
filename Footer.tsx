import Link from "next/link";
import { Sparkles, Share2, MessageCircle, Link as LinkIcon, Mail, Globe, Plane } from "lucide-react";

const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Flight Search", href: "/search" },
      { label: "Sky AI Assistant", href: "/sky-ai" },
      { label: "Command Center", href: "/command-center" },
      { label: "Price Predictions", href: "/price-prediction" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Destinations", href: "/destinations" },
      { label: "Budget Simulator", href: "/budget-simulator" },
      { label: "Travel DNA", href: "/travel-dna" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Boarding Pass", href: "/boarding-pass" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
];

const socialIcons = [
  { icon: LinkIcon, href: "#", label: "Website" },
  { icon: MessageCircle, href: "#", label: "Community" },
  { icon: Share2, href: "#", label: "Social" },
  { icon: Mail, href: "#", label: "Email" },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5">
      {/* Aurora top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />

      <div className="max-w-[1440px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan to-purple flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight font-[var(--font-display)] text-white">
                Sky<span className="text-gradient-cyan">Verse</span>
                <span className="ml-1.5 text-[10px] font-bold tracking-widest uppercase text-purple opacity-70">
                  AI
                </span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs mb-6">
              AI-powered travel planning, booking, forecasting, and exploration in one immersive ecosystem.
            </p>
            <div className="flex gap-3">
              {socialIcons.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-gray-500 hover:text-cyan hover:border-cyan/30 transition-all duration-300"
                >
                  <item.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-4">
                {group.title}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-white transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} SkyVerse AI. All rights reserved. Designed for the future of travel.
          </p>
          <div className="flex items-center gap-6 text-xs text-gray-600">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Cookies</a>
            <div className="flex items-center gap-1 text-cyan/60">
              <Globe className="w-3 h-3" />
              <span>EN</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
