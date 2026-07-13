import React from "react";
import { motion } from "motion/react";
import { Diamond, Award } from "lucide-react";

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden relative border-t border-gray-100">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#C5A059] blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-4">
              <span className="text-[#C5A059] font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.2em] block">
                مـن نـحـن
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#1a1a1a] tracking-wide leading-tight">
                قصة الفخامة والأصالة <br />
                تتجسد في <span className="text-[#C5A059]">لوكسورا</span>
              </h2>
            </div>

            <p className="text-[#1a1a1a]/80 font-sans text-base sm:text-lg leading-relaxed">
              تأسست <strong>لوكسورا (Luxora)</strong> لتكون الوجهة الأولى والمنصة الحصرية لكل من ينشد التميز والفرادة. نحن لسنا مجرد دار لعرض السلع؛ بل نحن قصة شغف تجمع بين المهارات الحرفية التقليدية والتصاميم العصرية فائقة التطور.
            </p>

            <p className="text-stone-500 font-sans text-sm sm:text-base leading-relaxed">
              نقوم في لوكسورا باختيار وتصميم كل قطعة بعناية لا متناهية لتكون بمثابة استثمار حقيقي يدوم طويلاً، حيث نلتزم بالمعايير العالمية للجودة، ونتعاون مع أرقى المصانع في سويسرا وإيطاليا وفرنسا لضمان منتجات أصلية تفوق التوقعات وتلبي رغبات النخبة.
            </p>

            {/* Core Values Minimalist Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-[#C5A059] shadow-sm">
                  <Diamond className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[#1a1a1a] font-sans font-semibold text-base mb-1">الرؤية الفريدة</h3>
                  <p className="text-stone-500 font-sans text-xs leading-relaxed">
                    أن نضع بين يديك مقتنيات تجعلك متفرداً في كل محفل وبأرقى المظاهر الممكنة.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-[#C5A059] shadow-sm">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[#1a1a1a] font-sans font-semibold text-base mb-1">الحرفية الفائقة</h3>
                  <p className="text-stone-500 font-sans text-xs leading-relaxed">
                    عملية تصنيع دقيقة بالمليمتر تجمع بين أصالة التصميم ومتانة المواد والخامات.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Premium Image Frame */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            {/* Elegant luxury frame decoration */}
            <div className="absolute -top-4 -right-4 w-2/3 h-2/3 border-t-2 border-r-2 border-[#C5A059]/20 pointer-events-none rounded-tr-xl" />
            <div className="absolute -bottom-4 -left-4 w-2/3 h-2/3 border-b-2 border-l-2 border-[#C5A059]/20 pointer-events-none rounded-bl-xl" />
            
            <div className="relative rounded-lg overflow-hidden bg-gray-50 border border-gray-150 shadow-lg group">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop"
                alt="Bravora Craftsmanship Placeholder"
                referrerPolicy="no-referrer"
                className="w-full h-[350px] sm:h-[450px] object-cover filter brightness-90 group-hover:brightness-95 transition-all duration-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-6 right-6 left-6 p-6 rounded-lg bg-white/95 backdrop-blur-sm border border-gray-150 shadow-sm">
                <p className="text-[#C5A059] font-sans text-xs font-bold uppercase tracking-wider mb-2">
                  معيار لوكسورا الذهبي
                </p>
                <p className="text-[#1a1a1a] font-sans text-sm font-medium leading-relaxed">
                  "الأناقة ليست مجرد مظهر، بل هي أسلوب حياة ينعكس في جودة كل قطعة تقتنيها."
                </p>
              </div>
            </div>

            {/* Float Badge */}
            <div className="absolute -top-6 -left-6 bg-[#C5A059] text-white font-serif font-bold text-lg w-16 h-16 rounded-full flex flex-col items-center justify-center shadow-md transform rotate-[-12deg]">
              <span className="text-[10px] font-sans leading-none opacity-95">تأسست</span>
              <span className="text-base font-bold leading-none">2020</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
