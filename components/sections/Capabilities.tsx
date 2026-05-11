import { skillGroups } from "@/lib/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Marquee } from "@/components/ui/Marquee";

const accents = [
  "from-violet-500/15 to-fuchsia-500/5",
  "from-amber-500/15 to-orange-500/5",
  "from-cyan-500/15 to-sky-500/5",
  "from-pink-500/15 to-rose-500/5",
  "from-emerald-500/15 to-teal-500/5",
  "from-indigo-500/15 to-blue-500/5",
];

const ringAccents = [
  "ring-violet-400/15",
  "ring-amber-400/15",
  "ring-cyan-400/15",
  "ring-pink-400/15",
  "ring-emerald-400/15",
  "ring-indigo-400/15",
];

export function Capabilities() {
  return (
    <section id="capabilities" className="relative py-28 lg:py-36">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      <div
        aria-hidden
        className="absolute right-1/4 top-20 -z-10 h-[360px] w-[360px] rounded-full bg-amber-500/[0.05] blur-[120px]"
      />

      <div className="container-tight">
        <SectionHeading
          eyebrow="Capabilities"
          accent="amber"
          title="A working stack across strategy, data, and AI."
          description="Grouped by where the work happens — not as a long laundry list. Tools matter; what's done with them matters more."
        />

        <div className="mt-12">
          <Marquee />
        </div>

        <Stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <StaggerItem key={g.title}>
              <div
                className={`card-surface group relative h-full overflow-hidden p-6 ring-1 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 sm:p-7 ${ringAccents[i % ringAccents.length]}`}
              >
                <div
                  aria-hidden
                  className={`pointer-events-none absolute -top-16 right-0 h-40 w-40 rounded-full bg-gradient-to-br ${accents[i % accents.length]} opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                />
                <h3 className="relative text-base font-semibold text-white">
                  {g.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                  {g.description}
                </p>
                <div className="relative mt-5 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center rounded-md border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 text-xs text-foreground/85 transition-colors hover:border-white/20 hover:text-white"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
