"use client";

import { motion } from "framer-motion";
import { Home, Wheat, Building2, Factory, Droplets } from "lucide-react";

interface ProductApplicationsProps {
  applications: string[];
}

const appIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Domestic: Home,
  Agriculture: Wheat,
  Commercial: Building2,
  Industrial: Factory,
  Irrigation: Droplets,
  Hotels: Building2,
  Hospitals: Building2,
  "Borewell Systems": Droplets,
};

export default function ProductApplications({ applications }: ProductApplicationsProps) {
  return (
    <section className="section-padding bg-ox-navy">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display font-bold text-3xl text-white mb-8 text-center">
          Applications
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {applications.map((app, i) => {
            const Icon = appIcons[app] || Droplets;
            return (
              <motion.div
                key={app}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card-dark rounded-2xl px-8 py-6 flex flex-col items-center gap-3 min-w-[140px]"
              >
                <Icon className="w-8 h-8 text-ox-red" />
                <span className="font-display font-bold text-white text-sm uppercase">
                  {app}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
