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

  /** Rail proof points: each one is checkable on the page it links to. */
  proof: [
    {
      lead: "1st of 20 teams",
      detail: "Claude × Tavily Build Day",
      href: "#tidewatch",
    },
    {
      lead: "Shipped a production web platform",
      detail: "UniConnect, as lead dev intern",
      href: "#exp-uniconnect",
    },
    {
      lead: "Taught 200+ students",
      detail: "Claude Code & web dev, Podium",
      href: "#exp-podium-education",
    },
  ],
  // Set these to enable the Résumé / Email buttons in the hero.
  email: "gmatt.devs@gmail.com" as string | null,
  resumeUrl:
    "https://drive.google.com/file/d/1Y8rICcPtRaokYofOnY3oh7Q42HmhhXg-/view?usp=sharing" as
      | string
      | null,

  github: "https://www.github.com/gmatt20/",
  linkedin: "https://www.linkedin.com/in/mattg2765/",
} as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
] as const;
