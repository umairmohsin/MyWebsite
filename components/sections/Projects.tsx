"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink, Lock } from "lucide-react";
import { projects, type Project } from "@/lib/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "AI Engineering", label: "AI Engineering" },
  { id: "Consulting", label: "Consulting" },
  { id: "Data & Analytics", label: "Data & Analytics" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

const categoryStyles: Record<
  Project["category"],
  { stripe: string; glow: string; chipBg: string; chipBorder: string; chipText: string }
> = {
  "AI Engineering": {
    stripe: "from-violet-500 via-fuchsia-500 to-pink-500",
    glow: "from-violet-500/15 to-pink-500/10",
    chipBg: "bg-violet-500/10",
    chipBorder: "border-violet-400/30",
    chipText: "text-violet-200",
  },
  Consulting: {
    stripe: "from-amber-400 via-orange-500 to-rose-500",
    glow: "from-amber-500/12 to-orange-500/8",
    chipBg: "bg-amber-500/10",
    chipBorder: "border-amber-400/30",
    chipText: "text-amber-200",
  },
  "Data & Analytics": {
    stripe: "from-cyan-400 via-sky-500 to-blue-500",
    glow: "from-cyan-500/12 to-blue-500/8",
    chipBg: "bg-cyan-500/10",
    chipBorder: "border-cyan-400/30",
    chipText: "text-cyan-200",
  },
};

export function Projects() {
  const [filter, setFilter] = useState<FilterId>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section id="work" className="relative py-28 lg:py-36">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-32 -z-10 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/[0.05] blur-[120px]"
      />

      <div className="container-tight">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            accent="cyan"
            title="Case studies, prototypes, and shipped systems."
            description="A blend of consulting engagements (anonymised where required), AI engineering projects on GitHub & Hugging Face, and applied data work."
            className="lg:max-w-2xl"
          />

          {/* Filter chips */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "relative rounded-full border px-4 py-1.5 text-xs transition-all",
                  filter === f.id
                    ? "border-cyan-400/40 bg-cyan-400/10 text-white"
                    : "border-white/10 bg-white/[0.02] text-muted-foreground hover:border-white/20 hover:text-foreground",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Footer note */}
        <div className="mt-12 rounded-2xl border border-white/5 bg-white/[0.015] p-5 text-sm text-muted-foreground sm:p-6">
          <span className="text-foreground">A note on confidentiality.</span>{" "}
          Some of the most interesting work — including additional engagements
          for financial services and government clients — sits under NDA and is
          not shown publicly. Happy to discuss in detail under appropriate
          arrangements.
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const c = categoryStyles[project.category];
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.03] to-transparent p-6 transition-all duration-300 hover:border-white/15 sm:p-7"
    >
      {/* Category top stripe */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r opacity-70 transition-opacity duration-300 group-hover:opacity-100",
          c.stripe,
        )}
      />

      {/* Hover glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      >
        <div
          className={cn(
            "absolute -left-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br blur-3xl",
            c.glow,
          )}
        />
        <div
          className={cn(
            "absolute -bottom-24 -right-16 h-48 w-48 rounded-full bg-gradient-to-tr blur-3xl",
            c.glow,
          )}
        />
      </div>

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs tracking-tight",
                c.chipBg,
                c.chipBorder,
                c.chipText,
              )}
            >
              {project.category}
            </span>
            <span className="text-xs text-muted-foreground">{project.year}</span>
            {project.confidential && (
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Lock className="h-3 w-3" /> Confidential
              </span>
            )}
          </div>
        </div>

        <h3 className="mt-5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
          {project.title}
        </h3>
        <p className={cn("mt-2 text-sm", c.chipText, "opacity-90")}>
          {project.tagline}
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Block label="Problem" body={project.problem} />
          <Block label="Approach" body={project.solution} />
          <Block label="Impact" body={project.impact} />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Badge key={s}>{s}</Badge>
          ))}
        </div>

        {(project.links?.github || project.links?.demo) && (
          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/5 pt-5">
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-white"
              >
                <Github className="h-3.5 w-3.5" /> Source
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            )}
            {project.links?.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Live demo
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

function Block({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-foreground/85">
        {body}
      </p>
    </div>
  );
}
