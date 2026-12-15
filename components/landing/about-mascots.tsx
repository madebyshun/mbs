"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import styles from "./about-mascots.module.css";

type Eyes = { left: [number, number]; right: [number, number] };

type Mascot = {
  id: string;
  name: string;
  accessory?: ReactNode;
};

/* Blocky, Shun's blue square. Same body every time; only the outfit changes. */
const BODY = (
  <path d="M15 56V18c0-3.3 2.4-5.6 5.6-5.7l22.8-.6c3.3-.1 5.6 2.2 5.6 5.5V56Z" />
);
const EYES: Eyes = { left: [26.5, 27], right: [37.5, 27] };
const FACE = (
  <>
    <ellipse cx="26" cy="26.5" rx="5" ry="6" className={styles.white} />
    <ellipse cx="38" cy="26.5" rx="5" ry="6" className={styles.white} />
    <path d="M27 36.5q5 3.6 10 0" className={styles.line} />
  </>
);

const MASCOTS: Mascot[] = [
  {
    id: "builder",
    name: "builder Blocky",
    accessory: (
      <g className={styles.prop} fill="var(--blocky-yellow)">
        <path d="M17 13C17 4 24 0 32 0s15 4 15 13Z" />
        <path d="M11.5 15.5c0-1.6 1.2-2.8 2.8-2.8h35.4c1.6 0 2.8 1.2 2.8 2.8Z" />
        <path d="M28 1v7.5M36 1v7.5" />
      </g>
    ),
  },
  {
    id: "cook",
    name: "cook Blocky",
    accessory: (
      <g className={styles.prop} fill="var(--mascot-glint)">
        <path d="M19.5 14.5V6c-6-2-5-10.500 2-10 2-6 18.500-6 21 0 7-.5 8 8 2 10v8.500Z" />
        <path d="M27 9V4M37 9V4" />
      </g>
    ),
  },
  {
    id: "surfer",
    name: "surfer Blocky",
    accessory: (
      <g className={styles.prop} fill="var(--mascot-ink)">
        <path d="M18 14c0-8 6-12 14-12s14 4 14 12Z" />
        <path d="M17 14.500c-5 0-9-.5-10.500-2 2-2 7-2.500 12-2Z" />
      </g>
    ),
  },
  { id: "plain", name: "plain Blocky" },
];

const SLOTS = [
  { side: "left", seed: 4, delay: "0.25s" },
  { side: "right", seed: 11, delay: "0.55s" },
] as const;

const SWAP_DELAY = 190;

function nextIndex(current: number, taken: number) {
  const next = (current + 1) % MASCOTS.length;
  return next === taken ? (next + 1) % MASCOTS.length : next;
}

function Eye({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={styles.blink}>
        <rect x="-2.3" y="-3.8" width="4.6" height="7.6" rx="2.3" />
        <circle cx="0.7" cy="-1.7" r="0.95" className={styles.glint} />
      </g>
    </g>
  );
}

