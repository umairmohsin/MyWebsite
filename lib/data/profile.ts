export const profile = {
  name: "Muhammad Umair Mohsin",
  shortName: "Umair Mohsin",
  initials: "UM",
  role: "Management Consultant · AI & Data",
  location: "Riyadh, Saudi Arabia",
  email: "umairmairu2001@gmail.com",
  phone: "+966 536 277 088",
  links: {
    github: "https://github.com/umairmohsin",
    linkedin: "https://www.linkedin.com/in/muhammad-umair-mohsin/",
    huggingface: "https://huggingface.co/Mairu10",
    medium: "https://medium.com/@umairmairu2001",
    resume: "/Muhammad_Umair_CV.pdf",
  },
  headline:
    "Building AI-driven systems and intelligent analytics for financial services and government in the GCC.",
  subheadline:
    "Management consultant with 3+ years across risk & regulation, capital optimisation, and data analytics — pairing structured advisory with hands-on AI engineering.",
  about: {
    primary:
      "I'm a management consultant working at the intersection of regulation, data, and applied AI. At Protiviti I advise financial services clients on GenAI use cases , capital optimisation, risk frameworks and operational transformation; before that I worked on data engagements with government executives on the Hajj 1446 programme and healthcare Programs.",
    secondary:
      "On the technical side I build retrieval-augmented systems, multi-agent applications, and Streamlit prototypes some of them shipped on Hugging Face. I'm a Computer Science graduate from LUMS, currently focused on bringing agentic AI into enterprise workflows where it produces measurable results, not demos.",
    pillars: [
      {
        title: "Strategic advisory",
        body: "Capital optimisation, risk appetite, regulatory reporting, operational roadmaps. Frameworks that close cleanly with audit and the regulator.",
      },
      {
        title: "Data & analytics",
        body: "Power BI dashboards, KPI design, governance models. Built for enterprise scale — millions of records, real stakeholders, real decisions.",
      },
      {
        title: "Applied AI engineering",
        body: "RAG systems, multi-agent architectures, LLM applications, prompt design. Production patterns over prototypes.",
      },
    ],
  },
  stats: [
    { value: "3+", label: "Years consulting" },
    { value: "2M+", label: "Records analysed" },
    { value: "60bps", label: "Capital efficiency lift" },
    { value: "9", label: "AI prototypes shipped" },
  ],
} as const;
