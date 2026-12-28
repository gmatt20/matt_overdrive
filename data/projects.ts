import acm from "@/public/acm.webp";
import aisc from "@/public/aisc.webp";
import tkd from "@/public/tkd.webp";
import beautifulsoup from "@/public/beautifulsoup.png";
import ecomind from "@/public/ecomind.jpg";
import glammie from "@/public/glammie.jpg";
import grademein from "@/public/grademein.jpg";
import cast from "@/public/cast.webp";
import khaos from "@/public/khaos.jpg";
import sophron from "@/public/sophron-2.png";
import tidewatch from "@/public/tidewatch.jpg";
import tonavo from "@/public/tonavo-2.png";
import uniconnect from "@/public/uniconnect.webp";

import {
  SiClaude,
  SiDeepgram,
  SiFlask,
  SiFastapi,
  SiElectron,
  SiOllama,
  SiFigma,
  SiGithubactions,
  SiGooglegemini,
  SiMongodb,
  SiNextdotjs,
  SiPypi,
  SiPytest,
  SiPython,
  SiSupabase,
  SiSwift,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
  SiVultr,
} from "react-icons/si";
import { Project } from "@/types/Project";

/**
 * Ordered as listed: featured, then client and community work,
 * then more projects. Every project has a case study at
 * content/projects/<slug>.mdx unless `caseStudy` is false.
 */
