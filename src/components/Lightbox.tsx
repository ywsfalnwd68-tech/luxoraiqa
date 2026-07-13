import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronRight, ChevronLeft, ZoomIn, ZoomOut, RotateCw } from "lucide-react";
import { Product } from "../types";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  currentIndex: number;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ isOpen, onClose, products, currentIndex, onNavigate }: LightboxProps) {
  const [scale, setScale] = React.useState(1);
  const [rotation, setRotation] = React.useState(0);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") handlePrev();
      if (e.key === "ArrowLeft") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex]);

  // Reset scale and rotation on item change
  useEffect(() => {
    setScale(1);
    setRotation(0);
  }, [currentIndex]);

  if (!isOpen || currentIndex < 0 || currentIndex >= products.length) return null;

  const currentProduct = products[currentIndex];

  const handleNext = () => {
    onNavigate((currentIndex + 1) % products.length);
  };

  const handlePrev = () => {
    onNavigate((currentIndex - 1 + products.length) % products.length);
  };

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.25, 0.5));
  };

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col justify-between select-none"
      >
        {/* Top bar with tools and close */}
        <div className="w-full p-4 flex items-center justify-between z-10 bg-gradient-to-b from-black/60 to-transparent">
          {/* Product details */}
          <div className="text-right">
            <span className="text-[10px] sm:text-xs text-[#C5A059] font-sans font-bold tracking-widest uppercase">
              {currentProduct.arabicCategory} • {currentProduct.name}
            </span>
            <h3 className="text-white font-sans text-sm sm:text-base font-bold">
              {currentProduct.arabicName}
            </h3>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={handleZoomOut}
              className="p-2 rounded-full bg-stone-900/80 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800/50 transition-colors cursor-pointer"
              title="تصغير"
            >
              <ZoomOut className="w-5 h-5" />
            </button>
            <button
              onClick={handleZoomIn}
              className="p-2 rounded-full bg-stone-900/80 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800/50 transition-colors cursor-pointer"
              title="تكبير"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
            <button
              onClick={handleRotate}
              className="p-2 rounded-full bg-stone-900/80 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-800/50 transition-colors cursor-pointer"
              title="تدوير"
            >
              <RotateCw className="w-5 h-5" />
            </button>
            <div className="w-[1px] h-6 bg-stone-800" />
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#C5A059]/20 hover:bg-[#C5A059] text-[#C5A059] hover:text-white border border-[#C5A059]/30 transition-all cursor-pointer"
              title="إغلاق"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main interactive stage */}
        <div className="relative flex-1 flex items-center justify-center overflow-hidden p-4">
          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute right-4 sm:right-6 z-10 p-3.5 rounded-full bg-stone-900/85 hover:bg-stone-800 text-stone-300 hover:text-[#C5A059] border border-stone-800 transition-all cursor-pointer shadow-lg"
            aria-label="Previous image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute left-4 sm:left-6 z-10 p-3.5 rounded-full bg-stone-900/85 hover:bg-stone-800 text-stone-300 hover:text-[#C5A059] border border-stone-800 transition-all cursor-pointer shadow-lg"
            aria-label="Next image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Active Image container with animation */}
          <motion.div
            key={currentProduct.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="max-w-full max-h-[75vh] flex items-center justify-center overflow-hidden"
          >
            <motion.img
              src={currentProduct.image}
              alt={currentProduct.arabicName}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl transition-transform duration-200"
              style={{
                transform: `scale(${scale}) rotate(${rotation}deg)`,
                cursor: scale > 1 ? "grab" : "default",
              }}
              drag={scale > 1}
              dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
            />
          </motion.div>
        </div>

        {/* Bottom bar with status indicator */}
        <div className="w-full p-6 text-center z-10 bg-gradient-to-t from-black/80 to-transparent">
          <p className="text-stone-400 text-xs font-sans tracking-widest uppercase">
            قطعة {currentIndex + 1} من {products.length}
          </p>
          <div className="flex justify-center gap-1.5 mt-3">
            {products.map((_, index) => (
              <button
                key={index}
                onClick={() => onNavigate(index)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  index === currentIndex ? "w-8 bg-[#C5A059]" : "w-1.5 bg-stone-700 hover:bg-stone-500"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
