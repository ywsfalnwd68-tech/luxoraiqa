import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { X, MessageCircle, ShieldCheck, Truck, RotateCcw, AlertCircle } from "lucide-react";
import { Product, ContactInfo } from "../types";

interface ProductDetailModalProps {
  product: Product;
  contactInfo: ContactInfo;
  onClose: () => void;
}

export default function ProductDetailModal({ product, contactInfo, onClose }: ProductDetailModalProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  // Generate customized WhatsApp query link
  const getWhatsAppLink = () => {
    const text = encodeURIComponent(
      `السلام عليكم لوكسورا، أود الاستفسار عن منتجك الفاخر: (${product.arabicName} - ${product.name}) المعروض في موقعكم.`
    );
    // Remove spaces, +, and special characters from whatsapp if needed, or use directly
    const cleanPhone = contactInfo.whatsapp.replace(/\s+/g, "").replace("+", "");
    return `https://wa.me/${cleanPhone}?text=${text}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
      {/* Dark overlay backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-stone-950/60 backdrop-blur-sm"
      />

      {/* Modal Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="relative bg-white border border-gray-100 rounded-3xl w-full max-w-5xl shadow-2xl overflow-hidden z-10 max-h-[90vh] md:max-h-[85vh] flex flex-col md:flex-row"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 z-20 p-2.5 rounded-full bg-white/90 text-stone-700 hover:text-black hover:bg-white border border-gray-150 transition-colors cursor-pointer shadow-sm"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Column 1: Image Showcase */}
        <div className="w-full md:w-1/2 relative bg-[#faf9f6] flex items-center justify-center h-[320px] sm:h-[400px] md:h-auto overflow-hidden">
          {/* Skeleton Loader Shimmer */}
          {!imageLoaded && (
            <div className="absolute inset-0 bg-[#faf9f6] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-stone-100 via-stone-50 to-stone-100 bg-[length:200%_100%] animate-pulse" />
              <div className="w-12 h-12 rounded-full border-2 border-[#C5A059]/20 border-t-[#C5A059] animate-spin relative z-10" />
            </div>
          )}

          <img
            src={product.image}
            alt={product.arabicName}
            referrerPolicy="no-referrer"
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-contain p-6 sm:p-10 transition-all duration-700 ${
              imageLoaded ? "scale-100 opacity-100" : "scale-95 opacity-0"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-100/10 via-transparent to-transparent md:bg-gradient-to-l md:from-stone-100/5 md:via-transparent" />
        </div>

        {/* Column 2: Detailed Text & specs */}
        <div className="w-full md:w-1/2 p-6 sm:p-10 overflow-y-auto flex flex-col justify-between max-h-[50vh] md:max-h-none">
          <div className="space-y-6">
            
            {/* Category / Name */}
            <div className="space-y-1">
              <span className="text-[#C5A059] font-sans text-xs font-bold tracking-widest uppercase">
                {product.arabicCategory} • {product.name}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a1a1a] font-sans leading-tight">
                {product.arabicName}
              </h2>
            </div>

            {/* Description */}
            <p className="text-stone-600 font-sans text-sm sm:text-base leading-relaxed">
              {product.description}
            </p>

            {/* Technical specs / Features list */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 font-sans border-b border-gray-100 pb-2">
                المواصفات الفنية للقطعة:
              </h4>
              <ul className="space-y-2">
                {product.specs.map((spec, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-stone-700 font-sans text-xs sm:text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Guarantees Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
              <div className="text-center space-y-1">
                <ShieldCheck className="w-5 h-5 text-[#C5A059] mx-auto" />
                <p className="text-[10px] text-stone-500 font-sans">أصالة مضمونة</p>
              </div>
              <div className="text-center space-y-1">
                <Truck className="w-5 h-5 text-[#C5A059] mx-auto" />
                <p className="text-[10px] text-stone-500 font-sans">شحن آمن وعناية</p>
              </div>
              <div className="text-center space-y-1">
                <RotateCcw className="w-5 h-5 text-[#C5A059] mx-auto" />
                <p className="text-[10px] text-stone-500 font-sans">معاينة قبل الاستلام</p>
              </div>
            </div>

          </div>

          {/* Action Footer */}
          <div className="pt-8 mt-8 border-t border-gray-100 space-y-3">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#1a1a1a] text-white hover:bg-[#C5A059] font-sans font-bold rounded-xl transition-all duration-300 shadow-md flex items-center justify-center gap-2.5 text-base cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 text-[#C5A059]" />
              <span>طلب مخصص واستفسار عبر الواتساب</span>
            </a>
            
            <p className="text-[11px] text-stone-400 text-center font-sans">
              ساعات العمل: {contactInfo.workingHours}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
