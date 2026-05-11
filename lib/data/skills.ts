export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Consulting & Advisory",
    description:
      "Where strategy meets the regulator. Frameworks that close cleanly with audit and the business.",
    items: [
      "Stakeholder Management",
      "Client Engagement",
      "Structured Problem Solving",
      "Process Improvement",
      "Digital Transformation",
      "Operational Roadmaps",
    ],
  },
  {
    title: "Risk & Regulation",
    description:
      "Capital, risk appetite, regulatory reporting — for financial services in the GCC.",
    items: [
      "Basel III",
      "SAMA Framework",
      "Capital Optimisation",
      "Risk Appetite (RAS)",
      "Regulatory Reporting",
      "Compliance",
    ],
  },
  {
    title: "Data & Analytics",
    description:
      "Designing dashboards and governance models for enterprise scale.",
    items: [
      "Power BI",
      "SQL",
      "Excel (advanced)",
      "KPI Design",
      "Data Governance",
      "Snowflake",
    ],
  },
  {
    title: "AI & Generative Systems",
    description:
      "Applied AI engineering — RAG, agents, and LLM applications.",
    items: [
      "RAG Systems",
      "Multi-Agent Architectures",
      "Prompt Engineering",
      "Vector Databases",
      "Claude Code",
      "OpenAI / Gemini APIs",
      "LangChain",
    ],
  },
 
  {
    title: "Communication",
    description:
      "Translating between executives, regulators, and technical teams.",
    items: [
      "Executive Briefings",
      "PowerPoint Storytelling",
      "Workshop Facilitation",
      "Technical Writing",
    ],
  },
];
