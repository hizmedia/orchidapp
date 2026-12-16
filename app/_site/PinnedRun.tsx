"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/*
  A pinned card run. The block holds still while the page scrolls, and the
  scroll drives a row of cards from right to left. Phone first: heading on
  top, one card in view with the next peeking in. On wide screens the counter
  sits to the right of the heading. The run starts in line with the heading,
  passed cards leave off the left edge, and it stops when the last card meets
  the right edge.

  The card in focus gets data-active="true" on its <li> (a group/run), so
  cards can restyle with group-data-[active=true]/run: without props, which
  keeps server-rendered cards server-rendered.

  Visitors who ask for reduced motion get a plain swipeable row instead.
*/

export default function PinnedRun({
  intro,
  items,
  itemClassName = "w-[min(82vw,22rem)] sm:w-[24rem] lg:w-[25rem]",
  stillClassName = "lg:grid-cols-4",
  backdrop,
  perItem = 70,
}: {
  /** The heading block. */
  intro: ReactNode;
  /** One node per card. */
  items: ReactNode[];
  /** Width of each card in the run. */
  itemClassName?: string;
  /** Grid columns for the reduced-motion layout on wide screens. */
  stillClassName?: string;
  /** Decoration drawn behind the pinned screen. */
  backdrop?: ReactNode;
  /** Scroll per card, in svh. */
  perItem?: number;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [p, setP] = useState(0);
  const [room, setRoom] = useState(0);
  const [still, setStill] = useState(false);
  const last = items.length - 1;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (still) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = outer.current;
      const ul = track.current;
      if (!el || !ul) return;
      const { top, height } = el.getBoundingClientRect();
      const run = height - window.innerHeight;
      const t = run > 0 ? Math.min(1, Math.max(0, -top / run)) : 0;
      setP(t * last);
      setRoom(Math.max(0, ul.scrollWidth - ul.clientWidth));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [still, last]);

  const active = Math.round(p);
  const pad = (n: number) => String(n).padStart(2, "0");

  if (still) {
    return (
      <div className="relative">
        {backdrop}
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-16 sm:py-20">
          {intro}
          <ul
            className={`-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:overflow-visible lg:px-0 ${stillClassName}`}
          >
            {items.map((node, i) => (
              <li
                key={i}
                data-active="true"
                className={`group/run shrink-0 snap-start lg:w-auto ${itemClassName}`}
              >
                {node}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={outer}
      className="relative"
      style={{ height: `${items.length * perItem + 100}svh` }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-6 overflow-hidden pt-20 pb-6 sm:gap-10 sm:pt-24">
        {backdrop}
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          {intro}
          <div
            className="flex items-center gap-4 lg:w-72 lg:shrink-0 lg:pb-2"
            aria-hidden
          >
            <span className="font-mono text-[13px] font-semibold text-violet tabular-nums">
              {pad(active + 1)} / {pad(items.length)}
            </span>
            <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-hairline">
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-ink"
                style={{ width: `${((p + 1) / items.length) * 100}%` }}
              />
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-5">
          <ul
            ref={track}
            className="flex gap-4 will-change-transform lg:gap-6"
            style={{
              transform: `translate3d(${(-(p / Math.max(1, last)) * room).toFixed(1)}px, 0, 0)`,
            }}
          >
            {items.map((node, i) => (
              <li
                key={i}
                data-active={i === active ? "true" : "false"}
                aria-current={i === active ? "true" : undefined}
                className={`group/run flex shrink-0 ${itemClassName}`}
              >
                {node}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
