"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppContext } from "@/context/AppContext";
import { ScrollDial } from "./ScrollDial";
import { TimeDial } from "./TimeDial";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString());
const currentYear = new Date().getFullYear();
const years = Array.from({ length: 100 }, (_, i) => (currentYear - i).toString());

export function OnboardingFlow() {
  const { setOnboarded } = useAppContext();
  const [step, setStep] = useState(0);

  // User Data State
  const [name, setName] = useState("");
  const [date, setDate] = useState({ month: "January", day: "1", year: "2000" });
  const [time, setTime] = useState<{ hour: number; minute: number; period: "AM" | "PM" }>({ hour: 12, minute: 0, period: "PM" });
  const [location, setLocation] = useState("");

  const nextStep = () => setStep((p) => p + 1);

  // Finish onboarding
  useEffect(() => {
    if (step === 5) {
      const timer = setTimeout(() => {
        setOnboarded({
          name,
          birthDate: { month: date.month, day: parseInt(date.day), year: parseInt(date.year) },
          birthTime: time,
          location
        });
      }, 3000); // 3 seconds loading
      return () => clearTimeout(timer);
    }
  }, [step, setOnboarded, name, date, time, location]);

  // Background color calculation based on time
  const getBackgroundColor = () => {
    if (step !== 2) return "bg-zinc-950"; // default for other steps

    // Map time to a subtle background gradient
    const hour24 = time.period === "PM" && time.hour !== 12 ? time.hour + 12 : (time.period === "AM" && time.hour === 12 ? 0 : time.hour);

    if (hour24 >= 5 && hour24 < 10) return "bg-orange-950/20"; // Dawn
    if (hour24 >= 10 && hour24 < 16) return "bg-blue-950/20"; // Day
    if (hour24 >= 16 && hour24 < 20) return "bg-purple-950/20"; // Dusk
    return "bg-zinc-950"; // Night
  };

  const slideVariants = {
    initial: { x: "100%", opacity: 0 },
    enter: { x: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 300, damping: 30 } },
    exit: { x: "-100%", opacity: 0, transition: { duration: 0.2 } },
  };

  return (
    <div className={`relative min-h-screen overflow-hidden transition-colors duration-1000 ${getBackgroundColor()}`}>
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="step-1" variants={slideVariants} initial="initial" animate="enter" exit="exit" className="absolute inset-0 flex flex-col items-center justify-center p-8">
            <h1 className="font-serif text-4xl text-center mb-12 text-white/90">What should the universe call you?</h1>
            <input
              type="text"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full max-w-xs bg-transparent border-b border-white/20 text-center text-2xl pb-2 focus:outline-none focus:border-white/60 focus:shadow-[0_4px_12px_-4px_rgba(255,255,255,0.2)] transition-all"
              placeholder="Your name"
              onKeyDown={(e) => e.key === 'Enter' && name && nextStep()}
            />
            <button onClick={nextStep} disabled={!name} className="mt-12 px-8 py-3 rounded-full bg-white text-zinc-950 font-medium disabled:opacity-30 disabled:cursor-not-allowed">Continue</button>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div key="step-2" variants={slideVariants} initial="initial" animate="enter" exit="exit" className="absolute inset-0 flex flex-col items-center justify-center p-8">
            <h1 className="font-serif text-4xl text-center mb-12 text-white/90">When did you arrive?</h1>
            <div className="flex gap-4 w-full max-w-md bg-white/5 rounded-3xl p-6 backdrop-blur-md">
              <ScrollDial items={months} value={date.month} onChange={(v) => setDate(p => ({ ...p, month: v }))} />
              <ScrollDial items={days} value={date.day} onChange={(v) => setDate(p => ({ ...p, day: v }))} />
              <ScrollDial items={years} value={date.year} onChange={(v) => setDate(p => ({ ...p, year: v }))} />
            </div>
            <button onClick={nextStep} className="mt-12 px-8 py-3 rounded-full bg-white text-zinc-950 font-medium">Continue</button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step-3" variants={slideVariants} initial="initial" animate="enter" exit="exit" className="absolute inset-0 flex flex-col items-center justify-center p-8">
            <h1 className="font-serif text-4xl text-center mb-16 text-white/90">What time did the stars align?</h1>
            <TimeDial value={time} onChange={setTime} />
            <button onClick={nextStep} className="mt-20 px-8 py-3 rounded-full bg-white text-zinc-950 font-medium">Continue</button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="step-4" variants={slideVariants} initial="initial" animate="enter" exit="exit" className="absolute inset-0 flex flex-col items-center justify-center p-8">
            <h1 className="font-serif text-4xl text-center mb-12 text-white/90">Where were you looking up from?</h1>
            <input
              type="text"
              autoFocus
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full max-w-xs bg-transparent border-b border-white/20 text-center text-xl pb-2 focus:outline-none focus:border-white/60 focus:shadow-[0_4px_12px_-4px_rgba(255,255,255,0.2)] transition-all"
              placeholder="City, Country"
              onKeyDown={(e) => e.key === 'Enter' && location && nextStep()}
            />
            <button onClick={nextStep} disabled={!location} className="mt-12 px-8 py-3 rounded-full bg-white text-zinc-950 font-medium disabled:opacity-30 disabled:cursor-not-allowed">Align My Chart</button>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div key="step-5" variants={slideVariants} initial="initial" animate="enter" exit="exit" className="absolute inset-0 flex flex-col items-center justify-center p-8">
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.2, 1] }}
              transition={{ rotate: { duration: 8, repeat: Infinity, ease: "linear" }, scale: { duration: 2, repeat: Infinity } }}
              className="w-24 h-24 rounded-full border border-white/20 border-t-white shadow-[0_0_40px_rgba(255,255,255,0.1)] mb-8"
            />
            <h1 className="font-serif text-2xl text-center text-white/70 animate-pulse">Aligning the planets...</h1>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
