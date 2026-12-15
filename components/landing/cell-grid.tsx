import Link from "next/link";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { ArrowUpRight } from "@/components/shared/site-icons";
import type { Cell } from "@/config/types";

export function CellGrid({
  title,
  cells,
  more,
}: {
  title: string;
  cells: Cell[];
  more?: { label: string; href: string };
}) {
  return (
    <section className="cv-auto border-t border-dashed">
      <h2 className="section-heading">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2">
        {cells.map((cell) => (
          <Link
            key={cell.title}
            href={cell.href}
            {...(cell.href.startsWith("https:") && { target: "_blank", rel: "noopener noreferrer" })}
            className="group/cell relative flex items-stretch focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-foreground/40"
          >
            <div className="relative z-10 flex h-full w-full items-center gap-4 px-4 py-5 transition-colors hover:bg-muted/10">
              <PortfolioSticker
                name={cell.sticker}
                className="micro-transition size-9 shrink-0 motion-safe:pointer-fine:group-hover/cell:[transform:translateY(-2px)_rotate(6deg)]"
              />
              <div className="flex min-w-0 grow flex-col">
                <div className="flex items-center gap-1.5">
                  <h3 className="truncate text-sm font-medium tracking-tight text-foreground">{cell.title}</h3>
                  {cell.new && (
                    <span className="shrink-0 rounded-full bg-primary px-1.5 py-0.5 font-mono text-[9px] leading-3 font-medium text-primary-foreground">
                      New
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{cell.line}</p>
                {cell.run && (
                  <p className="truncate font-mono text-[11px] leading-relaxed text-muted-foreground">{cell.run}</p>
                )}
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-muted-foreground/5" />
            <div className="blueprint-bg pointer-events-none absolute inset-0 opacity-50 transition-opacity group-hover/cell:opacity-100" />
          </Link>
        ))}
      </div>
      {more && (
        <div className="flex items-center justify-center border-y">
          <Link
            href={more.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-4 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            {more.label}
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      )}
    </section>
  );
}
