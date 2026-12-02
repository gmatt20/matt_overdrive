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
      "A full-stack energy-optimization suite (Chrome extension, VS Code extension, and dashboard) that audits LLM usage in real time — quantifying the energy, water, and CO₂ cost of AI queries. Built with a team of three in a single hackathon weekend.",
    href: "https://www.eco-mind.tech/",
  },
  {
    award: "Best Use of Vultr",
    event: "SB Hacks 2026",
    project: "GradeMeIn",
    summary:
      "We built an anti-AI plagiarism detection tool in 24 hours. I engineered the frontend-to-backend infrastructure and utilized Vultr cloud instances.",
    href: "https://devpost.com/software/grademein/",
  },
];
