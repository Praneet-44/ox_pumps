"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  highlight?: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  title,
  highlight,
  subtitle,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  const parts = highlight ? title.split(highlight) : [title];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={centered ? "text-center mb-12" : "mb-12"}
    >
      <h2
        className={`font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight ${
          light ? "text-white" : "text-ox-navy"
        }`}
      >
        {highlight ? (
          <>
            {parts[0]}
            <span className="text-ox-red">{highlight}</span>
            {parts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg max-w-2xl ${centered ? "mx-auto" : ""} ${
            light ? "text-white/70" : "text-ox-gray-600"
          }`}
        >
          {subtitle}
        </p>
      )}
      <div className={`flex items-center gap-3 mt-6 ${centered ? "justify-center" : ""}`}>
        <div className="h-px w-12 bg-ox-red" />
        <div className="w-3 h-3 bg-ox-red rounded-full" />
        <div className="h-px w-12 bg-ox-red" />
      </div>
    </motion.div>
  );
}
