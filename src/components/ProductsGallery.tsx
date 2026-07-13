import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlidersHorizontal, Info } from "lucide-react";
import { products, categories, contactInfo } from "../data";
import { Product } from "../types";
import ProductCard from "./ProductCard";
import ProductDetailModal from "./ProductDetailModal";
import Lightbox from "./Lightbox";

export default function ProductsGallery() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Lightbox States
  const [lightboxIndex, setLightboxIndex] = useState<number>(-1);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const filteredProducts = selectedCategory === "all"
    ? products
    : products.filter(p => p.category === selectedCategory);

  const handleImageClick = (product: Product) => {
    const idx = filteredProducts.findIndex(p => p.id === product.id);
    if (idx !== -1) {
      setLightboxIndex(idx);
      setIsLightboxOpen(true);
    }
  };

  const handleLightboxNavigate = (index: number) => {
    setLightboxIndex(index);
  };

  return (
    <section id="products" className="py-24 bg-white overflow-hidden relative border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#C5A059] font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.25em] block mb-3">
            مـجـمـوعـة لوكسـورا الحـصـريـة
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#1a1a1a] mb-6 leading-tight">
            تصفح معرض منتجاتنا الفاخرة
          </h2>
          <p className="text-stone-500 font-sans text-base sm:text-lg leading-relaxed">
            مجموعاتنا منتقاة بعناية لتعكس أرقى مستويات الفخامة والأناقة. اضغط على صورة أي منتج لفتحه في مستعرض الصور التفاعلي بالحجم الكامل، أو اضغط على التفاصيل لمعرفة المزيد.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-col items-center justify-center gap-4 mb-16">
          <div className="inline-flex items-center gap-2 text-stone-500 font-sans text-xs font-semibold uppercase tracking-wider bg-stone-50 px-4 py-1.5 rounded-full border border-gray-100">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>تصنيف المنتجات حسب الفئة</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 bg-stone-50 p-1.5 rounded-2xl border border-gray-100 shadow-sm max-w-full">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-2.5 rounded-xl font-sans text-xs sm:text-sm font-bold transition-all duration-300 relative cursor-pointer ${
                  selectedCategory === category.id
                    ? "text-white"
                    : "text-stone-600 hover:text-stone-900 hover:bg-white"
                }`}
              >
                {selectedCategory === category.id && (
                  <motion.div
                    layoutId="activeCategory"
                    className="absolute inset-0 bg-[#1a1a1a] rounded-xl z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{category.arabicName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={setSelectedProduct}
                onImageClick={handleImageClick}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Informative placeholder notice */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 p-5 rounded-2xl bg-[#faf9f6] border border-stone-200/50 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-right max-w-4xl mx-auto shadow-sm"
        >
          <div className="p-3 rounded-xl bg-[#C5A059]/10 text-[#C5A059]">
            <Info className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="font-sans font-bold text-[#1a1a1a] text-sm sm:text-base">استعراض تفاعلي كامل وصور حقيقية:</h4>
            <p className="font-sans text-xs sm:text-sm text-stone-500 leading-relaxed">
              لقد قمنا بنجاح باستبدال كافة الصور الوهمية وتحميل صور منتجاتك الحقيقية والفاخرة. يمكنك دائماً إضافة منتجات جديدة أو تعديل المواصفات التفصيلية والأسعار مباشرة من ملف البيانات.
            </p>
          </div>
        </motion.div>

      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            contactInfo={contactInfo}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>

      {/* Interactive Lightbox Slider */}
      <Lightbox
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        products={filteredProducts}
        currentIndex={lightboxIndex}
        onNavigate={handleLightboxNavigate}
      />
    </section>
  );
}
