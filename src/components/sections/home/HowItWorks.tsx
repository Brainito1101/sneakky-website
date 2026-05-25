"use client";
import { motion } from "framer-motion";
import { Package, Sparkles, Truck, Star } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Package,
    title: "Book & Drop Off",
    desc: "Schedule online or drop off in person. We handle free pickup for members.",
  },
  {
    num: "02",
    icon: Sparkles,
    title: "Expert Cleaning",
    desc: "Our specialists use premium products tailored to your sneaker material.",
  },
  {
    num: "03",
    icon: Star,
    title: "Quality Check",
    desc: "Every pair is photographed and quality-checked before release.",
  },
  {
    num: "04",
    icon: Truck,
    title: "Pick Up or Delivery",
    desc: "Collect in person or enjoy free doorstep delivery with Klean Club.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-black py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[#6EC5E3] text-xs font-semibold uppercase tracking-widest mb-3"
            >
              — How It Works
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl lg:text-6xl font-black text-white leading-tight"
            >
              From dirty to
              <br />
              <span className="text-[#6EC5E3]">immaculate</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-base max-w-xs leading-relaxed"
          >
            A seamless process designed around your premium sneakers and your
            time.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 lg:p-8 cursor-default hover:border-[#6EC5E3]/30 transition-colors duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="text-[#6EC5E3] text-4xl font-black opacity-60">
                  {step.num}
                </span>
                <div className="w-10 h-10 bg-[#6EC5E3]/10 rounded-xl flex items-center justify-center">
                  <step.icon size={18} color="#6EC5E3" />
                </div>
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
