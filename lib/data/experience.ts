export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experiences: Experience[] = [
  {
    company: "Protiviti",
    role: "Management Consultant",
    period: "2025 — Present",
    location: "Riyadh, KSA",
    summary:
      "Advising financial services and government clients across risk, regulation, capital and operational transformation in the GCC.",
    highlights: [
      "Designed 6 operational transformation roadmaps for a financial services client automating manual workflows, lifting compliance auditability, and laying foundations for sustainable efficiency.",
      "Led a capital optimisation engagement against Basel III and SAMA frameworks, contributing to an estimated 60 bps improvement in capital allocation efficiency.",
      "Redesigned a client's Risk Appetite Statement (RAS) closing threshold gaps and aligning internal limits with regulatory requirements.",
      "Mapped and prioritised critical data elements across SAMA regulatory reports by risk relevance, streamlining reporting obligations.",
    ],
    stack: ["Basel III", "SAMA", "Risk Frameworks", "Excel", "PowerPoint", "PowerBI"],
  },
  {
    company: "Ascend Solutions",
    role: "Data & Analytics Consultant",
    period: "2024 — 2025",
    location: "Riyadh, KSA",
    summary:
      "Led data and analytics engagements for government and enterprise clients from stakeholder discovery to dashboards in production.",
    highlights: [
      "Engaged government executives to define business requirements for Hajj 1446, analysing 2M+ records to deliver Power BI dashboards that improved crowd flow management and resource planning.",
      "Designed a real-time KPI reporting dashboard with heat maps for Hajj service operations driving a client reported 20% improvement in logistics efficiency.",
      "Advised on data governance frameworks recommending role based access control structures that strengthened security and accountability.",
    ],
    stack: ["Power BI", "SQL", "Data Governance", "Stakeholder Management"],
  },
  {
    company: "Bridgelinx Technologies",
    role: "Software Developer",
    period: "2023 — 2024",
    location: "Lahore, Pakistan",
    summary:
      "Built data-driven product features at a fast moving logistics startup translating operational bottlenecks into shipped solutions.",
    highlights: [
      "Contributed to a measured 25% improvement in user efficiency by analysing operational bottlenecks and shipping targeted technical solutions.",
      "Partnered cross functionally to translate business requirements into data-driven product features in a fast paced environment.",
    ],
    stack: ["JavaScript", "Python", "SQL", "Product Engineering"],
  },
];

export const education = {
  school: "Lahore University of Management Sciences (LUMS)",
  degree: "Bachelor of Science in Computer Science",
  period: "2019 — 2023",
  detail:
    "Coursework: Artificial Intelligence, Data Science, Databases, Algorithms, Statistics, Business Management.",
};

export const certifications = [
  "Microsoft — Data Analysis",
  "Snowflake — Data Science",
  "Generative AI",
  "Microsoft Excel",
];
