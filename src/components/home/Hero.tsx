"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap, Shield, Settings, Award } from "lucide-react";
import WaterSplash from "@/components/ui/WaterSplash";
import PumpModel3D from "@/components/products/PumpModel3D";

const features = [
  { icon: Zap, label: "Low Power Consumption" },
  { icon: Shield, label: "Durable & Reliable" },
  { icon: Settings, label: "Low Maintenance" },
  { icon: Award, label: "ISO 9001:2008 Certified" },
];

export default function Hero() {
  return (
    <section className="relative hero-gradient min-h-[90vh] flex items-center overflow-hidden">
      <WaterSplash intensity="heavy" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-sm sm:text-base font-semibold tracking-[0.2em] uppercase text-white/80 mb-4"
            >
              Powering <span className="text-ox-red">Every Drop</span> of Water
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl uppercase leading-tight text-white mb-6"
            >
              Reliable Pumps{" "}
              <span className="text-ox-red">For Every Need</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-white/70 max-w-lg mb-8 leading-relaxed"
            >
              Leading manufacturer of domestic, agricultural and industrial pumps.
              Trusted by thousands across India for quality, performance and reliability.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <Link href="/products" className="btn-primary">
                Explore Products
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {features.map((feature, i) => (
                <div
                  key={feature.label}
                  className="glass-card-dark rounded-xl p-3 text-center"
                >
                  <feature.icon className="w-5 h-5 text-ox-red mx-auto mb-2" />
                  <span className="text-[10px] sm:text-xs font-semibold text-white/90 uppercase leading-tight block">
                    {feature.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - 3D Pump */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative">
              <PumpModel3D
                type="monobloc"
                color="#2563EB"
                accentColor="#1D4ED8"
                size="xl"
                floating
              />

              {/* ISO Badge */}
              <motion.div
                initial={{ opacity: 0, rotate: -10 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute top-0 right-0 glass-card-dark rounded-full w-24 h-24 flex flex-col items-center justify-center text-center p-2"
              >
                <Award className="w-6 h-6 text-ox-red mb-1" />
                <span className="text-[8px] font-bold text-white leading-tight">
                  ISO 9001:2008 CERTIFIED
                </span>
              </motion.div>

              {/* Fix it badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="absolute bottom-20 -right-4 bg-ox-red text-white px-4 py-2 rounded-lg shadow-lg shadow-ox-red/30 font-display font-bold text-sm rotate-3"
              >
                FIX it FORGET it
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
