"use client";
import { motion } from "framer-motion";
import { Shield, Star, Truck, CheckCircle } from "lucide-react";

const badges = [
  { label: "Premium Materials Only", icon: Shield },
  { label: "Expert Specialists", icon: Star },
  { label: "Free Pickup & Delivery", icon: Truck },
  { label: "100% Satisfaction Guarantee", icon: CheckCircle },
];

export default function TrustBar() {
  return (
    <section className="bg-white py-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-4">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-[#6EC5E3]/20 flex items-center justify-center flex-shrink-0">
                <badge.icon size={16} color="#6EC5E3" />
              </div>
              <span className="text-black text-sm font-semibold">
                {badge.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
