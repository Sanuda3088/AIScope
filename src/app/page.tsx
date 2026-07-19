"use client";

import { useAppContext } from "@/context/AppContext";
import { useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";
import { CosmosDashboard } from "@/components/dashboard/CosmosDashboard";
import { DailyOracle } from "@/components/oracle/DailyOracle";
import { CosmicSynergy } from "@/components/synergy/CosmicSynergy";

export default function Home() {
  const { state, isLoading } = useAppContext();
  const [currentTab, setCurrentTab] = useState("dashboard");

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950">
        <div className="w-16 h-16 border-t-2 border-white/20 border-r-2 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!state.hasOnboarded) {
    return <main className="min-h-screen bg-zinc-950"><OnboardingFlow /></main>;
  }

  return (
    <main className="min-h-screen bg-zinc-950 pb-28 relative">
      {currentTab === "dashboard" && <CosmosDashboard />}
      {currentTab === "oracle" && <DailyOracle />}
      {currentTab === "synergy" && <CosmicSynergy />}

      <BottomNav currentTab={currentTab} setTab={setCurrentTab} />
    </main>
  );
}
