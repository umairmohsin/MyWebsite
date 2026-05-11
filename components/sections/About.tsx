import { profile } from "@/lib/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { LineChart, Database, Brain } from "lucide-react";

const pillarStyles = [
  {
    Icon: LineChart,
    iconWrap: "bg-gradient-to-br from-amber-500/25 to-orange-500/10 text-amber-200 ring-amber-400/20",
    glow: "from-amber-500/20",
  },
  {
    Icon: Database,
    iconWrap: "bg-gradient-to-br from-cyan-500/25 to-sky-500/10 text-cyan-200 ring-cyan-400/20",
    glow: "from-cyan-500/20",
  },
  {
    Icon: Brain,
    iconWrap: "bg-gradient-to-br from-violet-500/25 to-pink-500/10 text-violet-200 ring-violet-400/20",
    glow: "from-violet-500/20",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-28 lg:py-36">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container-tight">
        <SectionHeading
          eyebrow="About"
          accent="violet"
          title="Consulting that closes with the regulator. Engineering that ships."
          description="A management consultant by day, AI engineer by side-project. I work where structured advisory meets applied AI and where one without the other isn't enough."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3 space-y-6">
            <Reveal>
              <p className="text-lg leading-relaxed text-foreground/90">
                {profile.about.primary}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-base leading-relaxed text-muted-foreground">
                {profile.about.secondary}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:col-span-2">
            <div className="card-surface relative overflow-hidden p-6">
              <div
                aria-hidden
                className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-violet-500/15 blur-3xl"
              />
              <div className="relative">
                <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Currently
                </div>
                <div className="mt-3 font-serif text-2xl text-white">
                  Management Consultant
                </div>
                <div className="text-sm text-muted-foreground">
                  Protiviti · Riyadh
                </div>
                <div className="my-5 h-px bg-white/5" />
                <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Focus
                </div>
                <ul className="mt-3 space-y-2 text-sm text-foreground/85">
                  <li>· Capital optimisation (Basel III / SAMA)</li>
                  <li>· Risk Appetite Statement design</li>
                  <li>· Operational transformation</li>
                  <li>· Applied AI in enterprise workflows</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Pillars */}
        <Stagger className="mt-20 grid gap-5 md:grid-cols-3">
          {profile.about.pillars.map((p, i) => {
            const { Icon, iconWrap, glow } = pillarStyles[i] ?? pillarStyles[0];
            return (
              <StaggerItem key={p.title}>
                <div className="gradient-border group relative h-full overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1">
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${glow} to-transparent opacity-50 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                  />
                  <div className={`relative flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${iconWrap}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="relative mt-5 text-base font-semibold text-white">
                    {p.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
