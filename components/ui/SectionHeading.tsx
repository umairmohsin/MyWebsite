import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

export type AccentTone =
  | "violet"
  | "indigo"
  | "cyan"
  | "amber"
  | "pink"
  | "emerald";

const tones: Record<
  AccentTone,
  { line: string; text: string; dot: string }
> = {
  violet: {
    line: "from-violet-400/70",
    text: "text-violet-300/90",
    dot: "bg-violet-400",
  },
  indigo: {
    line: "from-indigo-400/70",
    text: "text-indigo-300/90",
    dot: "bg-indigo-400",
  },
  cyan: {
    line: "from-cyan-400/70",
    text: "text-cyan-300/90",
    dot: "bg-cyan-400",
  },
  amber: {
    line: "from-amber-400/70",
    text: "text-amber-300/90",
    dot: "bg-amber-400",
  },
  pink: {
    line: "from-pink-400/70",
    text: "text-pink-300/90",
    dot: "bg-pink-400",
  },
  emerald: {
    line: "from-emerald-400/70",
    text: "text-emerald-300/90",
    dot: "bg-emerald-400",
  },
};

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
  accent?: AccentTone;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = "left",
  accent = "violet",
}: Props) {
  const t = tones[accent];
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <Reveal>
          <div
            className={cn(
              "mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em]",
              t.text,
            )}
          >
            <span
              className={cn(
                "h-px w-6 bg-gradient-to-r to-transparent",
                t.line,
              )}
            />
            <span className={cn("h-1 w-1 rounded-full", t.dot)} />
            {eyebrow}
          </div>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-[42px] md:leading-[1.05]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
