"use client";

import { motion } from "framer-motion";
import { useAppContext } from "@/context/AppContext";

export function DailyOracle() {
  const { state } = useAppContext();
  const oracle = state.dailyOracle;

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full max-w-sm rounded-[2rem] p-8 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)`,
          boxShadow: `0 0 40px -10px ${oracle.luckyColor}40, inset 0 0 0 1px rgba(255,255,255,0.1)`
        }}
      >
        {/* Glow effect matching lucky color */}
        <div
          className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-[60px] opacity-30"
          style={{ backgroundColor: oracle.luckyColor }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full blur-[60px] opacity-20"
          style={{ backgroundColor: oracle.luckyColor }}
        />

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-8">
            <span className="text-xs uppercase tracking-widest text-white/50">Daily Oracle</span>
            <span className="text-xs text-white/50">{oracle.date}</span>
          </div>

          <h3 className="font-serif text-3xl leading-snug mb-12 text-white/90">
            &quot;{oracle.quote}&quot;
          </h3>

          <div className="flex items-center gap-4">
            <div
              className="w-4 h-4 rounded-full shadow-inner"
              style={{ backgroundColor: oracle.luckyColor }}
            />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-white/40">Aura</span>
              <span className="text-sm text-white/80">{oracle.colorName}</span>
            </div>
          </div>
        </div>

        {/* Minimalist Watermark for sharing */}
        <div className="absolute bottom-6 right-6 opacity-30 flex items-center gap-2 pointer-events-none">
          <div className="w-3 h-3 border border-white rounded-full flex items-center justify-center">
            <div className="w-1 h-1 bg-white rounded-full" />
          </div>
          <span className="text-[10px] tracking-widest uppercase">Cosmos</span>
        </div>
      </motion.div>

      <p className="mt-8 text-xs text-white/30 uppercase tracking-widest">Hold to save • Tap to share</p>
    </div>
  );
}
