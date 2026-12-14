import { StaticImageData } from "next/image";
import type { ElementType } from "react";

export interface TechItem {
  name: string;
  icon?: ElementType;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export type ProjectStatus = "LIVE" | "TESTFLIGHT" | "PRIVATE BETA" | "IN DEV";

export interface ProjectAward {
  label: string;
  event: string;
  href?: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Main-branch description, verbatim. */
  description: string;
  role?: string;
  period?: string;

  status?: ProjectStatus;
  award?: ProjectAward;

  stack?: TechItem[];
  image?: StaticImageData | string;
  /** Has a writeup at content/projects/<slug>.mdx, served at /projects/<slug>. */
  caseStudy?: boolean;
  /** Live site; shown as the first link. */
  href?: string;
  links?: ProjectLink[];
  /** "contain" letterboxes screenshots that are not edge-to-edge. */
  fit?: "cover" | "contain";
  /** Crop anchor for "cover" images; defaults to the top. */
  position?: "top" | "center";
}
