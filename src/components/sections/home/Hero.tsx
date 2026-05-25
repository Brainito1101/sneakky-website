"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import Button from "@/components/ui/Button";
import { ArrowRight, Star } from "lucide-react";

export default function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!headingRef.current) return;
    const chars = headingRef.current.querySelectorAll(".char");
    gsap.fromTo(
      chars,
      { y: 120, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.03,
        ease: "power4.out",
        delay: 0.3,
      }
    );
  }, []);

  const words = ["Premium", "Sneaker", "Cleaning."];

  return (
    <section className="relative min-h-screen bg-black flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#6EC5E3]/10 via-black to-black" />
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#6EC5E3]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#6EC5E3]/5 rounded-full blur-3xl" />
      </div>

      {/* Grid lines decoration */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-5xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8"
          >
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={10} className="text-[#6EC5E3] fill-[#6EC5E3]" />
              ))}
            </div>
            <span className="text-white/70 text-xs font-medium tracking-wide">
              Trusted by 2,000+ sneakerheads
            </span>
          </motion.div>

          {/* Heading */}
          <h1
            ref={headingRef}
            className="text-6xl lg:text-8xl xl:text-9xl font-black leading-none tracking-tighter mb-6 overflow-hidden"
          >
            {words.map((word, wi) => (
              <span key={wi} className="inline-block mr-4 overflow-hidden">
                {word.split("").map((char, ci) => (
                  <span
                    key={ci}
                    className={`char inline-block ${
                      word === "Cleaning."
                        ? "text-[#6EC5E3]"
                        : "text-white"
                    }`}
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-white/60 text-xl lg:text-2xl font-light max-w-2xl mb-10 leading-relaxed"
          >
            Luxury sneaker care for collectors and sneakerheads. We clean,
            restore, and protect your most prized kicks.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <Button href="/#pricing" variant="primary" size="lg">
              Book a Clean <ArrowRight size={16} className="ml-2" />
            </Button>
            <Button href="/locations" variant="outline" size="lg">
              Find Your City
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="grid grid-cols-3 gap-8 mt-20 pt-12 border-t border-white/10"
          >
            {[
              { value: "2K+", label: "Pairs Cleaned" },
              { value: "3", label: "Cities" },
              { value: "4.9★", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl lg:text-4xl font-black text-[#6EC5E3]">
                  {stat.value}
                </div>
                <div className="text-white/40 text-sm mt-1 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-[#6EC5E3] rounded-full" />
        </motion.div>
        <span className="text-white/30 text-xs tracking-widest uppercase">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
