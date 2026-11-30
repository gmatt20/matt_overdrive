import acm from "@/public/acm.webp";
import aisc from "@/public/aisc.webp";
import tkd from "@/public/tkd.webp";
import uniconnect from "@/public/uniconnect.webp";
import bravo from "@/public/bravo.webp";

import {
  SiApple,
  SiClaude,
  SiDeepgram,
  SiFigma,
  SiGooglecalendar,
  SiNextdotjs,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { Project } from "@/types/Project";

/** Shipped, verifiable work — leads the page. */
export const clientProjects: Project[] = [
  {
    slug: "uniconnect",
    title: "UniConnect",
    tagline:
      "A two-sided platform for a live iOS campus-events app: admin dashboard, vendor portal, and marketing site.",
    description:
      "Built during a lead development internship. Admins moderate content and read analytics; vendors publish deals for UC Santa Barbara students under Supabase row-level security.",
    role: "Lead Development Intern",
    period: "Feb – May 2026",
    category: "client",
    impact: ["9 vendors onboarded", "5+ admins", "App Store"],
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Supabase", icon: SiSupabase },
      { name: "Vercel", icon: SiVercel },
      { name: "iOS", icon: SiApple },
    ],
    image: uniconnect,
    href: "https://uniconnect.social",
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/uniconnect-find-your-people/id6760719946",
      },
    ],
  },
  {
    slug: "acm",
    title: "ACM @ UCR",
    tagline:
      "Official site for UCR’s largest computer science club, serving 1,000+ active members.",
    role: "Frontend Software Engineer",
    period: "2025",
    category: "client",
    impact: ["1,000+ members"],
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Figma", icon: SiFigma },
    ],
    image: acm,
    href: "https://acm.cs.ucr.edu/",
  },
  {
    slug: "aisc",
    title: "AI Student Collective",
    tagline:
      "Resource hub for UCR’s AI community — events, projects, and onboarding in one place.",
    role: "Frontend Engineer",
    period: "2025",
    category: "client",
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
    title: "TKD @ UCR",
    tagline:
      "Official site for the UCR Taekwondo team, built for fast loads and small screens.",
    role: "Frontend Engineer",
    period: "2025",
    category: "client",
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Figma", icon: SiFigma },
    ],
    image: tkd,
    href: "https://tkd.ucrhighlanders.org/",
  },
];

/**
 * What I'm working on now. Status is always visible — no dead cards.
 * TODO: add real stack chips as each project gets a public surface.
 */
export const buildingProjects: Project[] = [
  {
    slug: "tonavo",
    title: "Tonavo",
    tagline:
      "Voice-first scheduling agent that turns a spoken conversation into real calendar changes.",
    description:
      "Solo-built end to end: a real-time Deepgram voice pipeline, LLM intent parsing, two-way Google Calendar sync, and Stripe billing.",
    role: "Solo engineer",
    category: "building",
    status: "LIVE",
    focus: "Voice agents · Scheduling",
    privateSource: true,
    updated: "Nov 2026",
    stack: [
      { name: "Deepgram", icon: SiDeepgram },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Claude", icon: SiClaude },
      { name: "Calendar", icon: SiGooglecalendar },
      { name: "Stripe", icon: SiStripe },
    ],
    image: bravo,
    fit: "contain",
    href: "https://agentbravo.xyz/",
  },
  {
    slug: "agentflow",
    title: "AgentFlow",
    tagline:
      "Orchestration engine for multi-agent LLM workflows — typed tool contracts, retries, and runs you can actually debug.",
    description:
      "In development. The goal is agent runs that are inspectable step by step instead of a black box.",
    role: "Solo engineer",
    category: "building",
    status: "IN DEV",
    focus: "Agent orchestration",
    privateSource: true,
    updated: "Nov 2026",
  },
  {
    slug: "sophron",
    title: "Sophron",
    tagline:
      "AI journaling that remembers — retrieval over your own entries turns months of writing into context.",
    description:
      "Instead of generic advice, it resurfaces what you already wrote and points at the patterns across it.",
    role: "Solo engineer",
    category: "building",
    status: "IN DEV",
    focus: "Retrieval-augmented generation",
    privateSource: true,
    updated: "Nov 2026",
  },
  {
    slug: "pastyou",
    title: "PastYou",
    tagline:
      "iOS fitness app where the competition is your past self — streaks and progress as a head-to-head.",
    description:
      "Health and fitness tracking framed against prior-you rather than against strangers.",
    role: "Solo engineer",
    category: "building",
    status: "IN DEV",
    focus: "iOS · Health",
    privateSource: true,
    updated: "Nov 2026",
  },
];
