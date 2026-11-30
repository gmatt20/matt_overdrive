/**
 * Single source of truth for personal details and calls to action.
 * Fill in `email` and `resumeUrl` and the buttons appear automatically.
 */
export const site = {
  url: "https://www.mattships.com",
  name: "Matthew Garcia",
  role: "Software Engineer",
  location: "Anaheim, CA",
  availability: "Open to Summer 2027 SWE internships",
  availabilityDetail: "MSWE @ UC Irvine · Dec 2027",
  // Set these to enable the Résumé / Email buttons in the hero and contact section.
  email: null as string | null,
  resumeUrl: null as string | null,

  github: "https://www.github.com/gmatt20/",
  linkedin: "https://www.linkedin.com/in/mattg2765/",

  /** Shown in the experience section. Add the PR link once it exists. */
  openSource: {
    project: "OpenCode",
    summary:
      "Submitted a pull request to the open-source AI coding agent, working inside an unfamiliar TypeScript monorepo.",
    href: null as string | null,
  },
} as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Building", href: "#building" },
  { label: "Experience", href: "#experience" },
  { label: "Recognition", href: "#recognition" },
  { label: "Contact", href: "#contact" },
] as const;
