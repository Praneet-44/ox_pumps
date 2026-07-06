"use client";

import { motion } from "framer-motion";
import { Trophy, ShieldCheck, Cog, Users, Headphones } from "lucide-react";

const features = [
  {
    icon: Trophy,
    title: "Quality Assurance",
    description: "World class quality assurance.",
  },
  {
    icon: ShieldCheck,
    title: "Wide Range of Products",
    description: "10+ categories of pumps for every need.",
  },
  {
    icon: Cog,
    title: "Advanced Technology",
    description: "Latest machinery & testing facilities.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Experienced & skilled professionals.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "Prompt support & service.",
  },
];

export default function FeaturesBar() {
  return (
    <section className="bg-ox-navy py-8 lg:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 lg:flex-col lg:text-center lg:gap-3"
            >
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 lg:mx-auto">
                <feature.icon className="w-6 h-6 text-ox-red" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white uppercase tracking-wide">
                  {feature.title}
                </h4>
                <p className="text-xs text-white/60 mt-0.5">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
