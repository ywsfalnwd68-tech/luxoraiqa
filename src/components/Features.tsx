import React from "react";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { features } from "../data";

export default function Features() {
  return (
    <section id="features" className="py-24 bg-stone-50 relative overflow-hidden border-t border-gray-100">
      {/* Decorative gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#C5A059] font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.25em] block mb-3"
          >
            المـمـيـزات الاستـثنـائيـة
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#1a1a1a] mb-6 leading-tight"
          >
            لماذا تختار منتجات <span className="text-[#C5A059]">لوكسورا</span>؟
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-stone-500 font-sans text-base sm:text-lg leading-relaxed"
          >
            نحن نضع معايير جديدة للفخامة وجودة الخدمة، لنوفر لعملائنا الأعزاء تجربة اقتناء تفيض بالأصالة والمصداقية التامة.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => {
            // Dynamically resolve icon or fallback to Sparkles
            const IconComponent = (Icons as any)[feature.iconName] || Icons.Sparkles;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative bg-white border border-gray-100 hover:border-[#C5A059]/40 p-8 rounded-xl transition-all duration-300 shadow-sm flex flex-col justify-between"
              >
                {/* Accent glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#C5A059]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none" />

                <div className="space-y-6">
                  {/* Icon Container */}
                  <div className="w-14 h-14 rounded-lg bg-stone-50 border border-gray-100 flex items-center justify-center text-[#C5A059] group-hover:bg-[#1a1a1a] group-hover:text-[#C5A059] transition-all duration-500 shadow-sm">
                    <IconComponent className="w-7 h-7" />
                  </div>

                  {/* Feature Title */}
                  <h3 className="text-xl font-bold text-[#1a1a1a] font-sans tracking-wide group-hover:text-[#C5A059] transition-colors">
                    {feature.title}
                  </h3>

                  {/* Feature Description */}
                  <p className="text-[#1a1a1a]/70 font-sans text-sm sm:text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Corner ornament decorative line */}
                <div className="w-8 h-[1px] bg-gray-200 group-hover:bg-[#C5A059] transition-colors mt-8" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
