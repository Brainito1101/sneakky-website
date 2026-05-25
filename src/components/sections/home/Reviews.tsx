"use client";
import { motion } from "framer-motion";
import { reviews } from "@/lib/data";
import { Star } from "lucide-react";

export default function Reviews() {
  return (
    <section id="reviews" className="bg-white py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[#6EC5E3] text-xs font-semibold uppercase tracking-widest mb-3"
            >
              — Testimonials
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-6xl font-black text-black"
            >
              What they say.
            </motion.h2>
          </div>
          <div className="flex items-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} className="fill-[#6EC5E3] text-[#6EC5E3]" />
            ))}
            <span className="text-black font-black text-lg ml-2">4.9</span>
            <span className="text-black/40 text-sm">/ 5.0</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-black rounded-2xl p-6 flex flex-col gap-4"
            >
              <div className="flex items-center gap-0.5">
                {[...Array(review.rating)].map((_, j) => (
                  <Star
                    key={j}
                    size={12}
                    className="fill-[#6EC5E3] text-[#6EC5E3]"
                  />
                ))}
              </div>
              <p className="text-white/80 text-sm leading-relaxed flex-1">
                &quot;{review.text}&quot;
              </p>
              <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                <div>
                  <div className="text-white font-semibold text-sm">
                    {review.name}
                  </div>
                  <div className="text-white/40 text-xs mt-0.5">
                    {review.location}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[#6EC5E3] text-xs font-medium">
                    {review.sneaker}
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
