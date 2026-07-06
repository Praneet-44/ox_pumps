"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Product } from "@/data/products";

interface ComparisonContextType {
  comparedProducts: Product[];
  addToCompare: (product: Product) => void;
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  isInCompare: (id: string) => boolean;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const ComparisonContext = createContext<ComparisonContextType | null>(null);

const MAX_COMPARE = 3;

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [comparedProducts, setComparedProducts] = useState<Product[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addToCompare = useCallback((product: Product) => {
    setComparedProducts((prev) => {
      if (prev.find((p) => p.id === product.id)) return prev;
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, product];
    });
    setIsOpen(true);
  }, []);

  const removeFromCompare = useCallback((id: string) => {
    setComparedProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const clearCompare = useCallback(() => {
    setComparedProducts([]);
    setIsOpen(false);
  }, []);

  const isInCompare = useCallback(
    (id: string) => comparedProducts.some((p) => p.id === id),
    [comparedProducts]
  );

  return (
    <ComparisonContext.Provider
      value={{
        comparedProducts,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </ComparisonContext.Provider>
  );
}

export function useComparison() {
  const ctx = useContext(ComparisonContext);
  if (!ctx) throw new Error("useComparison must be used within ComparisonProvider");
  return ctx;
}
