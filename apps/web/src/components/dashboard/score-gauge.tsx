"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScoreGaugeProps {
  score: number;
  label: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function ScoreGauge({ score, label, size = 180, strokeWidth = 12, className }: ScoreGaugeProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className={cn("flex flex-col items-center justify-center relative bg-card/50 border rounded-3xl p-8 backdrop-blur-sm", className)}>
      <h3 className="absolute top-6 left-8 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{label}</h3>

      <div
        className="relative"
        style={{ width: size, height: size }}
      >
        {/* Shadow/Glow effect */}
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-[40px] opacity-20" />

        {/* Gauge Background */}
        <svg
          width={size}
          height={size}
          className="transform -rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-muted/30"
          />

          {/* Animated Gauge Handle/Fill */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.8)]"
            strokeLinecap="round"
          />
        </svg>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl font-black tracking-tighter"
          >
            {score}
          </motion.span>
        </div>
      </div>
    </div>
  );
}
