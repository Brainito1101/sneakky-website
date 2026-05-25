"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface LocationCTAProps {
  city: string;
}

export default function LocationCTA({ city }: LocationCTAProps) {
  return (
    <section className="bg-[#6EC5E3] py-24 lg:py-32 overflow-hidden relative">
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `linear-gradient(to right, black 1px, transparent 1px), linear-gradient(to bottom, black 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl lg:text-8xl font-black text-black leading-none mb-6"
        >
          Fresh kicks
          <br />
          in {city}.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-black/60 text-xl max-w-md mx-auto mb-10"
        >
          Book your first clean today and experience premium sneaker care in{" "}
          {city}.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#pricing"
            className="btn-fill btn-fill-dark inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full text-base"
          >
            <span className="flex items-center gap-2">Book in {city} <ArrowRight size={18} /></span>
          </a>
          <a
            href="/locations"
            className="btn-fill btn-fill-dark inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full text-base"
          >
            <span>Other Locations</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
