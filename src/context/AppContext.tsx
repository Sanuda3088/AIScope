"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import localforage from "localforage";
import { mockData } from "../data/mockData";

type UserData = typeof mockData.user;
type DailyOracle = typeof mockData.dailyOracle;
type MatchmakingProfile = typeof mockData.matchmakingQueue[0];

interface AppState {
  hasOnboarded: boolean;
  userData: Partial<UserData> | null;
  astrologySystem: "tropical" | "sidereal";
  dailyOracle: DailyOracle;
  matchQueue: MatchmakingProfile[];
}

interface AppContextType {
  state: AppState;
  setOnboarded: (data: Partial<UserData>) => void;
  toggleAstrologySystem: () => void;
  popMatchQueue: () => void;
  isLoading: boolean;
}

const defaultState: AppState = {
  hasOnboarded: false,
  userData: null,
  astrologySystem: "tropical",
  dailyOracle: mockData.dailyOracle,
  matchQueue: mockData.matchmakingQueue,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(defaultState);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadState = async () => {
      try {
        const storedState = await localforage.getItem<AppState>("cosmos_app_state");
        if (storedState) {
          // Merge with mock data to keep fresh queue/oracle for now, but preserve onboarding & system
          setState({
            ...storedState,
            dailyOracle: mockData.dailyOracle, // Keeping fresh mock data for oracle
            matchQueue: storedState.matchQueue.length > 0 ? storedState.matchQueue : mockData.matchmakingQueue,
          });
        }
      } catch (err) {
        console.error("Failed to load state from localforage:", err);
      } finally {
        setIsLoading(false);
      }
    };
    loadState();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      localforage.setItem("cosmos_app_state", state);
    }
  }, [state, isLoading]);

  const setOnboarded = (userData: Partial<UserData>) => {
    setState((prev) => ({
      ...prev,
      hasOnboarded: true,
      // For mock purposes, just merge their inputs with our mock 'big3'
      userData: { ...mockData.user, ...userData },
    }));
  };

  const toggleAstrologySystem = () => {
    setState((prev) => ({
      ...prev,
      astrologySystem: prev.astrologySystem === "tropical" ? "sidereal" : "tropical",
    }));
  };

  const popMatchQueue = () => {
    setState((prev) => ({
      ...prev,
      matchQueue: prev.matchQueue.slice(1),
    }));
  };

  return (
    <AppContext.Provider value={{ state, setOnboarded, toggleAstrologySystem, popMatchQueue, isLoading }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