function MascotArt({ mascot, seed }: { mascot: Mascot; seed: number }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const eyes = EYES;

  return (
    <svg
      viewBox="0 0 64 56"
      aria-hidden="true"
      focusable="false"
      className={styles.art}
    >
      <defs>
        <clipPath id={`${uid}-ledge`}>
          <rect x="-12" y="-24" width="88" height="67" />
        </clipPath>
        <clipPath id={`${uid}-shape`}>{BODY}</clipPath>
        <pattern
          id={`${uid}-grain`}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${(seed * 17) % 90})`}
        >
          <circle cx="1" cy="1" r="0.55" fill="var(--mascot-ink)" fillOpacity="0.18" />
          <circle cx="3" cy="2.8" r="0.45" fill="var(--mascot-glint)" fillOpacity="0.22" />
        </pattern>
        <radialGradient id={`${uid}-light`} cx="34%" cy="22%" r="72%">
          <stop offset="0" className={styles.lightStop} stopOpacity="0.46" />
          <stop offset="0.48" className={styles.lightStop} stopOpacity="0.08" />
          <stop offset="1" className={styles.darkStop} stopOpacity="0.14" />
        </radialGradient>
      </defs>

      <g clipPath={`url(#${uid}-ledge)`}>
        <g className={styles.body}>
          <g className={styles.shade} transform="translate(2.6 1.7)">
            {BODY}
          </g>
          <g className={styles.base}>{BODY}</g>
          <g clipPath={`url(#${uid}-shape)`}>
            <rect width="64" height="56" fill={`url(#${uid}-light)`} />
            <rect
              width="64"
              height="56"
              fill={`url(#${uid}-grain)`}
            />
            <g className={styles.rim}>{BODY}</g>
          </g>
          <g className={styles.face}>
            {FACE}
            <Eye x={eyes.left[0]} y={eyes.left[1]} />
            <Eye x={eyes.right[0]} y={eyes.right[1]} />
          </g>
          {mascot.accessory}
        </g>
      </g>

      <g className={styles.hands}>
        {[20.5, 43.5].map((x, index) => (
          <g key={x} transform={`rotate(${index ? 6 : -6} ${x} 44.5)`}>
            <rect
              x={x - 5.4}
              y="42.3"
              width="11.6"
              height="6"
              rx="3"
              className={styles.shade}
            />
            <rect
              x={x - 6}
              y="41.4"
              width="11.6"
              height="5.8"
              rx="2.9"
              className={styles.base}
            />
            <path
              d={`M${x - 1.6} 42.6v2.4M${x + 1.6} 42.6v2.4`}
              className={styles.knuckles}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Two textured mascots peeking over the About heading. Click one to swap it. */
export function AboutMascots() {
  const [picked, setPicked] = useState<[number, number]>([
    0,
    1,
  ]);
  const [ducking, setDucking] = useState<[boolean, boolean]>([false, false]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const timeouts = timers.current;
    return () => timeouts.forEach((timer) => window.clearTimeout(timer));
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = buttons.current[0]?.parentElement;
    if (!finePointer.matches || reduced.matches || !target) return;

    let frame = 0;
    let listening = false;
    let pointer = { x: 0, y: 0 };
    const clamp = (value: number) => Math.max(-1, Math.min(1, value)).toFixed(3);

    const update = () => {
      frame = 0;
      for (const button of buttons.current) {
        if (!button) continue;
        const rect = button.getBoundingClientRect();
        const dx = (pointer.x - rect.left - rect.width / 2) / 260;
        const dy = (pointer.y - rect.top - rect.height / 2) / 180;
        button.style.setProperty("--look-x", clamp(dx));
        button.style.setProperty("--look-y", clamp(dy));
      }
    };

    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const stopListening = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("pointermove", onMove);
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!listening) {
          listening = true;
          window.addEventListener("pointermove", onMove, { passive: true });
        }
      } else {
        stopListening();
      }
    });
    observer.observe(target);

    return () => {
      observer.disconnect();
      stopListening();
    };
  }, []);

  const setDuck = (slot: number, value: boolean) =>
    setDucking((current) =>
      slot ? [current[0], value] : [value, current[1]],
    );

  const swap = (slot: number) => {
    if (ducking[slot]) return;

    const next = () =>
      setPicked((current) => {
        const updated: [number, number] = [current[0], current[1]];
        updated[slot] = nextIndex(current[slot], current[slot ? 0 : 1]);
        return updated;
      });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      next();
      return;
    }

    setDuck(slot, true);
    timers.current.push(
      window.setTimeout(() => {
        next();
        setDuck(slot, false);
      }, SWAP_DELAY),
    );
  };

  return SLOTS.map((slot, index) => {
    const mascot = MASCOTS[picked[index]];
    const upcoming = MASCOTS[nextIndex(picked[index], picked[index ? 0 : 1])];

    return (
      <button
        key={slot.side}
        ref={(node) => {
          buttons.current[index] = node;
        }}
        type="button"
        className={styles.mascot}
        data-side={slot.side}
        data-ducking={ducking[index] || undefined}
        style={{ "--mascot-delay": slot.delay } as CSSProperties}
        aria-label={`Swap ${mascot.name} for ${upcoming.name}`}
        onClick={() => swap(index)}
      >
        <MascotArt mascot={mascot} seed={slot.seed} />
      </button>
    );
  });
}
