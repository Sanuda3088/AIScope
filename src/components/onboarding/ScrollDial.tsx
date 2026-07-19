"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

interface ScrollDialProps {
  items: string[];
  value: string;
  onChange: (value: string) => void;
  height?: number;
  itemHeight?: number;
}

export function ScrollDial({ items, value, onChange, height = 200, itemHeight = 50 }: ScrollDialProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragY = useMotionValue(0);
  const [activeIndex, setActiveIndex] = useState(Math.max(0, items.indexOf(value)));

  // Initial offset calculation based on value
  const initialOffset = -activeIndex * itemHeight;

  useEffect(() => {
    dragY.set(initialOffset);
  }, [activeIndex, dragY, initialOffset]);

  const handleDragEnd = () => {
    const y = dragY.get();
    const index = Math.round(-y / itemHeight);
    const clampedIndex = Math.max(0, Math.min(index, items.length - 1));
    setActiveIndex(clampedIndex);
    onChange(items[clampedIndex]);
    dragY.set(-clampedIndex * itemHeight);
  };

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden w-full touch-none"
      style={{ height, touchAction: "none" }}
    >
      <div className="absolute top-1/2 left-0 right-0 border-y border-white/10 pointer-events-none" style={{ height: itemHeight, marginTop: -itemHeight / 2 }} />
      <motion.div
        drag="y"
        dragConstraints={{ top: -(items.length - 1) * itemHeight, bottom: 0 }}
        dragElastic={0.2}
        style={{ y: dragY, paddingTop: height / 2 - itemHeight / 2 }}
        onDragEnd={handleDragEnd}
        className="w-full"
      >
        {items.map((item, index) => {
          // Add opacity/scale calculation based on distance from center
          return (
            <motion.div
              key={index}
              className="flex items-center justify-center font-sans text-xl"
              style={{ height: itemHeight }}
            >
              <DialItem item={item} index={index} dragY={dragY} itemHeight={itemHeight} activeIndex={activeIndex} />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

import type { MotionValue } from "framer-motion";

interface DialItemProps {
  item: string;
  index: number;
  dragY: MotionValue<number>;
  itemHeight: number;
  activeIndex: number;
}

function DialItem({ item, index, dragY, itemHeight, activeIndex }: DialItemProps) {
  // Center position of this item
  const itemCenter = index * itemHeight;

  // We map the drag position to the distance from center
  const distance = useTransform(dragY, (y: number) => {
    return Math.abs(y + itemCenter);
  });

  const opacity = useTransform(distance, [0, itemHeight, itemHeight * 2], [1, 0.4, 0.1]);
  const scale = useTransform(distance, [0, itemHeight], [1.1, 0.9]);

  return (
    <motion.div style={{ opacity, scale }} className={index === activeIndex ? "text-white" : "text-white/50"}>
      {item}
    </motion.div>
  );
}
