import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function SplashLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Elegant timeout to simulate deep resource loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          id="splash-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center pointer-events-auto"
        >
          {/* Decorative premium thin lines in background */}
          <div className="absolute inset-0 max-w-7xl mx-auto pointer-events-none flex justify-between px-4 sm:px-6 lg:px-8">
            <div className="border-r border-gray-100 h-full w-[25%]" />
            <div className="border-r border-gray-100 h-full w-[25%]" />
            <div className="border-r border-gray-100 h-full w-[25%]" />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Elegant brand emblem with radial scale */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#C5A059] to-amber-600 p-[1.5px] flex items-center justify-center shadow-lg shadow-amber-100/40 mb-6"
            >
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <span className="font-serif text-2xl font-bold text-[#1a1a1a] tracking-wider">L</span>
              </div>
            </motion.div>

            {/* Brand text layout with spacing and typography */}
            <div className="overflow-hidden flex flex-col items-center">
              <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="text-3xl sm:text-4xl font-serif font-extrabold tracking-[0.25em] text-[#1a1a1a]"
              >
                LUXORA<span className="text-[#C5A059]">.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-[10px] text-[#C5A059] font-sans tracking-[0.3em] font-medium mt-2 uppercase"
              >
                لوكسورا الفاخرة
              </motion.p>
            </div>

            {/* Sophisticated premium linear loading track */}
            <div className="w-48 h-[1.5px] bg-gray-100 rounded-full mt-10 overflow-hidden relative">
              <motion.div
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{
                  repeat: 0,
                  duration: 1.4,
                  delay: 0.2,
                  ease: "easeInOut",
                }}
                className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
