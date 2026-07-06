import Hero from "@/components/home/Hero";
import FeaturesBar from "@/components/home/FeaturesBar";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductGrid from "@/components/products/ProductGrid";
import PageTransition from "@/components/layout/PageTransition";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <FeaturesBar />

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Our Product Range"
            highlight="Product"
            subtitle="Premium quality pumps engineered for every application"
          />
          <ProductGrid showFilters={false} limit={8} />
          <div className="text-center mt-10">
            <Link href="/products" className="btn-outline">
              View All Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <section className="section-padding hero-gradient relative overflow-hidden">
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white uppercase mb-4">
            Ready to Find Your Perfect Pump?
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Contact our experts for personalized recommendations and competitive pricing.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              Get in Touch
            </Link>
            <Link href="/products" className="btn-secondary">
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
