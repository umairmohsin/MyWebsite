"use client";

import { motion, useReducedMotion } from "framer-motion";

export function Aurora() {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[120px]" />
        <div className="absolute right-0 top-20 h-[360px] w-[360px] rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-pink-500/15 blur-[120px]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        className="absolute left-[8%] top-[-8%] h-[520px] w-[520px] rounded-full bg-violet-600/30 blur-[120px]"
        animate={{
          x: [0, 60, -30, 0],
          y: [0, 40, 20, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-6%] top-[10%] h-[420px] w-[420px] rounded-full bg-cyan-500/25 blur-[120px]"
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 30, -20, 0],
          scale: [1, 1.08, 0.97, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-[35%] top-[55%] h-[360px] w-[360px] rounded-full bg-pink-500/18 blur-[120px]"
        animate={{
          x: [0, 40, -40, 0],
          y: [0, -30, 30, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[20%] top-[40%] h-[300px] w-[300px] rounded-full bg-amber-400/15 blur-[110px]"
        animate={{
          x: [0, -30, 30, 0],
          y: [0, 50, -10, 0],
          scale: [1, 1.06, 0.94, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
