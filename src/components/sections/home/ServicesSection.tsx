"use client";
import { motion } from "framer-motion";
import { services } from "@/lib/data";
import { Clock, ArrowUpRight } from "lucide-react";

export default function ServicesSection() {
  return (
    <section id="services" className="bg-black py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[#6EC5E3] text-xs font-semibold uppercase tracking-widest mb-3"
            >
              — What We Offer
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-6xl font-black text-white leading-tight"
            >
              Services{" "}
              <span className="text-white/20">({services.length})</span>
            </motion.h2>
          </div>
          <p className="text-white/40 text-sm max-w-xs">
            From daily drivers to limited grails — every sneaker gets premium
            treatment.
          </p>
        </div>

        <div className="space-y-4">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.06)" }}
              className="group bg-white/[0.03] border border-white/10 rounded-2xl p-6 lg:p-8 cursor-pointer transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-start lg:items-center gap-6">
                  <span className="text-white/20 text-xl font-black">
                    0{i + 1}
                  </span>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-white font-bold text-xl group-hover:text-[#6EC5E3] transition-colors">
                        {service.name}
                      </h3>
                      <span className="bg-white/10 text-white/60 text-xs px-3 py-1 rounded-full font-medium">
                        {service.price}
                      </span>
                    </div>
                    <p className="text-white/50 text-sm">{service.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 lg:gap-8">
                  <div className="flex items-center gap-1.5 text-white/40 text-xs">
                    <Clock size={12} />
                    <span>{service.turnaround}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {service.features.slice(0, 3).map((f) => (
                      <span
                        key={f}
                        className="bg-white/5 text-white/50 text-xs px-2.5 py-1 rounded-full hidden lg:inline-flex"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                  <div className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#6EC5E3] group-hover:text-[#6EC5E3] transition-all flex-shrink-0">
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
