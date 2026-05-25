"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { MapPin, Star } from "lucide-react";

interface LocationHeroProps {
  city: string;
  state: string;
  tagline: string;
  description: string;
  bgTheme?: "tropical" | "urban" | "minimal";
}

export default function LocationHero({
  city,
  state,
  tagline,
  description,
  bgTheme = "minimal",
}: LocationHeroProps) {
  const cityRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cityRef.current) return;
    gsap.fromTo(
      cityRef.current,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 0.06, duration: 1.2, ease: "power4.out", delay: 0.2 }
    );
  }, []);

  const bgGradients = {
    tropical: "from-[#6EC5E3]/20 via-[#0a1628] to-black",
    urban: "from-[#6EC5E3]/10 via-black to-black",
    minimal: "from-[#6EC5E3]/8 via-black to-black",
  };

  return (
    <section className="relative min-h-[85vh] bg-black flex items-center overflow-hidden pt-20">
      {/* Background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${bgGradients[bgTheme]}`}
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Giant city name background */}
      <div
        ref={cityRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{ opacity: 0 }}
      >
        <span
          className="text-white font-black leading-none"
          style={{ fontSize: "clamp(120px, 25vw, 320px)" }}
        >
          {city}
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
        {/* Location badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8"
        >
          <MapPin size={12} color="#6EC5E3" />
          <span className="text-white/60 text-xs font-medium">
            {city}, {state}
          </span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={8} className="fill-[#6EC5E3] text-[#6EC5E3]" />
            ))}
          </div>
          <span className="text-white/60 text-xs">4.9</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-6xl lg:text-8xl xl:text-9xl font-black text-white leading-none mb-4"
        >
          {city}
          <br />
          <span className="text-[#6EC5E3]">Klean.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-white/50 text-xl max-w-xl mb-3 italic font-light"
        >
          {tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-white/40 text-base max-w-lg mb-10"
        >
          {description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#pricing"
            className="btn-fill btn-fill-primary inline-flex items-center justify-center gap-2 font-bold px-8 py-4 rounded-full"
          >
            <span>Book in {city}</span>
          </a>
          <a
            href="#services"
            className="btn-fill btn-fill-ghost inline-flex items-center justify-center gap-2 font-semibold px-8 py-4 rounded-full"
          >
            <span>See Services</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
