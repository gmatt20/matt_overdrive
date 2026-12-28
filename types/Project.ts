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

/**
 * Where a project is listed: the four featured projects lead, client and
 * community work sits in its own list, and everything else is a compact list.
 */
export type ProjectGroup = "featured" | "client" | "more";

export interface Project {
  slug: string;
  title: string;
  /** Year built; shown on the card. */
  year?: number;
  group: ProjectGroup;
  /**
   * False for work without a case study (no MDX file). Its rows link to
   * `href` instead, and no /projects/<slug> page is built for it.
   */
  caseStudy?: boolean;
  /** One line for compact rows. */
  summary: string;
  /** One or two sentences; used as the case study's meta description. */
  description: string;
  role?: string;
  period?: string;

  status?: ProjectStatus;
  award?: ProjectAward;

  stack?: TechItem[];
  image?: StaticImageData | string;
  /** Live site; shown as the first link. */
  href?: string;
  links?: ProjectLink[];
  /** "contain" letterboxes screenshots that are not edge-to-edge. */
  fit?: "cover" | "contain";
  /** Crop anchor for "cover" images; defaults to the top. */
  position?: "top" | "center";
}
