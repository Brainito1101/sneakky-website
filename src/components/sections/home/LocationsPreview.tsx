"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { locations } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export default function LocationsPreview() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[#6EC5E3] text-xs font-semibold uppercase tracking-widest mb-3"
            >
              — Where We Are
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-6xl font-black text-black leading-tight"
            >
              Find your
              <br />
              city.
            </motion.h2>
          </div>
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 text-black font-bold text-sm hover:text-[#6EC5E3] transition-colors"
          >
            All Locations <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/locations/${loc.slug}`} className="group block">
                <div className="relative bg-black rounded-3xl overflow-hidden aspect-[3/4]">
                  {/* Gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#6EC5E3]/20 to-black" />

                  {/* City name large */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="text-white/5 font-black select-none group-hover:text-white/10 transition-colors duration-500"
                      style={{ fontSize: "clamp(60px, 12vw, 120px)" }}
                    >
                      {loc.city}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="inline-flex items-center gap-1 bg-[#6EC5E3] text-black text-xs font-bold px-3 py-1 rounded-full mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-black" />
                      Available
                    </div>
                    <h3 className="text-white text-2xl font-black mb-1">
                      {loc.city}
                    </h3>
                    <p className="text-white/50 text-sm mb-4">
                      {loc.state} · {loc.tagline}
                    </p>
                    <div className="flex items-center gap-2 text-[#6EC5E3] text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Explore <ArrowUpRight size={14} />
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#6EC5E3] rounded-3xl transition-all duration-300" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
