import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductGrid from "@/components/products/ProductGrid";
import Link from "next/link";
import { Download } from "lucide-react";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse OX Pumps complete range of self priming, centrifugal, submersible, borewell and jet pumps. ISO 9001 certified quality.",
};

export default function ProductsPage() {
  return (
    <PageTransition>
      <section className="hero-gradient py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white uppercase mb-4">
            Our <span className="text-ox-red">Products</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto mb-6">
            Explore our complete range of premium water pumps for every application.
          </p>
          <Link
            href="/catalog/ox-pumps-catalog.pdf"
            download
            className="btn-primary inline-flex"
          >
            <Download className="w-5 h-5" />
            Download Catalog PDF
          </Link>
        </div>
      </section>

      <section className="section-padding bg-ox-gray-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="All Products"
            highlight="Products"
            subtitle="Search, filter and compare our pump range"
          />
          <ProductGrid showFilters />
        </div>
      </section>
    </PageTransition>
  );
}
