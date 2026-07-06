"use client";

import { motion } from "framer-motion";

interface WaterSplashProps {
  className?: string;
  intensity?: "light" | "medium" | "heavy";
}

export default function WaterSplash({ className = "", intensity = "medium" }: WaterSplashProps) {
  const dropCount = intensity === "light" ? 6 : intensity === "medium" ? 10 : 14;

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <div className="water-splash-bg absolute inset-0" />

      {Array.from({ length: dropCount }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-blue-400/20"
          style={{
            width: 20 + (i % 5) * 15,
            height: 20 + (i % 5) * 15,
            left: `${(i * 17 + 5) % 90}%`,
            top: `${(i * 23 + 10) % 80}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, (i % 2 === 0 ? 10 : -10), 0],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3 + (i % 3),
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut",
          }}
        />
      ))}

      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full bg-blue-500/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={`ripple-${i}`}
          className="absolute bottom-[15%] left-1/2 -translate-x-1/2 rounded-full border border-blue-400/20"
          style={{ width: 100 + i * 80, height: 40 + i * 20 }}
          animate={{ scale: [1, 2.5], opacity: [0.4, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 1,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
