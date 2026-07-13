import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, Sparkles, ShieldCheck, Award, MessageCircle } from "lucide-react";

export default function Hero() {
  const scrollToProducts = () => {
    const productsSec = document.querySelector("#products");
    if (productsSec) {
      const offset = 80;
      const elementPosition = productsSec.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const scrollToContact = () => {
    const contactSec = document.querySelector("#contact");
    if (contactSec) {
      const offset = 80;
      const elementPosition = contactSec.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-stone-50 flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Premium Minimalist Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#C5A059]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-amber-100/30 rounded-full blur-[100px]" />
        <div 
          className="absolute inset-0 opacity-10 mix-blend-multiply bg-cover bg-center pointer-events-none"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=1920&auto=format&fit=crop')",
          }}
        />
        
        {/* Abstract thin vertical lines for high-end boutique look */}
        <div className="absolute inset-0 border-x border-gray-200/50 max-w-7xl mx-auto pointer-events-none flex justify-between">
          <div className="border-r border-gray-100 h-full w-[25%]" />
          <div className="border-r border-gray-100 h-full w-[25%]" />
          <div className="border-r border-gray-100 h-full w-[25%]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-50 via-stone-50/90 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#C5A059]/20 mb-8 shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-[#C5A059]" />
          <span className="text-xs font-semibold text-[#1a1a1a] font-sans tracking-wide">
            علامة تجارية رائدة وموثوقة
          </span>
        </motion.div>

        {/* Brand Name Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="mb-4"
        >
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif font-extrabold tracking-[0.2em] text-[#1a1a1a] leading-tight">
            LUXORA<span className="text-[#C5A059]">.</span>
          </h1>
          <p className="text-stone-500 font-sans tracking-[0.3em] text-sm sm:text-lg font-medium mt-2">
            لوكســورا
          </p>
        </motion.div>

        {/* Professional Slogan */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold text-[#1a1a1a] mb-6 leading-[1.2]"
        >
          نقدم منتجات <span className="text-[#C5A059]">أصلية</span><br />بجودة عالية
        </motion.h2>

        {/* Elegant short pitch */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-2xl mx-auto text-stone-500 font-sans text-base sm:text-lg leading-relaxed mb-12"
        >
          تجربة تسوق فريدة تجمع بين الفخامة والبساطة. نحن في لوكسورا نلتزم بتقديم الأفضل لعملائنا عبر قطع حصرية وحرفية استثنائية من الساعات الفاخرة، العطور، والنظارات المصممة بعناية فائقة.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <button
            onClick={scrollToProducts}
            className="w-full sm:w-auto px-8 py-4 bg-[#1a1a1a] text-white font-sans font-bold rounded-full transition-all duration-300 transform hover:-translate-y-0.5 hover:bg-[#C5A059] shadow-md flex items-center justify-center gap-2 text-base cursor-pointer"
          >
            <span>تصفح المنتجات</span>
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          </button>

          <a
            href="https://wa.me/9647736133417"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-emerald-600 text-white font-sans font-bold rounded-full transition-all duration-300 transform hover:-translate-y-0.5 hover:bg-emerald-700 shadow-md flex items-center justify-center gap-2 text-base cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>تواصل عبر واتساب</span>
          </a>
          
          <button
            onClick={scrollToContact}
            className="w-full sm:w-auto px-8 py-4 bg-white text-[#1a1a1a] font-sans font-semibold rounded-full border border-gray-200 hover:border-[#C5A059] transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-base cursor-pointer shadow-sm"
          >
            <span>اتصل بنا</span>
          </button>
        </motion.div>

        {/* Micro-Features Row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-20 pt-10 border-t border-gray-150 text-stone-400"
        >
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#C5A059]" />
            <span className="text-xs sm:text-sm font-medium text-stone-600">أصالة وجودة مضمونة</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Award className="w-5 h-5 text-[#C5A059]" />
            <span className="text-xs sm:text-sm font-medium text-stone-600">حرفية عالية بالتصنيع</span>
          </div>
          <div className="col-span-2 md:col-span-1 flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5 text-[#C5A059]" />
            <span className="text-xs sm:text-sm font-medium text-stone-600">دعم مخصص واستشارة VIP</span>
          </div>
        </motion.div>
      </div>

      {/* Elegant scroll down prompt */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
        <span className="text-[10px] text-stone-500 font-sans uppercase tracking-[0.25em]">انزل للتصفح</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-1.5 h-6 bg-[#C5A059] rounded-full"
        />
      </div>
    </section>
  );
}
