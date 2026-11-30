export interface Recognition {
  award: string;
  event: string;
  project: string;
  summary: string;
  href: string;
}

/** Awards stay, the rushed projects behind them don't. */
export const recognition: Recognition[] = [
  {
    award: "Best Hack for Climate Action",
    event: "SF Hacks 2026",
    project: "EcoMind",
    summary:
      "A Chrome and VS Code extension pair that audits LLM usage in real time and puts a number on the energy, water, and CO₂ behind each query.",
    href: "https://www.eco-mind.tech/",
  },
  {
    award: "Best Use of Vultr",
    event: "SB Hacks 2026",
    project: "GradeMeIn",
    summary:
      "An anti-AI-plagiarism LMS with a voice agent that interviews students about their submission to verify authorship. Built in 24 hours.",
    href: "https://devpost.com/software/grademein/",
  },
];
