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

export type ProjectCategory = "client" | "building";

export type ProjectStatus = "LIVE" | "TESTFLIGHT" | "PRIVATE BETA" | "IN DEV";

export interface Project {
  slug: string;
  title: string;
  /** One sentence, ≤ 20 words. Shown everywhere. */
  tagline: string;
  /** Optional second sentence for the featured layout. */
  description?: string;
  role: string;
  period?: string;
  category: ProjectCategory;

  /** building only */
  status?: ProjectStatus;
  focus?: string;
  privateSource?: boolean;
  updated?: string;

  stack?: TechItem[];
  impact?: string[];
  image?: StaticImageData | string;
  href?: string;
  links?: ProjectLink[];
  /** "contain" letterboxes screenshots that are not edge-to-edge. */
  fit?: "cover" | "contain";
}
