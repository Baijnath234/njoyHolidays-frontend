"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import type { Trip } from "@/data/trips";

interface CompareContextType {
  compareList: Trip[];
  isCompareOpen: boolean;
  setIsCompareOpen: (open: boolean) => void;
  toggleCompare: (trip: Trip) => void;
  removeCompare: (slug: string) => void;
  clearCompare: () => void;
  isInCompare: (slug: string) => boolean;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [compareList, setCompareList] = useState<Trip[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const toggleCompare = useCallback((trip: Trip) => {
    setCompareList((prev) => {
      const exists = prev.some((item) => item.slug === trip.slug);
      if (exists) {
        return prev.filter((item) => item.slug !== trip.slug);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), trip];
      }
      return [...prev, trip];
    });
  }, []);

  const removeCompare = useCallback((slug: string) => {
    setCompareList((prev) => prev.filter((item) => item.slug !== slug));
  }, []);

  const clearCompare = useCallback(() => {
    setCompareList([]);
    setIsCompareOpen(false);
  }, []);

  const isInCompare = useCallback(
    (slug: string) => compareList.some((item) => item.slug === slug),
    [compareList],
  );

  return (
    <CompareContext.Provider
      value={{
        compareList,
        isCompareOpen,
        setIsCompareOpen,
        toggleCompare,
        removeCompare,
        clearCompare,
        isInCompare,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error("useCompare must be used within CompareProvider");
  }
  return ctx;
}
