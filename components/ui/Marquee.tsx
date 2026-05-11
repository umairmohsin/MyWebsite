import { cn } from "@/lib/utils";

const items = [
  "Strategy",
  "Basel III",
  "SAMA",
  "RAG Systems",
  "Power BI",
  "Multi-Agent AI",
  "SQL",
  "Risk Appetite",
  "Python",
  "Streamlit",
  "Vector Databases",
  "Capital Optimisation",
  "Prompt Engineering",
  "Data Governance",
  "Next.js",
  "LLMs",
  "FastAPI",
  "Snowflake",
];

export function Marquee({ className }: { className?: string }) {
  const loop = [...items, ...items];
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        "[mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]",
        className,
      )}
    >
      <div className="flex w-max gap-3 animate-marquee">
        {loop.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center rounded-full border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.01] px-4 py-1.5 text-xs text-foreground/80 backdrop-blur"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
