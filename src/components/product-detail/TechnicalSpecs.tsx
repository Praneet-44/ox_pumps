"use client";

import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import {
  Gauge,
  RotateCw,
  ArrowUpFromLine,
  Droplets,
  Circle,
  ArrowDownToLine,
} from "lucide-react";

interface TechnicalSpecsProps {
  product: Product;
}

const specIcons = [
  { key: "motorCapacity", label: "Motor Capacity", icon: Gauge },
  { key: "speed", label: "Speed", icon: RotateCw },
  { key: "headRange", label: "Head Range", icon: ArrowUpFromLine },
  { key: "discharge", label: "Discharge", icon: Droplets },
  { key: "pipeSize", label: "Pipe Size", icon: Circle },
  { key: "suctionLift", label: "Suction Lift", icon: ArrowDownToLine },
] as const;

export default function TechnicalSpecs({ product }: TechnicalSpecsProps) {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display font-bold text-3xl text-ox-navy mb-8 text-center">
          Technical Specifications
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specIcons.map((spec, i) => (
            <motion.div
              key={spec.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-ox-navy flex items-center justify-center">
                <spec.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-sm font-semibold text-ox-gray-600 uppercase tracking-wide mb-1">
                {spec.label}
              </h3>
              <p className="font-display font-bold text-xl text-ox-navy">
                {product.specs[spec.key]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
