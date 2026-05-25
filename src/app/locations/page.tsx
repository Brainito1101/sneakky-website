"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { locations } from "@/lib/data";
import { ArrowUpRight, MapPin, Package } from "lucide-react";
import TrustBar from "@/components/sections/home/TrustBar";
import FAQ from "@/components/sections/home/FAQ";
import FinalCTA from "@/components/sections/home/FinalCTA";

export default function LocationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-black min-h-[70vh] flex items-center pt-20 pb-16 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-[#6EC5E3]/10 via-black to-black" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#6EC5E3] text-xs font-semibold uppercase tracking-widest mb-4"
          >
            — Our Locations
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl lg:text-9xl font-black text-white leading-none mb-6"
          >
            Choose
            <br />
            <span className="text-[#6EC5E3]">your city.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white/50 text-xl max-w-lg"
          >
            Premium sneaker cleaning available in select cities across North
            America. More cities coming soon.
          </motion.p>
        </div>
      </section>

      <TrustBar />

      {/* Locations Grid */}
      <section className="bg-black py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {locations.map((loc, i) => (
              <motion.div
                key={loc.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={`/locations/${loc.slug}`}
                  className="group block"
                >
                  <div className="relative bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden p-8 pb-0 min-h-[480px] flex flex-col justify-between hover:border-[#6EC5E3]/40 transition-all duration-500">
                    {/* Large city text background */}
                    <div
                      className="absolute bottom-0 left-0 right-0 text-white/[0.04] font-black select-none group-hover:text-white/[0.07] transition-all duration-700 leading-none overflow-hidden"
                      style={{ fontSize: "clamp(80px, 15vw, 160px)" }}
                    >
                      {loc.city}
                    </div>

                    {/* Top content */}
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="inline-flex items-center gap-1.5 bg-[#6EC5E3]/20 text-[#6EC5E3] text-xs font-bold px-3 py-1.5 rounded-full">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#6EC5E3] animate-pulse" />
                          Available Now
                        </div>
                        <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#6EC5E3] group-hover:text-[#6EC5E3] transition-all duration-300">
                          <ArrowUpRight size={18} />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-white/30 text-xs mb-4">
                        <MapPin size={12} />
                        <span>{loc.state}</span>
                      </div>

                      <h2 className="text-white text-5xl font-black mb-3 group-hover:text-[#6EC5E3] transition-colors duration-300">
                        {loc.city}
                      </h2>
                      <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                        {loc.description}
                      </p>
                    </div>

                    {/* Bottom */}
                    <div className="relative z-10 pb-8 pt-8 flex items-center gap-4">
                      <span className="text-[#6EC5E3] text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Book in {loc.city} →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Coming soon */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-6 bg-white/[0.02] border border-dashed border-white/10 rounded-3xl p-8 text-center"
          >
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
              <MapPin size={20} className="text-white/30" />
            </div>
            <h3 className="text-white font-black text-2xl mb-2">
              More Cities Coming Soon
            </h3>
            <p className="text-white/40 text-sm mb-6">
              We&apos;re expanding. Get notified when we launch in your city.
            </p>
            <form className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white/5 border border-white/10 text-white text-sm px-4 py-3 rounded-full placeholder-white/30 focus:outline-none focus:border-[#6EC5E3] transition-colors w-full"
              />
              <button
                type="submit"
                className="btn-fill btn-fill-primary font-bold text-sm px-6 py-3 rounded-full whitespace-nowrap"
              >
                <span>Notify Me</span>
              </button>
            </form>
          </motion.div>

          {/* Mail-in service */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-6 bg-[#6EC5E3]/10 border border-[#6EC5E3]/20 rounded-3xl p-8 flex flex-col lg:flex-row items-center gap-6"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#6EC5E3]/20 flex items-center justify-center flex-shrink-0">
              <Package size={24} color="#6EC5E3" />
            </div>
            <div className="flex-1 text-center lg:text-left">
              <h3 className="text-white font-black text-2xl mb-2">
                Mail-In Service Available Nationwide
              </h3>
              <p className="text-white/50 text-sm">
                Not in our cities? No problem. Ship your sneakers to us and
                we&apos;ll return them spotless.
              </p>
            </div>
            <Link
              href="/#pricing"
              className="btn-fill btn-fill-primary font-bold text-sm px-6 py-3 rounded-full whitespace-nowrap"
            >
              <span>Learn More</span>
            </Link>
          </motion.div>
        </div>
      </section>

      <FAQ />
      <FinalCTA />
    </>
  );
}
