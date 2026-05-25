"use client";
import { motion } from "framer-motion";
import { pricingPlans } from "@/lib/data";
import { Check } from "lucide-react";

interface LocationPricingProps {
  city: string;
}

export default function LocationPricing({ city }: LocationPricingProps) {
  return (
    <section id="pricing" className="bg-black py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[#6EC5E3] text-xs font-semibold uppercase tracking-widest mb-3"
          >
            — {city} Pricing
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-6xl font-black text-white mb-4"
          >
            Simple pricing.
          </motion.h2>
          <p className="text-white/50 max-w-md mx-auto">
            Transparent pricing, no hidden fees. Premium service at honest
            prices in {city}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: plan.highlighted ? 0 : -4 }}
              className={`relative rounded-3xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? "bg-[#6EC5E3] text-black scale-105 shadow-2xl shadow-[#6EC5E3]/20"
                  : "bg-white/5 border border-white/10 text-white"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-[#6EC5E3] text-xs font-bold px-4 py-1.5 rounded-full border border-[#6EC5E3]/30 whitespace-nowrap">
                  {plan.badge}
                </div>
              )}

              <div className="mb-6">
                <h3
                  className={`font-black text-lg mb-1 ${
                    plan.highlighted ? "text-black" : "text-white"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm ${
                    plan.highlighted ? "text-black/60" : "text-white/50"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              <div className="flex items-end gap-1 mb-6">
                <span
                  className={`text-5xl font-black ${
                    plan.highlighted ? "text-black" : "text-white"
                  }`}
                >
                  {plan.price}
                </span>
                <span
                  className={`text-sm mb-2 ${
                    plan.highlighted ? "text-black/60" : "text-white/40"
                  }`}
                >
                  {plan.unit}
                </span>
              </div>

              <ul className="flex flex-col gap-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        plan.highlighted ? "bg-black/20" : "bg-[#6EC5E3]/20"
                      }`}
                    >
                      <Check
                        size={11}
                        color={plan.highlighted ? "#000" : "#6EC5E3"}
                      />
                    </div>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-black/80" : "text-white/70"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`btn-fill w-full py-3 rounded-full font-bold text-sm ${
                  plan.highlighted ? "btn-fill-dark" : "btn-fill-primary"
                }`}
              >
                <span>{plan.cta}</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
