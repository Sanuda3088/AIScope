"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAppContext } from "@/context/AppContext";

export function CosmosDashboard() {
  const { state, toggleAstrologySystem } = useAppContext();
  const userData = state.userData;

  if (!userData || !userData.big3) return null;

  const systemData = userData.big3[state.astrologySystem];

  return (
    <div className="flex flex-col items-center justify-start pt-16 px-6 min-h-screen">

      {/* Seamless Toggle */}
      <div className="flex items-center gap-4 mb-16 relative">
        <span className={`text-sm transition-colors ${state.astrologySystem === "tropical" ? "text-white" : "text-white/40"}`}>
          Western
        </span>
        <button
          onClick={toggleAstrologySystem}
          className="w-16 h-8 rounded-full bg-white/10 p-1 relative flex items-center shadow-inner"
        >
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="w-6 h-6 bg-white rounded-full shadow-md"
            style={{ x: state.astrologySystem === "tropical" ? 0 : 32 }}
          />
        </button>
        <span className={`text-sm transition-colors ${state.astrologySystem === "sidereal" ? "text-white" : "text-white/40"}`}>
          Eastern
        </span>
      </div>

      <div className="text-center mb-12">
        <h2 className="font-serif text-3xl mb-2">Hello, {userData.name}</h2>
        <p className="text-white/50 text-sm tracking-widest uppercase">Your Cosmic Blueprint</p>
      </div>

      {/* The Big 3 Display */}
      <div className="flex flex-col gap-6 w-full max-w-sm">
        <Big3Card label="Sun Sign" data={systemData.sun} color="bg-orange-500/10 text-orange-200 border-orange-500/20" />
        <Big3Card label="Moon Sign" data={systemData.moon} color="bg-blue-500/10 text-blue-200 border-blue-500/20" />
        <Big3Card label="Rising Sign" data={systemData.rising} color="bg-purple-500/10 text-purple-200 border-purple-500/20" />
      </div>

    </div>
  );
}

function Big3Card({ label, data, color }: { label: string, data: { sign: string, element: string, icon: string }, color: string }) {
  return (
    <div className={`p-6 rounded-3xl border backdrop-blur-md flex items-center justify-between ${color}`}>
      <div>
        <p className="text-xs uppercase tracking-widest opacity-60 mb-1">{label}</p>
        <AnimatePresence mode="wait">
          <motion.div
            key={data.sign}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="font-serif text-2xl">{data.sign}</h3>
            <p className="text-sm opacity-70 mt-1">{data.element}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="text-5xl opacity-80">
        <AnimatePresence mode="wait">
          <motion.span
            key={data.icon}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.3 }}
            className="block"
          >
            {data.icon}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
