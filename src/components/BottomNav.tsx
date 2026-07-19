"use client";

import { Home, Sparkles, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

interface BottomNavProps {
  currentTab: string;
  setTab: (tab: string) => void;
}

export function BottomNav({ currentTab, setTab }: BottomNavProps) {
  const tabs = [
    { id: "dashboard", icon: Home },
    { id: "oracle", icon: Sparkles },
    { id: "synergy", icon: Layers },
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="flex items-center gap-6 rounded-full bg-white/10 px-8 py-4 backdrop-blur-xl border border-white/5 shadow-2xl">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setTab(tab.id)}
              className={cn(
                "relative flex flex-col items-center justify-center p-2 transition-colors duration-300",
                isActive ? "text-white" : "text-white/40 hover:text-white/70"
              )}
            >
              <Icon className="w-6 h-6 stroke-1" />
              {isActive && (
                <div className="absolute -bottom-1 w-1 h-1 bg-white rounded-full shadow-[0_0_8px_2px_rgba(255,255,255,0.4)]" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
