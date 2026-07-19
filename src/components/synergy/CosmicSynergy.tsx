"use client";

import { motion, useMotionValue, useTransform, AnimatePresence } from "framer-motion";
import { useAppContext } from "@/context/AppContext";

interface MatchProfile {
  id: string;
  name: string;
  sunSign: string;
  element: string;
  synergyScore: number;
  bio: string;
}

export function CosmicSynergy() {
  const { state, popMatchQueue } = useAppContext();
  const queue = state.matchQueue;

  if (queue.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center mb-8"
        >
          <div className="w-1 h-1 bg-white/50 rounded-full" />
        </motion.div>
        <h3 className="font-serif text-2xl text-white/80 mb-2">The cosmos is quiet</h3>
        <p className="text-white/40 text-sm">Return later for new alignments.</p>
      </div>
    );
  }

  // We only render the top two cards to save DOM elements and create the stacked effect
  const activeCard = queue[0];
  const nextCard = queue[1];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[80vh] px-6 overflow-hidden">

      <div className="text-center absolute top-16 w-full z-10">
        <h2 className="font-serif text-2xl">Cosmic Synergy</h2>
        <p className="text-xs text-white/40 tracking-widest uppercase mt-1">Align or Pass</p>
      </div>

      <div className="relative w-full max-w-sm h-[60vh] mt-16">
        <AnimatePresence>
          {nextCard && (
            <motion.div
              key={nextCard.id}
              className="absolute inset-0 bg-zinc-900 rounded-[2rem] border border-white/5 shadow-2xl flex flex-col justify-end p-8"
              initial={{ scale: 0.95, opacity: 0.5, y: 20 }}
              animate={{ scale: 0.95, opacity: 0.5, y: 20 }}
            >
              <ProfileContent profile={nextCard} />
            </motion.div>
          )}

          {activeCard && (
            <SwipeableCard key={activeCard.id} profile={activeCard} onDismiss={popMatchQueue} />
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}

function SwipeableCard({ profile, onDismiss }: { profile: MatchProfile, onDismiss: () => void }) {
  const x = useMotionValue(0);

  // Transform x position into rotation and opacity for visual feedback
  const rotate = useTransform(x, [-200, 200], [-10, 10]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0.5, 1, 1, 1, 0.8]);

  // Swipe Left: Grayscale effect
  const filter = useTransform(x, [-150, 0], ["grayscale(100%)", "grayscale(0%)"]);

  // Swipe Right: Glow effect (violet/gold)
  const glowOpacity = useTransform(x, [0, 150], [0, 1]);
  const bgGradient = useTransform(
    x,
    [0, 150],
    ["rgba(139, 92, 246, 0)", "rgba(139, 92, 246, 0.4)"] // Violet glow
  );

  const handleDragEnd = (e: MouseEvent | TouchEvent | PointerEvent, info: { offset: { x: number; y: number } }) => {
    if (Math.abs(info.offset.x) > 100) {
      // Swiped far enough
      onDismiss();
    }
  };

  const getAuraColor = (score: number) => {
    if (score >= 90) return "text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.5)]";
    if (score >= 75) return "text-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.5)]";
    return "text-orange-400 shadow-[0_0_15px_rgba(251,146,60,0.5)]";
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragEnd={handleDragEnd}
      style={{ x, rotate, opacity, filter, touchAction: "none" }}
      className="absolute inset-0 bg-zinc-900 rounded-[2rem] border border-white/10 shadow-2xl flex flex-col justify-end p-8 cursor-grab active:cursor-grabbing overflow-hidden"
      exit={{ x: x.get() > 0 ? 500 : -500, opacity: 0, transition: { duration: 0.3 } }}
    >

      {/* Dynamic Right-Swipe Glow Overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: glowOpacity, background: bgGradient }}
      />

      <ProfileContent profile={profile} auraClass={getAuraColor(profile.synergyScore)} />

      {/* Action overlays for immediate feedback */}
      <motion.div className="absolute top-8 left-8 border-2 border-red-500 text-red-500 rounded-lg px-4 py-2 font-bold uppercase tracking-wider text-xl rotate-[-15deg]" style={{ opacity: useTransform(x, [-50, -100], [0, 1]) }}>
        Pass
      </motion.div>
      <motion.div className="absolute top-8 right-8 border-2 border-purple-400 text-purple-400 rounded-lg px-4 py-2 font-bold uppercase tracking-wider text-xl rotate-[15deg]" style={{ opacity: useTransform(x, [50, 100], [0, 1]) }}>
        Align
      </motion.div>

    </motion.div>
  );
}

function ProfileContent({ profile, auraClass = "" }: { profile: MatchProfile, auraClass?: string }) {
  return (
    <div className="relative z-10">
      <div className="flex items-end justify-between mb-4">
        <div>
          <h3 className="font-serif text-4xl mb-1">{profile.name}</h3>
          <p className="text-white/60 text-sm">
            {profile.sunSign} • {profile.element}
          </p>
        </div>
        <div className={`flex items-center justify-center w-12 h-12 rounded-full bg-zinc-950 border border-white/10 ${auraClass}`}>
          <span className="text-sm font-bold">{profile.synergyScore}%</span>
        </div>
      </div>
      <p className="text-white/80 text-sm leading-relaxed">
        &quot;{profile.bio}&quot;
      </p>
    </div>
  );
}
