import React from "react";
import { motion } from "motion/react";
import { 
  Phone, 
  MessageCircle, 
  Instagram, 
  Send, 
  Mail, 
  MapPin, 
  Clock, 
  Sparkles,
  ArrowUpLeft,
  Facebook
} from "lucide-react";
import { contactInfo } from "../data";

export default function ContactSection() {
  // Pre-formatted links for contacts
  const cleanPhone = contactInfo.phone.replace(/\s+/g, "");
  const whatsappUrl = `https://wa.me/${contactInfo.whatsapp}`;
  const instagramUrl = `https://instagram.com/${contactInfo.instagram}`;
  const telegramUrl = `https://t.me/${contactInfo.telegram}`;
  const facebookUrl = `https://facebook.com/${contactInfo.facebook}`;
  const mailToUrl = `mailto:${contactInfo.email}`;

  const primaryCards = [
    {
      icon: MessageCircle,
      label: "محادثة واتساب مباشرة (الوسيلة الأساسية)",
      value: "07736133417",
      href: whatsappUrl,
      badge: "متصل الآن",
      color: "border-emerald-500/30 bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 text-emerald-600 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-100/50",
      isWhatsApp: true
    },
    {
      icon: Instagram,
      label: "الحساب الرسمي على إنستغرام",
      value: `@${contactInfo.instagram}`,
      href: instagramUrl,
      badge: "المعرض التفاعلي",
      color: "border-pink-500/30 bg-gradient-to-br from-pink-500/5 to-pink-500/10 text-pink-600 hover:border-pink-500 hover:shadow-lg hover:shadow-pink-100/50",
      isWhatsApp: false
    }
  ];

  const secondaryCards = [
    {
      icon: Phone,
      label: "الاتصال الهاتفي المباشر",
      value: "07736133417",
      href: `tel:${cleanPhone}`,
      color: "hover:bg-sky-50 hover:border-sky-500/30 text-sky-600 hover:shadow-sm"
    },
    {
      icon: Send,
      label: "قناتنا على تيليجرام",
      value: `@${contactInfo.telegram}`,
      href: telegramUrl,
      color: "hover:bg-blue-50 hover:border-blue-500/30 text-blue-500 hover:shadow-sm"
    },
    {
      icon: Facebook,
      label: "صفحتنا على فيسبوك",
      value: "Luxora",
      href: facebookUrl,
      color: "hover:bg-indigo-50 hover:border-indigo-500/30 text-indigo-600 hover:shadow-sm"
    },
    {
      icon: Mail,
      label: "البريد الإلكتروني الرسمي",
      value: contactInfo.email,
      href: mailToUrl,
      color: "hover:bg-amber-50 hover:border-[#C5A059]/30 text-[#C5A059] hover:shadow-sm"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-stone-50 text-[#1a1a1a] overflow-hidden relative border-t border-gray-100">
      {/* Decorative Orbs */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-[450px] h-[450px] bg-amber-100/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#C5A059] font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.25em] block mb-3">
            بـوابـة التـواصـل الـرسـميـة
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#1a1a1a] mb-6 leading-tight">
            تواصل مع مستشاري لوكسورا
          </h2>
          <p className="text-stone-500 font-sans text-base sm:text-lg leading-relaxed">
            فريقنا الاستشاري متواجد دائماً للإجابة على استفساراتك حول المنتجات وتسهيل عملية الحجز والتسليم المخصص.
          </p>
        </div>

        <div className="space-y-8">
          
          {/* Section: Official Contact Methods */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold font-sans text-[#1a1a1a] border-b border-gray-200 pb-4 flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-[#C5A059]" />
              <span>قنوات الاتصال الرسمية</span>
            </h3>

            {/* Primary Contacts Highlighted */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {primaryCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.a
                    key={idx}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -4 }}
                    className={`p-6 rounded-2xl bg-white border transition-all duration-300 flex flex-col justify-between gap-5 shadow-md ${card.color} group relative overflow-hidden`}
                  >
                    {card.isWhatsApp && (
                      <div className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                        <span className="flex h-2 w-2 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <span className="text-[10px] font-sans font-bold text-emerald-600">
                          {card.badge}
                        </span>
                      </div>
                    )}
                    {!card.isWhatsApp && (
                      <div className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/20">
                        <span className="text-[10px] font-sans font-bold text-pink-600">
                          {card.badge}
                        </span>
                      </div>
                    )}

                    <div className="p-4 rounded-xl bg-stone-50 border border-gray-100 text-inherit w-fit group-hover:bg-white transition-colors">
                      <Icon className="w-8 h-8" />
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-xs font-sans font-bold text-stone-400 uppercase tracking-wide block">
                        {card.label}
                      </span>
                      <span className="text-xl font-bold font-sans text-stone-800 group-hover:text-[#C5A059] transition-colors flex items-center gap-2">
                        <span>{card.value}</span>
                        <ArrowUpLeft className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-[-2px]" />
                      </span>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Secondary Contacts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {secondaryCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.a
                    key={idx}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    className={`p-4 rounded-xl bg-white border border-gray-100 transition-all duration-300 flex items-start gap-4 ${card.color} group shadow-sm`}
                  >
                    <div className="p-2.5 rounded-lg bg-stone-50 border border-gray-100 text-inherit group-hover:bg-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-sans font-bold text-stone-400 uppercase tracking-wide block">
                        {card.label}
                      </span>
                      <span className="text-xs font-sans font-medium text-stone-700 transition-colors flex items-center gap-1">
                        <span>{card.value}</span>
                        <ArrowUpLeft className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </span>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Address and Working Hours card */}
            <div className="p-6 rounded-2xl bg-white border border-gray-100 space-y-4 shadow-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5.5 h-5.5 text-[#C5A059] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-xs font-sans text-stone-400">الموقع والمقر الرئيسي (افتراضي):</span>
                  <p className="text-sm sm:text-base text-stone-700 font-sans">{contactInfo.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-gray-100 pt-4">
                <Clock className="w-5.5 h-5.5 text-[#C5A059] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-xs font-sans text-stone-400">أوقات العمل واستقبال الاستفسارات:</span>
                  <p className="text-sm sm:text-base text-stone-700 font-sans">{contactInfo.workingHours}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
