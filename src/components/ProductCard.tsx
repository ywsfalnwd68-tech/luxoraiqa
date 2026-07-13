import React, { useState } from "react";
import { motion } from "motion/react";
import { Eye, ArrowUpLeft, Sparkles } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  key?: string;
  product: Product;
  onViewDetails: (product: Product) => void;
  onImageClick?: (product: Product) => void;
}

export default function ProductCard({ product, onViewDetails, onImageClick }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#C5A059]/40 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col h-full justify-between"
    >
      <div>
        {/* Image Container with Luxury Overlay */}
        <div 
          onClick={() => onImageClick?.(product)}
          className="relative aspect-[3/4] bg-[#faf9f6] overflow-hidden cursor-pointer"
        >
          {/* Skeleton Loader Shimmer */}
          {!imageLoaded && (
            <div className="absolute inset-0 bg-[#faf9f6] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-stone-100 via-stone-50 to-stone-100 bg-[length:200%_100%] animate-pulse" />
              {/* Gold pulsing luxury accent */}
              <div className="w-10 h-10 rounded-full border-2 border-[#C5A059]/20 border-t-[#C5A059] animate-spin relative z-10" />
            </div>
          )}

          <img
            src={product.image}
            alt={product.arabicName}
            referrerPolicy="no-referrer"
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-contain p-4 transition-all duration-700 ${
              imageLoaded ? "scale-100 opacity-100" : "scale-95 opacity-0"
            } group-hover:scale-[1.03]`}
          />
          {/* Elegant Dark/Gold Gradient Mask on Hover */}
          <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
            <div className="w-12 h-12 rounded-full bg-[#C5A059] text-white flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-lg">
              <Eye className="w-5 h-5" />
            </div>
          </div>


          {/* Premium Category Badge */}
          <div className="absolute top-4 right-4 z-10">
            <span className="px-3.5 py-1.5 rounded-full bg-[#1a1a1a]/95 text-white font-sans text-xs font-bold tracking-wide border border-white/10 shadow-sm">
              {product.arabicCategory}
            </span>
          </div>

          {/* Luxury Sparkle tag on exclusive items */}
          {(product.id.includes("lv") || product.id.includes("hermes")) && (
            <div className="absolute top-4 left-4 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-gray-100 text-[#C5A059] font-sans text-[10px] font-bold shadow-sm">
              <Sparkles className="w-3 h-3 text-[#C5A059]" />
              <span>إصدار حصري</span>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-6 sm:p-8 space-y-3">
          <div className="space-y-1">
            <span className="text-stone-400 font-mono text-[11px] uppercase tracking-widest block">
              {product.name}
            </span>
            <h3 className="text-xl font-extrabold text-[#1a1a1a] font-sans group-hover:text-[#C5A059] transition-colors">
              {product.arabicName}
            </h3>
          </div>

          <p className="text-stone-500 font-sans text-sm sm:text-base leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="p-6 pt-0 border-t border-gray-50 flex items-center justify-between mt-auto">
        <button
          onClick={() => onViewDetails(product)}
          className="text-[#C5A059] hover:text-[#1a1a1a] font-sans font-bold text-sm sm:text-base flex items-center gap-1.5 transition-colors group/btn cursor-pointer py-2"
        >
          <span>عرض التفاصيل والصور</span>
          <ArrowUpLeft className="w-4 h-4 transform group-hover/btn:-translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
        </button>
        <span className="text-stone-300 font-serif text-[10px] tracking-widest font-bold">
          VIP EDITION
        </span>
      </div>
    </motion.div>
  );
}
