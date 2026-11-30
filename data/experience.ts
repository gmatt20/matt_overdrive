export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  award?: string;
  awardHref?: string;
  links?: { label: string; href: string }[];
}

/**
 * Reverse-chronological, like a résumé. The weakest role (teaching) is
 * deliberately trimmed to two bullets so it cannot dominate the section.
 */
export const experience: ExperienceEntry[] = [
  {
    role: "STEAM Instructor",
    company: "Dreams for Schools",
    period: "Aug 2026 – Present",
    location: "Santa Ana, CA",
    bullets: [
      "Teach Arduino programming, block-based coding, and computational thinking to classrooms of 20+ elementary students across Orange County.",
      "Adapt technical concepts into age-appropriate, project-based lessons for fast-paced classrooms.",
    ],
  },
  {
    role: "Lead Development Intern",
    company: "UniConnect",
    period: "Feb – May 2026",
    location: "Remote",
    bullets: [
      "Shipped a Next.js content platform used by 5+ admins and 9 vendors to manage app content independently, removing the need for Supabase access or developer help.",
      "Built an admin dashboard tracking 10+ product metrics — users, posts, retention, demographics — so the team could read product health at a glance.",
      "Enforced Supabase row-level security so each of 9 vendors can only read and write their own data.",
    ],
    links: [
      { label: "Live site", href: "https://uniconnect.social" },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/uniconnect-find-your-people/id6760719946",
      },
    ],
  },
  {
    role: "Team Lead",
    company: "Podium Education",
    period: "Aug 2025 – Apr 2026",
    location: "Remote",
    bullets: [
      "Taught agentic software development with Claude Code and Lovable to cohorts of 200+ students across U.S. universities.",
      "Mentored students in HTML, CSS, JavaScript, and Git/GitHub debugging, and reviewed their projects against course requirements.",
    ],
    award: "Breakout Star",
    awardHref:
      "https://www.linkedin.com/feed/update/urn:li:activity:7491924666975100928/",
  },
  {
    role: "Frontend Software Engineer",
    company: "ACM @ UCR",
    period: "Jan – Dec 2025",
    location: "Riverside, CA",
    bullets: [
      "Shipped 3 production Next.js sites used by 1,000+ students and faculty.",
      "Cut contentful paint across all three by auditing PageSpeed and converting image assets to WebP.",
      "Turned Figma designs into responsive, reusable components adopted by a team of 5+ engineers.",
    ],
    links: [{ label: "Live site", href: "https://acm.cs.ucr.edu/" }],
  },
];

export interface EducationEntry {
  school: string;
  degree: string;
  location: string;
  period: string;
}

export const education: EducationEntry[] = [
  {
    school: "UC Irvine",
    degree: "M.S. Software Engineering",
    location: "Irvine, CA",
    period: "Sep 2026 – Dec 2027",
  },
  {
    school: "UC Riverside",
    degree: "B.A. Psychology",
    location: "Riverside, CA",
    period: "Conferred Jun 2026",
  },
];
