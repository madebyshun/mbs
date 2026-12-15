"use client";

import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useMemo } from "react";
import { FaGithub } from "react-icons/fa6";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { Contrast, FolderOpen, Layers, Link, Monitor, Moon, Sun } from "@/components/shared/site-icons";
import {
  CommandPalette,
  type CommandPaletteGroup,
  type CommandPalettePage,
} from "@/components/ui/command-palette";
import { navigationConfig, sectionOrder } from "@/config/site";
import { playCopySound } from "@/lib/copy-sound";
import { projects, tools } from "@/lib/projects";
import { site } from "@/lib/site";

/** Jump to a section, open a project, or change the theme. */
export function SiteCommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const { setTheme } = useTheme();

  const groups = useMemo<CommandPaletteGroup[]>(() => {
    const go = (href: string) => () =>
      href.startsWith("https:") ? window.open(href, "_blank", "noopener") : router.push(href);

    return [
      {
        label: "Navigate",
        items: sectionOrder.map((section) => ({
          id: `go-${section.id}`,
          label: section.label,
          icon: <Layers className="size-4" />,
          onSelect: go(`/#${section.id}`),
        })),
      },
      {
        label: "Tools",
        items: tools.map((tool) => ({
          id: `tool-${tool.title}`,
          label: tool.title,
          icon: <PortfolioSticker name={tool.sticker} className="size-4" />,
          onSelect: go(tool.href),
        })),
      },
      {
        label: "Projects",
        items: projects.map((project) => ({
          id: `project-${project.name}`,
          label: project.name,
          icon: <FolderOpen className="size-4" />,
          keywords: [project.line],
          onSelect: go(project.href),
        })),
      },
      {
        label: "Actions",
        items: [
          {
            id: "open-github",
            label: "Open GitHub",
            icon: <FaGithub className="size-4" />,
            badge: "external",
            keywords: ["repo", "source", "repository", "code", "stars"],
            onSelect: go(navigationConfig.github),
          },
          {
            id: "copy-url",
            label: "Copy site URL",
            icon: <Link className="size-4" />,
            keywords: ["link", "share", "address", "copy"],
            onSelect: () => {
              navigator.clipboard
                ?.writeText(site.url)
                .then(() => playCopySound())
                .catch(() => {});
            },
          },
          {
            id: "change-theme",
            label: "Change theme…",
            icon: <Contrast className="size-4" />,
            keywords: ["dark", "light", "system", "appearance", "mode"],
            page: "theme",
          },
        ],
      },
    ];
  }, [router]);

  const pages = useMemo<CommandPalettePage[]>(
    () => [
      {
        id: "theme",
        label: "Theme",
        placeholder: "Search themes…",
        items: [
          {
            id: "theme-light",
            label: "Light",
            icon: <Sun className="size-4" />,
            onSelect: () => setTheme("light"),
          },
          {
            id: "theme-dark",
            label: "Dark",
            icon: <Moon className="size-4" />,
            onSelect: () => setTheme("dark"),
          },
          {
            id: "theme-system",
            label: "System",
            icon: <Monitor className="size-4" />,
            onSelect: () => setTheme("system"),
          },
        ],
      },
    ],
    [setTheme],
  );

  return (
    <CommandPalette
      groups={groups}
      pages={pages}
      open={open}
      onOpenChange={onOpenChange}
      recents
      hotkey={false}
    />
  );
}
