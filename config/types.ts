export type SectionId =
  | "projects"
  | "socials"
  | "tools"
  | "skills"
  | "about"
  | "github"
  | "design";

export type AboutGreetings = Record<"morning" | "afternoon" | "evening", string>;

export interface AboutItem {
  id: string;
  lead: string;
  illustration: "browser" | "notebook" | "plane";
  body: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  handle: string;
  href: string;
  icon: "github" | "x" | "instagram" | "pinterest";
}

export interface Cell {
  title: string;
  line: string;
  href: string;
  sticker: string;
  /** Install command, shown in mono under the line. */
  run?: string;
  new?: boolean;
}

export interface SiteNavigationItem {
  id: string;
  label: string;
  href: string;
  sticker: string;
}
