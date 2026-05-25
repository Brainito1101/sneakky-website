"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, MapPin } from "lucide-react";

const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Reviews", href: "/#reviews" },
];

const locationLinks = [
  { label: "Miami", href: "/locations/miami" },
  { label: "New York", href: "/locations/new-york" },
  { label: "Saskatoon", href: "/locations/saskatoon" },
  { label: "All Locations", href: "/locations" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [locDropdown, setLocDropdown] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/90 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[#6EC5E3] rounded-sm flex items-center justify-center">
              <span className="text-black font-black text-xs">SK</span>
            </div>
            <span className="text-white font-light text-sm tracking-widest uppercase">
              <strong className="font-black">sneakky</strong>klean
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-white/70 hover:text-white text-sm font-medium transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </Link>
            ))}

            {/* Locations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setLocDropdown(true)}
              onMouseLeave={() => setLocDropdown(false)}
            >
              <button className="flex items-center gap-1 text-white/70 hover:text-white text-sm font-medium transition-colors duration-200 tracking-wide">
                <MapPin size={14} />
                Locations
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    locDropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {locDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-52 bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
                  >
                    {locationLinks.map((loc, i) => (
                      <Link
                        key={loc.label}
                        href={loc.href}
                        className={`block px-5 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all duration-150 ${
                          i < locationLinks.length - 1
                            ? "border-b border-white/5"
                            : ""
                        }`}
                      >
                        {loc.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/#pricing"
              className="btn-fill btn-fill-primary hidden lg:flex items-center gap-2 text-sm font-bold px-5 py-2.5 rounded-full"
            >
              <span>Book Now</span>
            </Link>

            <button
              className="lg:hidden text-white p-1"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-white/70 text-base font-medium py-1"
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-white/10 pt-4 flex flex-col gap-3">
                <p className="text-white/40 text-xs uppercase tracking-widest">
                  Locations
                </p>
                {locationLinks.map((loc) => (
                  <Link
                    key={loc.label}
                    href={loc.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-white/70 text-base font-medium py-1"
                  >
                    {loc.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/#pricing"
                onClick={() => setMobileOpen(false)}
                className="btn-fill btn-fill-primary text-sm font-bold px-5 py-3 rounded-full text-center mt-2"
              >
                <span>Book Now</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
