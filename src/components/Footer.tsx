import React from "react";
import { ArrowUp, Instagram, Facebook, Send, MessageSquare, ShieldAlert } from "lucide-react";
import { contactInfo } from "../data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const socialLinks = [
    { icon: MessageSquare, href: `https://wa.me/${contactInfo.whatsapp.replace(/\s+/g, "").replace("+", "")}`, label: "واتساب" },
    { icon: Instagram, href: `https://instagram.com/${contactInfo.instagram}`, label: "إنستانغرام" },
    { icon: Send, href: `https://t.me/${contactInfo.telegram}`, label: "تيليجرام" },
    { icon: Facebook, href: `https://facebook.com/${contactInfo.facebook}`, label: "فيسبوك" },
  ];

  return (
    <footer className="bg-[#1a1a1a] border-t border-stone-800 text-stone-400 font-sans relative overflow-hidden">
      
      {/* Decorative vertical border lines */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-stone-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          {/* Logo Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/20 flex items-center justify-center">
                <span className="font-serif text-sm font-bold text-[#C5A059]">L</span>
              </div>
              <span className="text-lg font-serif font-bold text-white tracking-widest uppercase">
                LUXORA<span className="text-[#C5A059]">.</span>
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed max-w-sm">
              معرض المقتنيات والقطع الاستثنائية لوكسورا. ريادتنا نابعة من تمسكنا بأدق معايير الجودة، الشفافية، والحرفية لتقديم أفضل ما يستحقه الذوق الرفيع.
            </p>
          </div>

          {/* Social Channels Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-stone-200 uppercase tracking-wider">الحسابات وقنوات التواصل الرسمية</h4>
            
            <div className="flex items-center gap-3">
              {socialLinks.map((social, i) => {
                const Icon = social.icon;
                return (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 text-stone-400 hover:text-[#C5A059] hover:border-[#C5A059]/30 transition-all flex items-center justify-center shadow-inner"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Back to Top Column */}
          <div className="md:col-span-3 flex md:justify-end">
            <button
              onClick={scrollToTop}
              className="px-5 py-3 rounded-xl bg-stone-900 border border-stone-800 hover:border-[#C5A059]/20 text-stone-300 hover:text-[#C5A059] transition-all duration-300 flex items-center gap-2 cursor-pointer text-xs font-bold"
            >
              <span>العودة لأعلى الصفحة</span>
              <ArrowUp className="w-4 h-4 animate-bounce" />
            </button>
          </div>

        </div>

        {/* Legal Rights Line */}
        <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p className="font-sans">
            &copy; {new Date().getFullYear()} لوكسورا <span className="font-serif font-semibold tracking-wider">LUXORA</span>. جميع الحقوق محفوظة لجهة العرض الرسمية.
          </p>

          <div className="flex items-center gap-1 text-[11px] text-stone-500">
            <ShieldAlert className="w-3.5 h-3.5 text-[#C5A059]/50" />
            <span>موقع معرض رسمي آمن (بدون نظام دفع أو تخزين بيانات)</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
