"use client";

import { motion } from "framer-motion";

interface PumpModel3DProps {
  type?: "monobloc" | "submersible" | "jet" | "centrifugal";
  color?: string;
  accentColor?: string;
  size?: "sm" | "md" | "lg" | "xl";
  rotating?: boolean;
  floating?: boolean;
}

export default function PumpModel3D({
  type = "monobloc",
  color = "#2563EB",
  accentColor = "#1D4ED8",
  size = "md",
  rotating = false,
  floating = true,
}: PumpModel3DProps) {
  const sizeClasses = {
    sm: "w-32 h-32",
    md: "w-48 h-48",
    lg: "w-64 h-64",
    xl: "w-80 h-80",
  };

  return (
    <div className={`relative ${sizeClasses[size]} mx-auto`}>
      <motion.div
        className="relative w-full h-full"
        animate={floating ? { y: [0, -10, 0] } : {}}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          className="relative w-full h-full preserve-3d"
          style={{ perspective: "1000px" }}
          animate={rotating ? { rotateY: 360 } : {}}
          transition={rotating ? { duration: 8, repeat: Infinity, ease: "linear" } : {}}
        >
          {/* Glow platform */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] h-[20%] glow-platform rounded-full" />

          {type === "monobloc" && <MonoblocPump color={color} accentColor={accentColor} />}
          {type === "centrifugal" && <CentrifugalPump color={color} accentColor={accentColor} />}
          {type === "submersible" && <SubmersiblePump color={color} accentColor={accentColor} />}
          {type === "jet" && <JetPump color={color} accentColor={accentColor} />}
        </motion.div>
      </motion.div>
    </div>
  );
}

function MonoblocPump({ color, accentColor }: { color: string; accentColor: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-[70%] h-[75%]">
        {/* Motor body */}
        <div
          className="absolute top-[5%] left-[15%] w-[70%] h-[45%] rounded-lg shadow-2xl"
          style={{
            background: `linear-gradient(145deg, ${color} 0%, ${accentColor} 50%, ${color} 100%)`,
            boxShadow: `0 20px 40px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.3)`,
          }}
        >
          <div className="absolute top-[15%] left-[10%] w-[80%] h-[20%] bg-black/20 rounded" />
          <div className="absolute top-[45%] left-[20%] w-[60%] h-[15%] bg-white/10 rounded" />
          {/* Cooling fins */}
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="absolute top-[65%] bg-black/10"
              style={{ left: `${15 + i * 12}%`, width: "8%", height: "25%" }}
            />
          ))}
        </div>
        {/* Pump volute */}
        <div
          className="absolute bottom-[5%] left-[25%] w-[50%] h-[35%] rounded-full shadow-xl"
          style={{
            background: `linear-gradient(145deg, ${accentColor} 0%, ${color} 100%)`,
            boxShadow: "0 15px 30px rgba(0,0,0,0.25)",
          }}
        />
        {/* Inlet/Outlet pipes */}
        <div
          className="absolute bottom-[25%] -left-[5%] w-[15%] h-[12%] rounded-full"
          style={{ background: `linear-gradient(90deg, #94a3b8, #64748b)` }}
        />
        <div
          className="absolute bottom-[25%] -right-[5%] w-[15%] h-[12%] rounded-full"
          style={{ background: `linear-gradient(90deg, #64748b, #94a3b8)` }}
        />
        {/* Base */}
        <div className="absolute bottom-0 left-[20%] w-[60%] h-[8%] bg-zinc-700 rounded-sm shadow-lg" />
      </div>
    </div>
  );
}

function CentrifugalPump({ color, accentColor }: { color: string; accentColor: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-[75%] h-[80%]">
        <div
          className="absolute top-0 left-[10%] w-[80%] h-[50%] rounded-xl shadow-2xl"
          style={{
            background: `linear-gradient(160deg, ${color}, ${accentColor})`,
            boxShadow: "0 25px 50px rgba(0,0,0,0.35)",
          }}
        >
          <div className="absolute top-[20%] left-[15%] w-[70%] h-[25%] bg-yellow-400/30 rounded-lg border border-yellow-500/50" />
        </div>
        <div
          className="absolute bottom-[10%] left-[20%] w-[60%] h-[30%] rounded-2xl"
          style={{ background: `linear-gradient(145deg, ${accentColor}, ${color})` }}
        />
        <div className="absolute bottom-[5%] left-[15%] w-[70%] h-[6%] bg-zinc-800 rounded" />
      </div>
    </div>
  );
}

function SubmersiblePump({ color, accentColor }: { color: string; accentColor: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-[40%] h-[85%]">
        {/* Cylindrical body */}
        <div
          className="absolute inset-x-0 top-[10%] h-[75%] rounded-full shadow-2xl"
          style={{
            background: `linear-gradient(90deg, ${accentColor} 0%, ${color} 30%, #e2e8f0 50%, ${color} 70%, ${accentColor} 100%)`,
            boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
          }}
        >
          {/* Segments */}
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="absolute inset-x-[5%] h-[2px] bg-zinc-400/50"
              style={{ top: `${20 + i * 15}%` }}
            />
          ))}
        </div>
        {/* Top cap */}
        <div
          className="absolute top-[5%] inset-x-[10%] h-[8%] rounded-t-full"
          style={{ background: accentColor }}
        />
        {/* Cable */}
        <div className="absolute -top-[5%] left-1/2 -translate-x-1/2 w-[3%] h-[15%] bg-zinc-800 rounded-full" />
        {/* Discharge */}
        <div className="absolute top-[30%] -right-[20%] w-[25%] h-[8%] bg-zinc-500 rounded-full" />
      </div>
    </div>
  );
}

function JetPump({ color, accentColor }: { color: string; accentColor: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-[70%] h-[75%]">
        <div
          className="absolute top-[10%] left-[20%] w-[60%] h-[40%] rounded-lg shadow-xl"
          style={{ background: `linear-gradient(145deg, ${color}, ${accentColor})` }}
        />
        <div
          className="absolute bottom-[15%] left-[30%] w-[40%] h-[30%] rounded-full"
          style={{ background: `linear-gradient(145deg, ${accentColor}, ${color})` }}
        />
        {/* Jet ejector */}
        <div className="absolute bottom-[5%] left-[35%] w-[30%] h-[15%] bg-red-600 rounded-b-lg shadow-lg" />
        <div className="absolute bottom-0 left-[25%] w-[50%] h-[5%] bg-zinc-700 rounded" />
      </div>
    </div>
  );
}
