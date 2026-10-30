"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import DeveloperTerminal from "@/components/developer-terminal";
import { Sparkles, Terminal, Activity } from "lucide-react";

export default function LaptopReveal() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // 3D rotation transforms as you scroll
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 0.8], [55, 12, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 0.8], [0.85, 0.98, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8], [0.4, 1, 1]);
  const translateZ = useTransform(scrollYProgress, [0, 0.5, 0.8], [-100, 20, 0]);

  return (
    <div
      ref={containerRef}
      className="relative w-full py-16 sm:py-24 flex flex-col items-center justify-center overflow-visible"
    >
      {/* 3D Stage Ambient Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-primary/20 via-indigo-500/20 to-cyan-500/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Header Tag above Laptop */}
      <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill border border-border/80 dark:border-white/10 text-xs font-mono text-primary mb-8 shadow-sm">
        <Terminal className="w-3.5 h-3.5 text-primary" />
        <span>INTERACTIVE_WORKSTATION_3D</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
      </div>

      {/* 3D Preserved Perspective Container */}
      <div className="w-full max-w-5xl px-4 sm:px-6 perspective-1500">
        <motion.div
          style={{
            rotateX,
            scale,
            opacity,
            z: translateZ,
            transformStyle: "preserve-3d",
          }}
          className="relative w-full rounded-3xl p-3 sm:p-5 bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-950 dark:from-zinc-800 dark:via-zinc-900 dark:to-black shadow-[0_25px_70px_rgba(0,0,0,0.6)] border border-white/20"
        >
          {/* Laptop Screen Top Bezel with Camera */}
          <div className="flex items-center justify-between pb-2 px-3 border-b border-white/5 text-[10px] font-mono text-muted-foreground/70">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
              <span className="ml-2 hidden sm:inline text-zinc-400">ArdaOS v2.4 (Pro Display XDR 120Hz)</span>
            </div>
            {/* Camera Lens */}
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-950 border border-zinc-700 flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-cyan-400/80 animate-pulse" />
            </div>
            <div className="flex items-center gap-1.5 text-zinc-400">
              <Activity className="w-3 h-3 text-emerald-400" />
              <span>ONLINE</span>
            </div>
          </div>

          {/* Screen Content Window */}
          <div className="relative rounded-2xl overflow-hidden mt-2 bg-zinc-950 border border-white/10 shadow-inner">
            <DeveloperTerminal />
          </div>

          {/* Laptop Base / Trackpad Hinge Illusion */}
          <div className="relative mt-3 pt-3 flex flex-col items-center">
            {/* Notch Opening Indent */}
            <div className="w-24 h-1.5 rounded-full bg-zinc-600/60 dark:bg-zinc-700/60 mb-2 shadow-inner" />
            {/* Glossy Trackpad Outline */}
            <div className="w-44 h-12 rounded-xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
