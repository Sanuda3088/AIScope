"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

interface TimeDialProps {
  value: { hour: number; minute: number; period: "AM" | "PM" };
  onChange: (value: { hour: number; minute: number; period: "AM" | "PM" }) => void;
}

export function TimeDial({ value, onChange }: TimeDialProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [angle] = useState(() => {
    // Convert current time to an initial angle (0 to 360)
    let h = value.hour % 12;
    if (h === 0) h = 12;
    const totalMinutes = (h * 60) + value.minute;
    return (totalMinutes / (12 * 60)) * 360;
  });

  const rotation = useMotionValue(angle);

  // Derive time from rotation (assuming 360 deg = 12 hours)
  useEffect(() => {
    return rotation.onChange((v) => {
      let normalizedAngle = v % 360;
      if (normalizedAngle < 0) normalizedAngle += 360;

      const totalMinutes = (normalizedAngle / 360) * (12 * 60);
      let hour = Math.floor(totalMinutes / 60);
      let minute = Math.floor(totalMinutes % 60);

      if (hour === 0) hour = 12;

      // Snapping to 5 minutes for smoother feel, or exact minutes if preferred
      minute = Math.round(minute / 5) * 5;
      if (minute === 60) {
        minute = 0;
        hour = hour === 12 ? 1 : hour + 1;
      }

      onChange({ hour, minute, period: value.period });
    });
  }, [rotation, onChange, value.period]);

  const togglePeriod = () => {
    onChange({ ...value, period: value.period === "AM" ? "PM" : "AM" });
  };

  return (
    <div className="relative w-64 h-64 mx-auto touch-none" style={{ touchAction: "none" }} ref={containerRef}>
      {/* Outer Dial */}
      <motion.div
        drag="x" // We'll simulate rotation with horizontal drag for simplicity and tactile feel
        dragConstraints={{ left: -10000, right: 10000 }}
        style={{ rotate: rotation }}
        onDrag={(e, info) => {
           // Basic mapping of drag x to rotation
           rotation.set(rotation.get() + info.delta.x);
        }}
        className="absolute inset-0 rounded-full border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.05)] flex items-center justify-center cursor-grab active:cursor-grabbing"
      >
        <div className="w-4 h-4 bg-white rounded-full absolute -top-2 shadow-[0_0_10px_2px_rgba(255,255,255,0.8)]" />
      </motion.div>

      {/* Inner display */}
      <div className="absolute inset-4 rounded-full bg-zinc-950/80 backdrop-blur-md flex flex-col items-center justify-center pointer-events-none">
        <div className="text-4xl font-sans font-light tracking-wider">
          {value.hour.toString().padStart(2, '0')}:{value.minute.toString().padStart(2, '0')}
        </div>
        <button
          onClick={togglePeriod}
          className="mt-2 px-3 py-1 rounded-full bg-white/10 text-sm font-medium hover:bg-white/20 transition-colors pointer-events-auto"
        >
          {value.period}
        </button>
      </div>
    </div>
  );
}
