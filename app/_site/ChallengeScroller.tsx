"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

import PinnedRun from "./PinnedRun";

/*
  The challenge: four problem cards on a pinned run (see PinnedRun), each
  with a "The solution" button that slides Orchid's answer up over the card,
  with a call to action. Solution copy is Orchid's own (orchidcrm.ai platform
  section), except the deadlines line, written from the site's CTL warning
  example. Photos are Orchid's own, from orchidcrm.ai.
*/

type Card = {
  title: string;
  text: string;
  img: string;
  alt: string;
  fix: { title: string; text: string };
};

const CARDS: Card[] = [
  {
    title: "Tangled workflows",
    text: "Every case runs from police station to Crown Court across a dozen handoffs.",
    img: "/orchid/platform-workflow.jpg",
    alt: "Case files and a timeline laid out across a desk",
    fix: {
      title: "End-to-End Workflow",
      text: "A fully integrated 13-stage criminal case workflow from instruction through outcome, with every handoff auditable.",
    },
  },
  {
    title: "Admin overload",
    text: "Time lost to documentation, letters and compliance paperwork instead of casework.",
    img: "/orchid/platform-crm.jpg",
    alt: "A paper case file and a phone on a solicitor's desk",
    fix: {
      title: "Voice Dictation",
      text: "Attendance notes and time recording through AI-assisted dictation with solicitor review built in.",
    },
  },
  {
    title: "Deadline risk",
    text: "Missed dates, custody time limits and errors carry real consequences.",
    img: "/orchid/platform-dictation.jpg",
    alt: "A notebook and pen on a desk in a dim office",
    fix: {
      title: "Court dates and deadlines",
      text: "Custody time limits and hearing dates sit on every case, with a warning days before they fall due.",
    },
  },
  {
    title: "Audit stress",
    text: "Disparate systems mean poor visibility and a scramble when the auditor calls.",
    img: "/orchid/platform-security.jpg",
    alt: "Rows of servers along a lit corridor",
    fix: {
      title: "Compliance by Design",
      text: "SQM and Lexcel aligned workflows with audit-ready reporting built into daily operations, not bolted on.",
    },
  },
];

export default function ChallengeScroller({ intro }: { intro: ReactNode }) {
  return (
    <section aria-labelledby="challenge-heading" className="bg-paper">
      <PinnedRun
        intro={intro}
        items={CARDS.map((c, i) => (
          <ChallengeCard key={c.title} card={c} index={i} />
        ))}
      />
    </section>
  );
}

function ChallengeCard({ card, index }: { card: Card; index: number }) {
  const [open, setOpen] = useState(false);
  const panelId = `challenge-fix-${index}`;
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[1.5rem] border border-hairline bg-paper transition-colors duration-500 group-data-[active=true]/run:border-ink group-data-[active=true]/run:bg-ink group-data-[active=true]/run:text-white group-data-[active=true]/run:shadow-[0_32px_64px_-40px_rgb(11_24_55/0.6)]">
      <div className="relative h-[clamp(7rem,21svh,14rem)] shrink-0 overflow-hidden">
        <Image
          src={card.img}
          alt={card.alt}
          fill
          sizes="(min-width: 640px) 25rem, 82vw"
          className="object-cover"
        />
        <span className="absolute top-3 left-3 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[12px] font-semibold text-white backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
        <h3 className="font-display text-[1.375rem] leading-tight font-semibold tracking-[-0.02em] sm:text-[1.5rem]">
          {card.title}
        </h3>
        <p className="text-[0.9375rem] leading-6 text-slate group-data-[active=true]/run:text-white/75">
          {card.text}
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls={panelId}
          className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-ink px-4 py-2 text-[0.875rem] font-semibold text-white transition-colors hover:bg-ink/85 group-data-[active=true]/run:bg-white group-data-[active=true]/run:text-ink group-data-[active=true]/run:hover:bg-orchid-soft"
        >
          The solution
          <svg
            aria-hidden
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      </div>

      {/* The solution, sliding up over the card. */}
      <div
        id={panelId}
        role="region"
        aria-label={`The solution: ${card.fix.title}`}
        inert={!open}
        className={`absolute inset-0 flex flex-col gap-3 bg-cream p-5 text-ink transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none sm:p-6 ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-go/10 px-3 py-1 text-[0.8125rem] font-semibold text-go">
            <svg
              aria-hidden
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
            The solution
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Back to the problem"
            className="inline-flex size-9 items-center justify-center rounded-full border border-hairline bg-paper text-ink hover:bg-mist"
          >
            <svg
              aria-hidden
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <p className="font-mono text-[12px] font-semibold tracking-[0.08em] text-violet uppercase">
          For {card.title.toLowerCase()}
        </p>
        <h4 className="font-display text-[1.5rem] leading-tight font-semibold tracking-[-0.02em] sm:text-[1.75rem]">
          {card.fix.title}
        </h4>
        <p className="text-[0.9375rem] leading-6 text-slate sm:text-base sm:leading-7">
          {card.fix.text}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-3">
          <a
            href="#start"
            className="inline-flex items-center rounded-full bg-brass px-5 py-2.5 font-display text-[0.9375rem] font-semibold text-ink hover:brightness-105"
          >
            Book a demonstration
          </a>
          <a
            href="#platform"
            className="text-[0.875rem] font-semibold text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
          >
            See the platform
          </a>
        </div>
      </div>
    </div>
  );
}
