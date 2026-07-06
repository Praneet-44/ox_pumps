"use client";

import { motion } from "framer-motion";
import { Award, ShieldCheck, Cog, FlaskConical, Headphones } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { whyChooseUs } from "@/data/applications";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  award: Award,
  "shield-check": ShieldCheck,
  cog: Cog,
  flask: FlaskConical,
  headphones: Headphones,
};

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-ox-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Why Choose OX Pumps"
          highlight="OX Pumps"
          subtitle="Decades of manufacturing excellence delivering pumps you can trust"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon] || Award;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 text-center group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-ox-navy/5 flex items-center justify-center group-hover:bg-ox-red/10 transition-colors">
                  <Icon className="w-8 h-8 text-ox-red" />
                </div>
                <h3 className="font-display font-bold text-lg text-ox-navy mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-ox-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
