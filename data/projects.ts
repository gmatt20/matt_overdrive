import acm from "@/public/acm.webp";
import cast from "@/public/cast.webp";
import khaos from "@/public/khaos.jpg";
import sophron from "@/public/sophron-2.png";
import tidewatch from "@/public/tidewatch.jpg";
import tonavo from "@/public/tonavo-2.png";
import uniconnect from "@/public/uniconnect.webp";

import {
  SiClaude,
  SiDeepgram,
  SiDrizzle,
  SiFigma,
  SiGithubactions,
  SiNextdotjs,
  SiObsidian,
  SiPypi,
  SiPytest,
  SiPython,
  SiStripe,
  SiSupabase,
  SiSwift,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { Database } from "lucide-react";
import { Project } from "@/types/Project";

/** Ranked strongest first; the first entry is featured. */
export const projects: Project[] = [
  {
    slug: "tidewatch",
    caseStudy: true,
    title: "TideWatch",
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
    caseStudy: true,
    title: "Tonavo",
    description:
      "A voice-first AI calendar assistant built solo end-to-end: a real-time Deepgram voice pipeline, LLM command parsing, two-way Google Calendar sync, and Stripe billing. It started as a web app, became a Chrome extension, and is now a native Swift app for macOS.",
    role: "Solo Founder & Engineer",
    status: "IN DEV",
    stack: [
      { name: "Deepgram", icon: SiDeepgram },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Claude", icon: SiClaude },
      { name: "Stripe", icon: SiStripe },
      { name: "Neon", icon: Database },
      { name: "Drizzle", icon: SiDrizzle },
      { name: "Swift", icon: SiSwift },
    ],
    image: tonavo,
  },
  {
    slug: "uniconnect",
    title: "UniConnect",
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
    slug: "cast",
    caseStudy: true,
    title: "Cast",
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
    title: "Khaos",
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
    slug: "acm",
    title: "ACM @ UCR",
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
    slug: "sophron",
    title: "Sophron",
    description:
      "A local, voice-first AI agent that searches your own Obsidian notes and asks Socratic questions to help you reach the answer yourself. Started at Y Combinator's Own Your Intelligence hackathon.",
    status: "IN DEV",
    stack: [
      { name: "Obsidian", icon: SiObsidian },
      { name: "Local LLM (MLX)" },
    ],
    image: sophron,
    links: [{ label: "GitHub", href: "https://github.com/gmatt20/sophron" }],
  },
];

export const caseStudies = projects.filter((project) => project.caseStudy);
