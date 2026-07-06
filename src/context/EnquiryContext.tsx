"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface EnquiryContextType {
  isOpen: boolean;
  productName: string | null;
  openEnquiry: (productName?: string) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextType | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [productName, setProductName] = useState<string | null>(null);

  const openEnquiry = useCallback((name?: string) => {
    setProductName(name ?? null);
    setIsOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsOpen(false);
    setProductName(null);
  }, []);

  return (
    <EnquiryContext.Provider value={{ isOpen, productName, openEnquiry, closeEnquiry }}>
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used within EnquiryProvider");
  return ctx;
}
