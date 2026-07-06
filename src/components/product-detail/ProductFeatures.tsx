"use client";

import { motion } from "framer-motion";
import {
  Zap,
  CircleDot,
  Settings,
  Gauge,
  Leaf,
  Wrench,
} from "lucide-react";
import { productFeatures } from "@/data/products";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  copper: CircleDot,
  brass: CircleDot,
  bearings: Settings,
  power: Zap,
  maintenance: Wrench,
  efficiency: Gauge,
};

export default function ProductFeatures() {
  return (
    <section className="section-padding bg-ox-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display font-bold text-3xl text-ox-navy mb-8 text-center">
          Key Features
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {productFeatures.map((feature, i) => {
            const Icon = iconMap[feature.icon] || Leaf;
            return (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 flex items-start gap-4 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-ox-red/10 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-ox-red" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-ox-navy mb-1">
                    {feature.label}
                  </h3>
                  <p className="text-sm text-ox-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
