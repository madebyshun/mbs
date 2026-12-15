"use client";

import Image from "next/image";
import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import styles from "./github-city.module.css";

export interface Week {
  /** First day, YYYY-MM-DD. */
  start: string;
  total: number;
  repos: string[];
}

const FLOORS = 10;
const STEPS = [1, 2, 5, 10, 15, 20, 25, 50, 100];
const number = new Intl.NumberFormat("en-GB");
const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const month = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });
const parse = (day: string) => new Date(`${day}T00:00:00Z`);

/** Each week is a building, each block a fixed number of contributions. Blocky stands on the chosen one. */
export function GitHubCity({ weeks }: { weeks: Week[] }) {
  const last = weeks.length - 1;
  const [active, setActive] = useState<number | null>(null);
  const index = active ?? last;
  const week = weeks[index];

  const tallest = Math.max(...weeks.map((item) => item.total));
  const perBlock = STEPS.find((step) => tallest / step <= FLOORS) ?? Math.ceil(tallest / FLOORS);
  const floors = weeks.map((item) => Math.ceil(item.total / perBlock));
  const total = weeks.reduce((sum, item) => sum + item.total, 0);
  const label = `Week of ${date.format(parse(week.start))}`;
  const count = `${number.format(week.total)} contribution${week.total === 1 ? "" : "s"}`;

  const onPointer = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const at = Math.floor(((event.clientX - box.left) / box.width) * weeks.length);
    setActive(Math.max(0, Math.min(last, at)));
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(Math.max(0, Math.min(last, next)));
  };

  return (
    <div className="px-6 pb-5 pt-4">
      <div className="flex min-h-16 items-start justify-between gap-6">
        <div>
          <p className="text-[22px]/7 font-medium tracking-tight tabular-nums">{number.format(total)}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            contributions since {date.format(parse(weeks[0].start))}
          </p>
        </div>
        <div className="min-w-0 text-right">
          <p className="text-sm/7 font-medium tabular-nums">{count}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{label}</p>
          {week.repos.length > 0 && (
            <p className="truncate font-mono text-[11px] leading-5 text-[var(--repo)]">+ {week.repos.join(", ")}</p>
          )}
        </div>
      </div>

      <div
        role="slider"
        tabIndex={0}
        aria-label="Weekly GitHub contributions"
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={index}
        aria-valuetext={`${label}, ${count}${week.repos.length ? `, new: ${week.repos.join(", ")}` : ""}`}
        className={styles.city}
        style={{ "--weeks": weeks.length, "--at": index, "--floor": floors[index] } as React.CSSProperties}
        onPointerMove={onPointer}
        onPointerDown={onPointer}
        onPointerLeave={(event) => event.pointerType === "mouse" && setActive(null)}
        onKeyDown={onKeyDown}
        onBlur={() => setActive(null)}
      >
        {weeks.map((item, column) => (
          <div key={item.start} className={cn(styles.building, column === index && styles.on)}>
            {item.repos.length > 0 && <span className={styles.flag} />}
            {Array.from({ length: floors[column] }, (_, floor) => (
              <span key={floor} className={styles.block} data-lit={(column * 7 + floor * 5) % 4 === 0 || undefined} />
            ))}
          </div>
        ))}
        <Image src="/stickers/builder.svg" alt="" width={64} height={72} unoptimized draggable={false} className={styles.blocky} />
      </div>

      <div aria-hidden="true" className={styles.months} style={{ "--weeks": weeks.length } as React.CSSProperties}>
        {weeks.map((item, column) => {
          const name = month.format(parse(item.start));
          const isNew = column > 0 && name !== month.format(parse(weeks[column - 1].start));
          return <span key={item.start}>{isNew && column < last && name}</span>;
        })}
      </div>

      <p className="mt-4 flex items-center justify-center gap-5 font-mono text-[10px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className={cn(styles.block, "!w-2")} />1 block = {perBlock} contribution{perBlock === 1 ? "" : "s"}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className={cn(styles.block, styles.key, "!w-2")} />New repo
        </span>
      </p>
    </div>
  );
}
