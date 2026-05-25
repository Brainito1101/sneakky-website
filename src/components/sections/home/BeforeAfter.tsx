"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function BeforeAfter() {
  return (
    <section className="bg-white py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#6EC5E3] text-xs font-semibold uppercase tracking-widest mb-3">
              — Results
            </p>
            <h2 className="text-4xl lg:text-6xl font-black text-black leading-tight mb-6">
              The sneakky
              <br />
              difference.
            </h2>
            <p className="text-black/60 text-lg leading-relaxed mb-8">
              We don&apos;t just clean — we restore. Every pair we touch looks
              better than the day you bought it. Our premium cleaning process is
              trusted by serious collectors across North America.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-8">
              {[
                { value: "100%", label: "Pairs returned spotless" },
                { value: "4.9★", label: "Average customer rating" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border-l-2 border-[#6EC5E3] pl-4"
                >
                  <div className="text-2xl font-black text-black">
                    {stat.value}
                  </div>
                  <div className="text-black/50 text-xs font-medium mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <a
              href="/#pricing"
              className="btn-fill btn-fill-dark inline-flex items-center gap-2 font-bold px-6 py-3 rounded-full"
            >
              <span className="flex items-center gap-2">See Our Work <ArrowRight size={16} /></span>
            </a>
          </motion.div>

          {/* Before/After visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden bg-black aspect-[4/3]">
              {/* Before half */}
              <div className="absolute inset-0 flex">
                <div className="w-1/2 bg-zinc-800 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-zinc-600 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <span className="text-zinc-400 text-2xl">👟</span>
                    </div>
                    <div className="bg-white/10 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                      BEFORE
                    </div>
                  </div>
                </div>
                <div className="w-1/2 bg-[#6EC5E3]/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-[#6EC5E3]/30 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <span className="text-2xl">✨</span>
                    </div>
                    <div className="bg-[#6EC5E3] text-black text-xs font-bold px-3 py-1.5 rounded-full">
                      AFTER
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-0.5 bg-white z-10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full z-20 flex items-center justify-center shadow-lg">
                <span className="text-black text-base">↔</span>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -bottom-4 -right-4 bg-black text-white px-5 py-3 rounded-2xl shadow-2xl border border-white/10"
            >
              <div className="text-lg font-black text-[#6EC5E3]">2,000+</div>
              <div className="text-xs text-white/60 font-medium">
                Pairs restored
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
