"use client";

import { motion } from "framer-motion";

const wordmarks = [
  { name: "Protiviti", note: "Management Consulting" },
  { name: "Ascend Solutions", note: "Data & Analytics Consultant" },
  { name: "Bridgelinx Technologies", note: "Software Engineering" },
  // { name: "LUMS", note: "BSc Computer Science" },
];

export function WordmarkStrip() {
  return (
    <div className="relative">
      <div className="mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        <span className="h-px w-8 bg-gradient-to-r from-violet-400/50 to-transparent" />
        Experience across
      </div>

      <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
        {wordmarks.map((w, i) => (
          <motion.div
            key={w.name}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + i * 0.08, duration: 0.5 }}
            className="group flex flex-col"
          >
            <span className="font-serif text-xl tracking-tight text-foreground/85 transition-colors duration-300 group-hover:text-white sm:text-[22px]">
              {w.name}
            </span>
            <span className="mt-1 text-[11px] uppercase tracking-[0.16em] text-muted-foreground/70">
              {w.note}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
