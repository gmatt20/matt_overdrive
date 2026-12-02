import acm from "@/public/acm.webp";
import aisc from "@/public/aisc.webp";
import tkd from "@/public/tkd.webp";
import uniconnect from "@/public/uniconnect.webp";
import bravo from "@/public/bravo.webp";

import {
  SiApple,
  SiClaude,
  SiDeepgram,
  SiDrizzle,
  SiFigma,
  SiNextdotjs,
  SiStripe,
  SiSupabase,
  SiSwift,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { Database } from "lucide-react";
import { Project } from "@/types/Project";

/** Shipped, verifiable work — leads the page. */
export const clientProjects: Project[] = [
  {
    slug: "uniconnect",
    title: "UniConnect",
    description:
      "A two-sided platform for a live iOS campus-events app — an admin dashboard and a vendor portal (9 Santa Barbara businesses onboarded) on Supabase, plus the Next.js marketing site.",
    role: "Lead Development Intern",
    period: "Feb 2026 - May 2026",
    category: "client",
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
    description:
      "The official website for UCR's largest Computer Science club. I worked in a frontend development team to serve over 1,000 active student members.",
    role: "Frontend Software Engineer",
    period: "Jan 2025 - Dec 2025",
    category: "client",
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
    description:
      "A central resource hub for AI students at UCR. Built it with an awesome frontend team.",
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
    description:
      "The official website for UCR Taekwondo team. Focused on fast load times and mobile responsiveness.",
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

/** What I'm working on now. */
export const buildingProjects: Project[] = [
  {
    slug: "tonavo",
    title: "Tonavo",
    description:
      "A live, voice-first AI calendar assistant built solo end-to-end: a real-time Deepgram voice pipeline, LLM command parsing, two-way Google Calendar sync, and Stripe billing. It started as a web app, became a Chrome extension, and is now a native Swift app for macOS.",
    category: "building",
    status: "LIVE",
    stack: [
      { name: "Deepgram", icon: SiDeepgram },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Claude", icon: SiClaude },
      { name: "Stripe", icon: SiStripe },
      { name: "Neon", icon: Database },
      { name: "Drizzle", icon: SiDrizzle },
      { name: "Swift", icon: SiSwift },
    ],
    image: bravo,
    fit: "contain",
    href: "https://agentbravo.xyz/",
  },
  {
    slug: "agentflow",
    title: "AgentFlow",
    description: "AI orchestration engine, currently in development.",
    category: "building",
    status: "IN DEV",
  },
  {
    slug: "sophron",
    title: "Sophron",
    description:
      "AI-powered journaling platform built on retrieval-augmented generation.",
    category: "building",
    status: "IN DEV",
  },
  {
    slug: "pastyou",
    title: "PastYou",
    description: "Fitness and health app for iOS.",
    category: "building",
    status: "IN DEV",
  },
];
