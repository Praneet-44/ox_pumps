import type { Metadata } from "next";
import Link from "next/link";
import PageTransition from "@/components/layout/PageTransition";
import SectionHeading from "@/components/ui/SectionHeading";
import { applications } from "@/data/applications";
import {
  Wheat,
  Home,
  Factory,
  Building2,
  HeartPulse,
  Droplets,
  Drill,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Applications",
  description:
    "OX Pumps applications across agriculture, domestic water supply, industrial transfer, hotels, hospitals, irrigation and borewell systems.",
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  wheat: Wheat,
  home: Home,
  factory: Factory,
  building: Building2,
  "heart-pulse": HeartPulse,
  droplets: Droplets,
  drill: Drill,
};

export default function ApplicationsPage() {
  return (
    <PageTransition>
      <section className="hero-gradient py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white uppercase mb-4">
            Pump <span className="text-ox-red">Applications</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Reliable water pumping solutions for every sector and application across India.
          </p>
        </div>
      </section>

      <section className="section-padding bg-ox-gray-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Industries We Serve"
            highlight="Serve"
            subtitle="From farms to hospitals, OX Pumps powers water everywhere"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {applications.map((app) => {
              const Icon = iconMap[app.icon] || Droplets;
              return (
                <div
                  key={app.id}
                  className="glass-card rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-16 h-16 rounded-2xl bg-ox-navy flex items-center justify-center shrink-0 group-hover:bg-ox-red transition-colors">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display font-bold text-xl text-ox-navy mb-2">
                        {app.title}
                      </h3>
                      <p className="text-ox-gray-600 leading-relaxed mb-4">
                        {app.description}
                      </p>
                      <ul className="space-y-2">
                        {app.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-center gap-2 text-sm text-ox-gray-600"
                          >
                            <span className="w-1.5 h-1.5 bg-ox-red rounded-full shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/products" className="btn-primary">
              Find the Right Pump
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
