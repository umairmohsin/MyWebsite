import { experiences, education, certifications } from "@/lib/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { GraduationCap, Award } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="relative py-28 lg:py-36">
      <div className="container-tight">
        <SectionHeading
          eyebrow="Experience"
          accent="indigo"
          title="A track record across consulting, analytics, and engineering."
          description="Three years of structured advisory and data work for financial services and government clients in the GCC — backed by a computer science foundation."
        />

        <div className="relative mt-20">
          {/* Vertical line */}
          <div
            aria-hidden
            className="absolute left-3 top-2 hidden h-full w-px bg-gradient-to-b from-indigo-500/50 via-violet-500/20 to-transparent sm:left-5 md:block"
          />

          <ol className="space-y-12">
            {experiences.map((exp, i) => (
              <Reveal as="li" key={exp.company + i} delay={i * 0.05}>
                <div className="relative grid gap-6 md:grid-cols-[180px_1fr] md:gap-10">
                  {/* Year marker */}
                  <div className="md:pl-12">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden
                        className="hidden md:absolute md:left-[14px] md:top-2 md:flex md:h-3.5 md:w-3.5 md:items-center md:justify-center md:rounded-full md:bg-background md:ring-2 md:ring-indigo-400/60"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-indigo-300" />
                      </span>
                      <div className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                        {exp.period}
                      </div>
                    </div>
                  </div>

                  {/* Card */}
                  <div className="card-surface group relative p-6 transition-all duration-300 hover:border-white/15 hover:bg-white/[0.02] sm:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-white sm:text-xl">
                          {exp.role}
                        </h3>
                        <div className="mt-0.5 text-sm text-indigo-300/90">
                          {exp.company}
                          {exp.location && (
                            <span className="text-muted-foreground">
                              {" · "}
                              {exp.location}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {exp.summary}
                    </p>

                    <ul className="mt-5 space-y-3">
                      {exp.highlights.map((h, idx) => (
                        <li
                          key={idx}
                          className="flex gap-3 text-sm leading-relaxed text-foreground/85"
                        >
                          <span
                            aria-hidden
                            className="mt-2 h-1 w-1 flex-none rounded-full bg-violet-400/70"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.stack.map((s) => (
                        <Badge key={s}>{s}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Education + Certifications */}
        <div className="mt-20 grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="card-surface p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-400/10 text-violet-200 ring-1 ring-violet-400/20">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Education
                </div>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">
                {education.school}
              </h3>
              <div className="mt-1 text-sm text-indigo-300/90">
                {education.degree}{" "}
                <span className="text-muted-foreground">
                  · {education.period}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {education.detail}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="card-surface p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-200 ring-1 ring-cyan-400/20">
                  <Award className="h-4 w-4" />
                </div>
                <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Certifications
                </div>
              </div>
              <ul className="mt-5 space-y-3">
                {certifications.map((c) => (
                  <li
                    key={c}
                    className="flex items-center gap-3 text-sm text-foreground/90"
                  >
                    <span
                      aria-hidden
                      className="h-1 w-1 rounded-full bg-cyan-300/70"
                    />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