export const projects: Project[] = [
  {
    slug: "tidewatch",
    year: 2026,
    title: "TideWatch",
    group: "featured",
    summary:
      "A 3D king-tide simulation that shows Newport Beach residents what the tides mean for their own street, with a sourced action plan. Built with Brandon Shin.",
    description:
      "My idea, as a weather nerd: an interactive 3D model of Newport Beach that shows residents what this month's king tides mean for their own street, built from USGS elevation data and NOAA tide predictions. A Claude + Tavily agent writes a sourced action plan with sandbag sites, closures, and deadlines. I built the Three.js frontend, connected it to the backend, and presented the demo.",
    role: "Product & Frontend Lead · Team of 2",
    period: "Dec 2026",
    status: "LIVE",
    award: {
      label: "1st Place, Orange County",
      event: "Claude Community × Tavily Build Day · 1st of 20 teams",
    },
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Three.js", icon: SiThreedotjs },
      { name: "Claude", icon: SiClaude },
      { name: "Tavily" },
      { name: "NOAA + USGS data" },
    ],
    image: tidewatch,
    href: "https://tidewatch-five.vercel.app",
    links: [{ label: "GitHub", href: "https://github.com/gmatt20/tidewatch" }],
  },
  {
    slug: "tonavo",
    year: 2026,
    title: "Tonavo",
    group: "featured",
    summary:
      "A voice-first calendar assistant for macOS, built solo: a native Swift app on a Claude agent server, with an eval harness that took its pass rate from 64.6% to 99%.",
    description:
      "A voice-first calendar assistant for macOS, built solo: a native Swift app on a FastAPI agent server, where a Claude tool-using loop edits Google Calendar through a validator with holds and undo. An eval harness took its pass rate from 64.6% to 99%.",
    role: "Solo Founder & Engineer",
    status: "IN DEV",
    stack: [
      { name: "Swift", icon: SiSwift },
      { name: "FastAPI", icon: SiFastapi },
      { name: "Claude", icon: SiClaude },
      { name: "Deepgram", icon: SiDeepgram },
      { name: "Google Calendar API" },
      { name: "Supabase", icon: SiSupabase },
    ],
    image: tonavo,
  },
  {
    slug: "sophron",
    year: 2026,
    title: "Sophron",
    group: "featured",
    summary:
      "A local-first desktop app for thinking out loud: it recalls your own notes and replies with a reflection and one Socratic question.",
    description:
      "A local-first desktop app for thinking out loud: on-device speech recognition, passage-level retrieval over your own Markdown notes, and a local model that replies with a reflection and one Socratic question. Started at a Y Combinator hackathon, then rebuilt solo.",
    role: "Intelligence layer, then solo rebuild",
    status: "IN DEV",
    stack: [
      { name: "Electron", icon: SiElectron },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Ollama", icon: SiOllama },
      { name: "Orama" },
      { name: "Qwen3-ASR" },
      { name: "Kokoro TTS" },
    ],
    image: sophron,
    links: [{ label: "GitHub", href: "https://github.com/gmatt20/sophron" }],
  },
  {
    slug: "ecomind",
    year: 2026,
    title: "EcoMind",
    group: "featured",
    summary:
      "A Chrome extension, VS Code extension, and dashboard that show the energy, water, and CO₂ cost of AI queries. Built with a team of 3.",
    description:
      "A full-stack energy-optimization suite (Chrome extension, VS Code extension, and dashboard) that audits LLM usage in real time, quantifying the energy, water, and CO₂ cost of AI queries. Took 3rd Overall and Best Hack for Climate Action at SF Hacks 2026.",
    role: "Team of 3",
    period: "SF Hacks 2026",
    award: {
      label: "3rd Overall · Best Hack for Climate Action",
      event: "SF Hacks 2026",
    },
    stack: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "Plasmo" },
      { name: "Gemini", icon: SiGooglegemini },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Actian VectorAI" },
    ],
    image: ecomind,
    links: [
      { label: "Demo video", href: "https://youtu.be/fmqZSVh-FCk" },
      {
        label: "GitHub",
        href: "https://github.com/AlfredSjoqvist/san-francisco-2026",
      },
      {
        label: "Shipyard",
        href: "https://shipyardhq.tech/projects/33f4d675-0b43-459f-af28-7df520823a9a",
      },
    ],
  },
  {
    slug: "uniconnect",
    year: 2026,
    title: "UniConnect",
    group: "client",
    summary:
      "The admin dashboard, vendor portal, and marketing site behind a live UCSB campus app.",
    description:
      "A two-sided platform for a live iOS campus-events app — an admin dashboard and a vendor portal (9 Santa Barbara businesses onboarded) on Supabase, plus the Next.js marketing site.",
    role: "Lead Development Intern",
    period: "Feb 2026 - May 2026",
    status: "LIVE",
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Supabase", icon: SiSupabase },
      { name: "Vercel", icon: SiVercel },
    ],
    image: uniconnect,
    href: "https://uniconnect.social",
  },
  {
    slug: "acm",
    year: 2025,
    title: "ACM @ UCR",
    group: "client",
    caseStudy: false,
    summary:
      "The official website for UCR's largest computer science club, built on a frontend team of 5+.",
    description:
      "Three deployed Next.js sites for UCR student organizations (ACM, the AI Student Collective, and Taekwondo) used by 1,000+ students and faculty. Built from Figma designs with a frontend team of 5+.",
    role: "Frontend Software Engineer",
    period: "Jan 2025 - Dec 2025",
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Figma", icon: SiFigma },
    ],
    image: acm,
    href: "https://acm.cs.ucr.edu/",
    links: [
      { label: "AISC", href: "https://aisc.ucrhighlanders.org/" },
      { label: "TKD", href: "https://tkd.ucrhighlanders.org/" },
    ],
  },
  {
    slug: "aisc",
    year: 2025,
    title: "AI Student Collective",
    group: "client",
    caseStudy: false,
    summary:
      "A central resource hub for AI students at UCR, built with the ACM frontend team.",
    description:
      "A central resource hub for AI students at UCR. Built with the ACM @ UCR frontend team.",
    role: "Frontend Software Engineer · ACM @ UCR",
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Figma", icon: SiFigma },
    ],
    image: aisc,
    href: "https://aisc.ucrhighlanders.org/",
  },
  {
    slug: "tkd",
    year: 2025,
    title: "Taekwondo @ UCR",
    group: "client",
    caseStudy: false,
    summary:
      "The official website for UCR's Taekwondo team, focused on fast load times and mobile responsiveness.",
    description:
      "The official website for UCR's Taekwondo team, focused on fast load times and mobile responsiveness.",
    role: "Frontend Software Engineer · ACM @ UCR",
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Figma", icon: SiFigma },
    ],
    image: tkd,
    href: "https://tkd.ucrhighlanders.org/",
  },
  {
    slug: "cast",
    year: 2026,
    title: "Cast",
    group: "more",
    summary:
      "An open-source CLI that turns any repo into a reusable project template, published to PyPI.",
    description:
      "An open-source CLI that turns any repo, local or on GitHub, into a reusable template. One command spins up a working codebase and wires in add-ons like Tailwind and linting, cutting my project setup from 30 minutes to 10 seconds. Published to PyPI with automated GitHub Actions releases and a pytest suite.",
    role: "Solo · Open source",
    status: "LIVE",
    stack: [
      { name: "Python", icon: SiPython },
      { name: "PyPI", icon: SiPypi },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "pytest", icon: SiPytest },
    ],
    image: cast,
    position: "center",
    links: [
      { label: "PyPI", href: "https://pypi.org/project/cast-by-matt/" },
      { label: "GitHub", href: "https://github.com/gmatt20/cast" },
    ],
  },
  {
    slug: "khaos",
    year: 2026,
    title: "Khaos",
    group: "more",
    summary:
      "An interactive DJ playground for anyone, demoed live to 100+ people at UC Irvine.",
    description:
      "An interactive DJ playground that makes music-making fun for anyone, regardless of musical experience. Built in 12 minutes with Claude and demoed live to 100+ people at UC Irvine, now open source.",
    role: "Solo · Open source",
    status: "LIVE",
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Claude", icon: SiClaude },
      { name: "Vercel", icon: SiVercel },
    ],
    image: khaos,
    href: "https://khaos-smoky.vercel.app",
    links: [{ label: "GitHub", href: "https://github.com/gmatt20/khaos" }],
  },
  {
    slug: "glammie",
    year: 2026,
    title: "Glammie",
    group: "more",
    summary:
      "An iPhone Duo makeup studio that renders a 3D portrait on-device. Team of 3 at Bitrig Hacks.",
    description:
      "A makeup studio for the iPhone Duo that renders a 3D portrait on-device, composites makeup into its texture, and lays out around the hinge like a compact mirror. Built with a team of three at Bitrig Hacks, hosted by Bitrig and Y Combinator.",
    role: "iOS Engineer · Team of 3",
    period: "Bitrig Hacks: iPhone Duo Edition",
    stack: [
      { name: "Swift", icon: SiSwift },
      { name: "RealityKit" },
      { name: "RevenueCat" },
    ],
    image: glammie,
    links: [
      { label: "Devpost", href: "https://devpost.com/software/glammie" },
      { label: "GitHub", href: "https://github.com/gmatt20/makeup-palette" },
    ],
  },
  {
    slug: "grademein",
    year: 2026,
    title: "GradeMeIn",
    group: "more",
    summary:
      "An LMS that catches AI plagiarism with hidden prompt markers and a live voice interview. Team of 4.",
    description:
      "An LMS that catches AI plagiarism with proof instead of probability: it hides context-relevant markers in assignment prompts, then verifies suspected work with a real-time voice interview. Built in 24 hours at SB Hacks XII.",
    role: "Team of 4",
    period: "SB Hacks XII",
    award: { label: "Best Use of Vultr", event: "SB Hacks 2026" },
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Flask", icon: SiFlask },
      { name: "Deepgram", icon: SiDeepgram },
      { name: "Gemini", icon: SiGooglegemini },
      { name: "Vultr", icon: SiVultr },
    ],
    image: grademein,
    links: [
      { label: "Devpost", href: "https://devpost.com/software/grademein/" },
      { label: "GitHub", href: "https://github.com/gmatt20/lms" },
    ],
  },
  {
    slug: "beautifulsoup",
    year: 2026,
    title: "Beautiful Soup Extensions",
    group: "more",
    summary:
      "New parsing APIs inside the Beautiful Soup Python library, each backed by pytest tests.",
    description:
      "New APIs inside Beautiful Soup, the Python HTML-parsing library: a SoupReplacer that transforms tags during parsing, function-based name and attribute transformers, and a generator that makes the parse tree iterable, each backed by pytest tests. Built for a UC Irvine MSWE course.",
    role: "UC Irvine MSWE coursework",
    stack: [
      { name: "Python", icon: SiPython },
      { name: "pytest", icon: SiPytest },
    ],
    image: beautifulsoup,
    links: [
      { label: "GitHub", href: "https://github.com/gmatt20/beautifulsoup" },
    ],
  },
];

export const featuredProjects = projects.filter(
  (project) => project.group === "featured",
);
export const clientProjects = projects.filter(
  (project) => project.group === "client",
);

/** Projects with an MDX case study at /projects/<slug>. */
export const caseStudies = projects.filter(
  (project) => project.caseStudy !== false,
);

/** Where a project's card or row links: its case study, else its live site. */
export function projectHref(project: Project) {
  return project.caseStudy === false
    ? (project.href ?? "#")
    : `/projects/${project.slug}`;
}
