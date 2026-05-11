export type Project = {
  slug: string;
  title: string;
  category: "AI Engineering" | "Consulting" | "Data & Analytics";
  tagline: string;
  problem: string;
  solution: string;
  impact: string;
  stack: string[];
  links?: { github?: string; demo?: string; medium?: string };
  year: string;
  featured?: boolean;
  confidential?: boolean;
};

export const projects: Project[] = [
  {
    slug: "rag-pdf-assistant",
    title: "RAG PDF Assistant",
    category: "AI Engineering",
    tagline: "Production-pattern retrieval-augmented Q&A over PDF documents.",
    problem:
      "Knowledge workers waste hours searching long PDFs for specific clauses, definitions, or numbers — and copy-pasting into LLM chats leaks context across conversations.",
    solution:
      "Streamlit application that ingests PDFs, chunks and embeds them into a vector store, and answers user questions with cited passages. Designed as a teaching reference for production RAG patterns: chunking strategy, retrieval, prompt construction, response grounding.",
    impact:
      "Used as an internal pattern for evaluating RAG approaches before applying them to enterprise document workflows.",
    stack: ["Python", "Streamlit", "LangChain", "FAISS", "OpenAI"],
    links: {
      github: "https://github.com/umairmohsin/RAG_PDF",
      demo: "https://huggingface.co/spaces/Mairu10/RAG_PDF",
    },
    year: "2024",
    featured: true,
  },
  {
    slug: "multi-agent-research",
    title: "Multi-Agent Research System",
    category: "AI Engineering",
    tagline: "Coordinated agents that turn raw HackerNews stories into structured research briefs.",
    problem:
      "Skimming HackerNews surfaces interesting stories but leaves you with a stack of tabs and no synthesis. Single-LLM summaries miss perspective; agents do better when they specialise.",
    solution:
      "A multi-agent pipeline built on GPT-4o where specialised agents handle discovery, summarisation, contextualisation, and report assembly — orchestrated to produce a structured research brief from a topic prompt.",
    impact:
      "Validates the multi-agent pattern for enterprise research workflows where one model isn't enough — and where structured handoffs matter.",
    stack: ["Python", "OpenAI GPT-4o", "Multi-Agent", "Streamlit"],
    links: {
      demo: "https://huggingface.co/spaces/Mairu10/Multi-Agent-openAI",
    },
    year: "2024",
    featured: true,
  },
  {
    slug: "pdf-assistant-agent",
    title: "PDF Assistant Agent",
    category: "AI Engineering",
    tagline: "Agentic system that reasons over PDFs with tool use and memory.",
    problem:
      "Plain RAG breaks when questions need multi-step reasoning — comparing sections, computing across tables, citing across pages.",
    solution:
      "Agent loop with tool-augmented retrieval: the model decides when to retrieve, when to compute, and when to answer. Maintains short-term reasoning state across turns.",
    impact:
      "Demonstrates the leap from retrieval to agentic reasoning for document-heavy enterprise tasks.",
    stack: ["Python", "Agents", "Vector DB", "LLM Tooling"],
    links: { github: "https://github.com/umairmohsin/PDF_Assistant_Agent" },
    year: "2024",
    featured: true,
  },
  {
    slug: "hajj-1446-analytics",
    title: "Hajj 1446 — Operations Analytics",
    category: "Consulting",
    tagline: "Power BI command-centre for crowd flow and service operations across the Hajj.",
    problem:
      "The Hajj programme moves millions of pilgrims through tightly choreographed services. Operational decisions need real-time visibility, but data was fragmented across systems and stakeholders.",
    solution:
      "Led discovery with government executives, analysed 2M+ records across operational sources, and delivered Power BI dashboards with KPI heat maps for real-time service monitoring — covering crowd flow, resource utilisation, and incident response.",
    impact:
      "Client reported a 20% improvement in logistics efficiency and a single source of truth for service operations across stakeholders.",
    stack: ["Power BI", "SQL", "Stakeholder Management", "KPI Design"],
    year: "2024",
    featured: true,
    confidential: true,
  },
  {
    slug: "capital-optimisation",
    title: "Capital Optimisation — Basel III / SAMA",
    category: "Consulting",
    tagline: "Gap analysis and strategic recommendations against Basel III and SAMA frameworks.",
    problem:
      "A financial services client needed to identify inefficiencies in capital allocation against Basel III and the SAMA regulatory framework — without disrupting business-as-usual.",
    solution:
      "Conducted structured gap analysis, mapped capital usage to risk-weighted exposure categories, and formulated strategic recommendations across treasury, credit, and operational risk lines.",
    impact:
      "Contributed to an estimated 60 bps improvement in capital allocation efficiency.",
    stack: ["Basel III", "SAMA", "Risk Analysis", "Strategy"],
    year: "2025",
    featured: true,
    confidential: true,
  },
  {
    slug: "ras-redesign",
    title: "Risk Appetite Statement Redesign",
    category: "Consulting",
    tagline: "Reworked a financial services client's RAS to close threshold gaps with the regulator.",
    problem:
      "The existing Risk Appetite Statement had limit thresholds that drifted from regulatory expectations and internal risk metrics — creating audit exposure.",
    solution:
      "Diagnosed threshold gaps across credit, market, liquidity, and operational risk lines, then rebuilt the statement so internal limits aligned with regulatory minima and the client's strategic posture.",
    impact:
      "Delivered a defensible RAS structure that holds under regulatory scrutiny while remaining operable for the business.",
    stack: ["Risk Frameworks", "Regulatory Analysis", "Governance"],
    year: "2025",
    confidential: true,
  },
  {
    slug: "ai-search-assistant",
    title: "Generative AI Search Assistant",
    category: "AI Engineering",
    tagline: "Conversational search interface that grounds answers in retrieved sources.",
    problem:
      "Traditional search returns ten links; users want one synthesised answer with traceable sources.",
    solution:
      "LLM-powered search interface that retrieves, synthesises, and cites — packaged as a Streamlit app for rapid evaluation against enterprise search tooling.",
    impact:
      "Reference implementation for evaluating GenAI search vs. classic IR in enterprise contexts.",
    stack: ["Python", "Streamlit", "LLMs", "Retrieval"],
    links: {
      github: "https://github.com/umairmohsin/AI_Search_Assistant",
      demo: "https://huggingface.co/spaces/Mairu10/AI_Search_Assitant",
    },
    year: "2024",
  },
  {
    slug: "multi-pdf-gemini",
    title: "Multi-PDF Chat (Gemini)",
    category: "AI Engineering",
    tagline: "Conversational interface across multiple PDFs simultaneously, powered by Google Gemini.",
    problem:
      "Comparing claims across multiple long documents is painful — and most chat-with-PDF tools handle one file at a time.",
    solution:
      "Multi-document RAG built on Google Gemini with a Streamlit front-end: ingest several PDFs, ask questions that span them, get grounded answers.",
    impact:
      "Validates the multi-document pattern for enterprise research and due-diligence workflows.",
    stack: ["Python", "Google Gemini", "Streamlit", "RAG"],
    links: { github: "https://github.com/umairmohsin/Multi_Chat_PDF_Gemini" },
    year: "2024",
  },
  {
    slug: "ats-resume",
    title: "ATS Resume Analyser",
    category: "AI Engineering",
    tagline: "LLM-powered resume scoring against Applicant Tracking System criteria.",
    problem:
      "Resumes silently fail ATS filters before a human ever reads them — and candidates have no insight into why.",
    solution:
      "Application that compares a resume against a target job description and produces structured feedback: keyword coverage, match score, gap analysis, suggested edits.",
    impact:
      "Tool used informally by peers preparing applications across the GCC market.",
    stack: ["Python", "LLMs", "Streamlit", "NLP"],
    links: {
      github: "https://github.com/umairmohsin/Resume-ATS_app",
      demo: "https://huggingface.co/spaces/Mairu10/ATS_RESUME",
    },
    year: "2024",
  },
  {
    slug: "ai-service-agency",
    title: "AI Service Agency",
    category: "AI Engineering",
    tagline: "Simulated AI services storefront for evaluating productisation patterns.",
    problem:
      "Most AI demos showcase a model — not how the model becomes a service that an enterprise can buy.",
    solution:
      "Streamlit app that wraps multiple AI capabilities behind a unified interface, exploring how to package, route, and price AI services.",
    impact:
      "Personal R&D into the productisation surface between model and customer.",
    stack: ["Python", "Streamlit", "LLMs"],
    links: { demo: "https://huggingface.co/spaces/Mairu10/AI-Service-Agency" },
    year: "2024",
  },
  {
    slug: "housing-data-modeling",
    title: "Housing Price Modeling",
    category: "Data & Analytics",
    tagline: "Predictive modelling of housing market trends using classical ML.",
    problem:
      "Housing markets exhibit non-trivial relationships between features (location, size, age, amenities) and price — requiring statistical rigour beyond eyeballing trends.",
    solution:
      "Built and compared regression models on housing data using Pandas, NumPy, Scikit-learn, and Seaborn — with feature engineering, cross-validation, and visual diagnostics.",
    impact:
      "Achieved 76% predictive accuracy; insights published on Medium.",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Seaborn"],
    year: "2023",
  },
];
