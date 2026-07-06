"use client";

import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import EnquiryModal from "@/components/contact/EnquiryModal";
import ProductComparison from "@/components/products/ProductComparison";
import { ComparisonProvider } from "@/context/ComparisonContext";
import { EnquiryProvider } from "@/context/EnquiryContext";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <EnquiryProvider>
      <ComparisonProvider>
        <TopBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <EnquiryModal />
        <ProductComparison />
      </ComparisonProvider>
    </EnquiryProvider>
  );
}
