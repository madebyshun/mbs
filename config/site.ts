import type {
  AboutGreetings,
  AboutItem,
  SectionId,
  SiteNavigationItem,
  SocialLink,
} from "@/config/types";

export const sectionOrder: { id: SectionId; label: string }[] = [
  { id: "projects", label: "Work" },
  { id: "socials", label: "Socials" },
  { id: "tools", label: "Tools" },
  { id: "skills", label: "Stack" },
  { id: "about", label: "About" },
  { id: "github", label: "GitHub" },
  { id: "design", label: "Design" },
];

export const sectionNotes: Partial<Record<SectionId, { text: string; side: "left" | "right" }>> = {
  tools: { text: "One command,\nand it runs", side: "right" },
  design: { text: "The drawing\nside of things", side: "left" },
};

export const hero = {
  name: "Shun Tr.",
  location: "Vietnam",
  timeZone: "Asia/Ho_Chi_Minh",
  description:
    "Products on Base, creative tools, research and brand design, by an independent builder.",
  highlight: "independent",
};

export const navigationConfig = {
  label: "Site navigation",
  menu: "Menu",
  close: "Close navigation",
  search: "Open command palette",
  backToTop: "Back to top",
  githubLabel: "View source on GitHub (opens in a new tab)",
  github: "https://github.com/madebyshun/mbs",
  githubTooltip: "Source code for this site",
  theme: "Toggle theme",
  themeShortcut: "D",
};

export const navigationItems: SiteNavigationItem[] = [
  { id: "home", label: "Home", href: "/", sticker: "nav-home" },
  { id: "tools", label: "Tools", href: "/#tools", sticker: "nav-components" },
  { id: "about", label: "About", href: "/#about", sticker: "nav-testimonials" },
  { id: "design", label: "Design", href: "/#design", sticker: "nav-sponsor" },
];

export const socials: SocialLink[] = [
  { id: "github", platform: "GitHub", handle: "@madebyshun", href: "https://github.com/madebyshun", icon: "github" },
  { id: "x", platform: "X (Twitter)", handle: "@madebyshun", href: "https://x.com/madebyshun", icon: "x" },
  { id: "instagram", platform: "Instagram", handle: "@madeby.shun", href: "https://www.instagram.com/madeby.shun/", icon: "instagram" },
  { id: "pinterest", platform: "Pinterest", handle: "@congsontr", href: "https://www.pinterest.com/congsontr/", icon: "pinterest" },
];

export const aboutGreetings: AboutGreetings = {
  morning: "Good morning !",
  afternoon: "Good afternoon !",
  evening: "Good evening !",
};

export const aboutItems: AboutItem[] = [
  {
    id: "build",
    lead: "I'm Shun. I design and build",
    illustration: "browser",
    body: "products on Base, from the first sketch to the live site.",
  },
  {
    id: "share",
    lead: "I publish the tools I make",
    illustration: "notebook",
    body: "along the way, so you can run them too.",
  },
  {
    id: "now",
    lead: "Right now, I'm shipping",
    illustration: "plane",
    body: "Blew, Tape and Basecity.",
  },
];

export const footerConfig = {
  quote: "The details are not the details. They make the design.",
  attribution: "Charles Eames",
  credit: "Made in Vietnam.",
};
