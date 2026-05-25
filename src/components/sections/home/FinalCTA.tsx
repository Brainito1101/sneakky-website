"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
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
          Your kicks.
          <br />
          Immaculate.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-black/60 text-xl max-w-md mx-auto mb-10"
        >
          Book your first clean today and see the sneakkyklean difference.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="/#pricing"
            className="btn-fill btn-fill-dark inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full text-base"
          >
            <span className="flex items-center gap-2">Book a Clean <ArrowRight size={18} /></span>
          </a>
          <a
            href="/locations"
            className="btn-fill btn-fill-dark inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full text-base"
          >
            <span>Find a Location</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
