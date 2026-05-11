"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/lib/data/profile";
import { LinkButton } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { Aurora } from "@/components/ui/Aurora";
import { Spotlight } from "@/components/ui/Spotlight";
import { WordmarkStrip } from "@/components/ui/WordmarkStrip";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-40 lg:pb-32 lg:pt-48"
    >
      <Aurora />
      <Spotlight />
      <div aria-hidden className="absolute inset-0 -z-10 grid-bg mask-radial opacity-[0.35]" />
      <div aria-hidden className="noise-overlay -z-10" />

      <div className="container-tight">
        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.04] px-3.5 py-1.5 text-xs text-emerald-200/90 backdrop-blur"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span>Available for Consulting & AI engagements</span>
          <span className="text-emerald-300/40">·</span>
          <span className="inline-flex items-center gap-1 text-emerald-100/80">
            <MapPin className="h-3 w-3" /> {profile.location}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance text-[40px] font-semibold leading-[1.04] tracking-tight sm:text-6xl md:text-[76px] md:leading-[1.01]"
        >
          <span className="block text-white">Building</span>
          <span className="block text-gradient-vivid">
            AI-driven systems
          </span>
          <span className="block text-white">
            for modern enterprises<span className="text-violet-400">.</span>
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {profile.subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <LinkButton
              href="#work"
              size="lg"
              variant="primary"
              className="shadow-[0_8px_30px_rgba(139,92,246,0.25)]"
            >
              View selected work
              <ArrowUpRight className="h-4 w-4" />
            </LinkButton>
          </Magnetic>
          <Magnetic>
            <LinkButton
              href={profile.links.resume}
              size="lg"
              variant="outline"
              download
            >
              <Download className="h-4 w-4" /> Download resume
            </LinkButton>
          </Magnetic>
          <LinkButton href="#contact" size="lg" variant="ghost">
            Get in touch <ArrowUpRight className="h-4 w-4" />
          </LinkButton>
        </motion.div>

        {/* Now-card: richer than the previous chip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-14 inline-flex max-w-xl items-center gap-4 rounded-2xl border border-white/[0.08] bg-gradient-to-r from-violet-500/[0.06] via-white/[0.02] to-cyan-500/[0.05] p-4 backdrop-blur"
        >
          <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/30 to-cyan-400/20 ring-1 ring-white/15">
            <Sparkles className="h-4 w-4 text-violet-200" />
          </div>
          <div className="text-sm">
            <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Now
            </div>
            <div className="mt-0.5 text-foreground/90">
              At <span className="text-white">Protiviti</span> — advising on
              capital optimisation, RAS, and operational transformation.
            </div>
          </div>
        </motion.div>

        {/* Wordmark strip — replaces the stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 border-t border-white/[0.06] pt-10"
        >
          <WordmarkStrip />
        </motion.div>
      </div>
    </section>
  );
}
