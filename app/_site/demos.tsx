"use client";

import { useState } from "react";

/*
 * The interactive pieces of the orchidcrm.ai concept. Each one shows the product doing
 * its job on a sample matter, and only moves when someone taps it. Every name, matter
 * and figure here is made up.
 */

// Workflow -------------------------------------------------------------------------

const PHASES = [
  {
    id: "intake",
    label: "Matter intake",
    summary: "Open, fund and confirm the case from the point of charge.",
    stages: [
      { n: 1, title: "Client details at point of charge", status: "Taken on mobile", tone: "go" },
      { n: 2, title: "Legal aid application", status: "Declaration e-signed", tone: "go" },
      { n: 3, title: "Legal aid letter", status: "Sent 09:14", tone: "go" },
      { n: 4, title: "LAA submission and URN", status: "URN recorded", tone: "go" },
    ],
  },
  {
    id: "evidence",
    label: "Evidence and analysis",
    summary: "Bring in disclosure and build a picture you can defend.",
    stages: [
      { n: 5, title: "CCDCS download", status: "214 pages in", tone: "go" },
      { n: 6, title: "AI case summary", status: "12 sources linked", tone: "go" },
      { n: 7, title: "Disclosure review", status: "3 items chased", tone: "amber" },
    ],
  },
  {
    id: "advocacy",
    label: "Advocacy preparation",
    summary: "Brief counsel, draft the defence statement and hold the diary.",
    stages: [
      { n: 8, title: "Brief to counsel", status: "Awaiting approval", tone: "amber" },
      { n: 9, title: "Defence statement", status: "Due in 9 days", tone: "plain" },
      { n: 10, title: "Court dates and deadlines", status: "In your calendar", tone: "plain" },
    ],
  },
  {
    id: "billing",
    label: "Compliance and billing",
    summary: "Close the file with audit-ready records and a clean claim.",
    stages: [
      { n: 11, title: "Correspondence", status: "23 letters logged", tone: "plain" },
      { n: 12, title: "SQM and Lexcel checks", status: "File review booked", tone: "plain" },
      { n: 13, title: "Billing and LAA claim", status: "Not started", tone: "plain" },
    ],
  },
] as const;

const TONE: Record<string, string> = {
  go: "bg-go/10 text-go",
  amber: "bg-amber/12 text-[#8a5d0e]",
  plain: "bg-cream text-slate",
};

export function WorkflowExplorer() {
  const [active, setActive] = useState(1);
  const phase = PHASES[active];
  // The sample matter is part way through stage 8.
  const current = 8;

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.4fr] lg:gap-10">
      <div role="tablist" aria-label="Workflow phases" className="flex flex-col gap-2">
        {PHASES.map((p, i) => {
          const on = i === active;
          return (
            <button
              key={p.id}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls="workflow-panel"
              onClick={() => setActive(i)}
              className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors sm:p-5 ${
                on ? "border-ink bg-ink text-white shadow-[0_24px_48px_-28px_rgb(11_24_55/0.7)]" : "border-hairline bg-paper hover:border-orchid"
              }`}
            >
              <span
                className={`mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full font-mono text-[12px] font-semibold ${
                  on ? "bg-brass text-ink" : "bg-mist text-violet"
                }`}
              >
                {String(p.stages[0].n).padStart(2, "0")}
              </span>
              <span className="flex flex-col gap-1">
                <span className="font-display text-[1.0625rem] font-semibold">{p.label}</span>
                <span className={`text-[0.9375rem] leading-6 ${on ? "text-white/70" : "text-slate"}`}>{p.summary}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* The sample matter, light like a real screen. */}
      <div id="workflow-panel" role="tabpanel" className="overflow-hidden rounded-[1.5rem] border border-hairline bg-paper shadow-[0_40px_80px_-48px_rgb(11_24_55/0.55)]">
        <div className="flex items-center justify-between gap-3 border-b border-hairline bg-cream px-5 py-4 sm:px-6">
          <div className="flex flex-col">
            <span className="font-display text-[1.125rem] font-semibold">R v Okafor</span>
            <span className="text-[13px] text-slate">Sample matter · Crown Court · Legal aid</span>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-go/10 px-3 py-1 text-[13px] font-semibold text-go">
            <span aria-hidden className="size-1.5 rounded-full bg-go" /> On track
          </span>
        </div>

        <div className="flex flex-col gap-6 p-5 sm:p-6">
          {/* Twelve stages, with this phase's three lit. */}
          <div>
            <div className="mb-2 flex justify-between text-[12px] font-semibold text-slate">
              <span>Point of charge</span>
              <span>Final claim</span>
            </div>
            <ol className="grid grid-cols-13 gap-1" aria-label={`Stages ${phase.stages[0].n} to ${phase.stages[phase.stages.length - 1].n} shown`}>
              {Array.from({ length: 13 }, (_, i) => i + 1).map((n) => {
                const inPhase = phase.stages.some((s) => s.n === n);
                const done = n < current;
                return (
                  <li key={n} className="flex flex-col items-center gap-1.5">
                    <span
                      className={`h-2 w-full rounded-full transition-colors duration-300 ${
                        inPhase ? (done ? "bg-violet" : n === current ? "bg-brass" : "bg-orchid-soft") : done ? "bg-violet/25" : "bg-hairline"
                      }`}
                    />
                    <span className={`font-mono text-[10px] ${inPhase ? "font-bold text-ink" : "text-slate/70"}`}>{n}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          <ul key={phase.id} className="flex flex-col gap-2.5">
            {phase.stages.map((s, i) => (
              <li
                key={s.n}
                className="os-pop flex items-center gap-4 rounded-xl border border-hairline px-4 py-3.5"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <span className="font-mono text-[12px] text-slate">Stage {String(s.n).padStart(2, "0")}</span>
                <span className="flex-1 font-semibold">{s.title}</span>
                <span className={`rounded-full px-2.5 py-1 text-[12px] font-semibold whitespace-nowrap ${TONE[s.tone]}`}>{s.status}</span>
              </li>
            ))}
          </ul>

          <p className="text-[13px] text-slate">
            Every stage is logged against the matter, so the file shows who did what, and when.
          </p>
        </div>
      </div>
    </div>
  );
}

// AI drafting with approval --------------------------------------------------------

type Decision = "waiting" | "approved" | "returned";

export function AiApprovalDemo() {
  const [decision, setDecision] = useState<Decision>("waiting");

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-paper p-4 text-ink sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="flex flex-col">
          <span className="font-semibold">Brief to counsel</span>
          <span className="text-[13px] text-slate">R v Okafor · AI draft, version 1</span>
        </span>
        <span
          key={decision}
          className={`os-pop rounded-full px-3 py-1 text-[12px] font-semibold ${
            decision === "approved" ? "bg-go/10 text-go" : decision === "returned" ? "bg-mist text-violet" : "bg-amber/12 text-[#8a5d0e]"
          }`}
        >
          {decision === "approved" ? "Approved" : decision === "returned" ? "Back with the drafter" : "Needs your approval"}
        </span>
      </div>

      <div className="rounded-xl border border-hairline bg-cream p-4 text-[0.9375rem] leading-7">
        <p className="mb-1 text-[12px] font-semibold tracking-[0.08em] text-slate uppercase">Summary of the prosecution case</p>
        <p>
          The Crown relies on one identification, made at night from roughly 30 metres
          <Ref n={1} />. No CCTV has been served
          <Ref n={2} />, and the first account was given after a delay of four hours
          <Ref n={3} />.
        </p>
      </div>

      <ul className="flex flex-wrap gap-2 text-[12px] font-semibold">
        {["4 sources in the bundle", "Written to the firm's template", "Not sent until approved"].map((t) => (
          <li key={t} className="rounded-full bg-mist px-3 py-1 text-violet">
            {t}
          </li>
        ))}
      </ul>

      {decision === "waiting" ? (
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => setDecision("approved")}
            className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-ink px-5 font-display text-[0.9375rem] font-semibold text-white hover:bg-ink-2"
          >
            Approve and send to counsel
          </button>
          <button
            type="button"
            onClick={() => setDecision("returned")}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-hairline px-5 font-display text-[0.9375rem] font-semibold hover:border-ink"
          >
            Send back with notes
          </button>
        </div>
      ) : (
        <div className="os-pop flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline px-4 py-3" aria-live="polite">
          <span className="text-[0.9375rem]">
            {decision === "approved" ? "Approved by A. Rahman at 10:42." : "Returned with notes at 10:42."}{" "}
            <span className="text-slate">Logged in the AI use register.</span>
          </span>
          <button type="button" onClick={() => setDecision("waiting")} className="text-[13px] font-semibold text-violet underline underline-offset-4">
            Try again
          </button>
        </div>
      )}
    </div>
  );
}

function Ref({ n }: { n: number }) {
  return (
    <sup className="ml-0.5 inline-flex size-4 items-center justify-center rounded-full bg-orchid-soft align-super font-mono text-[9px] font-bold text-ink">
      {n}
    </sup>
  );
}

// Compliance ------------------------------------------------------------------------

const RAG = {
  red: {
    label: "Red",
    count: 2,
    dot: "bg-stop",
    items: [
      ["Supervision overdue", "R v Hughes · 6 days"],
      ["Client care letter unsigned", "R v Patel · 9 days"],
    ],
  },
  amber: {
    label: "Amber",
    count: 4,
    dot: "bg-amber",
    items: [
      ["AI draft waiting over 48 hours", "R v Okafor"],
      ["File reviews due this week", "3 files"],
      ["Undertaking due", "Friday"],
    ],
  },
  green: {
    label: "Green",
    count: 38,
    dot: "bg-go",
    items: [
      ["Conflict checks", "Every open matter"],
      ["Complaints log", "Up to date"],
      ["AI use register", "Complete"],
    ],
  },
} as const;

type Rag = keyof typeof RAG;

export function ComplianceDemo() {
  const [rag, setRag] = useState<Rag>("red");
  const [exported, setExported] = useState(false);
  const view = RAG[rag];

  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-paper p-4 text-ink">
      <div role="tablist" aria-label="Compliance status" className="grid grid-cols-3 gap-2">
        {(Object.keys(RAG) as Rag[]).map((key) => {
          const on = key === rag;
          return (
            <button
              key={key}
              role="tab"
              type="button"
              aria-selected={on}
              onClick={() => setRag(key)}
              className={`flex flex-col items-start gap-1 rounded-xl border px-3 py-2.5 text-left transition-colors ${on ? "border-ink bg-cream" : "border-hairline hover:border-orchid"}`}
            >
              <span className="flex items-center gap-1.5 text-[12px] font-semibold text-slate">
                <span aria-hidden className={`size-2 rounded-full ${RAG[key].dot}`} />
                {RAG[key].label}
              </span>
              <span className="font-display text-[1.5rem] leading-none font-semibold">{RAG[key].count}</span>
            </button>
          );
        })}
      </div>
      <ul key={rag} className="flex min-h-[8.5rem] flex-col">
        {view.items.map(([title, meta], i) => (
          <li key={title} className="os-pop flex flex-col gap-0.5 border-t border-hairline py-2.5 text-[0.875rem]" style={{ animationDelay: `${i * 60}ms` }}>
            <span className="font-semibold">{title}</span>
            <span className="text-slate">{meta}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setExported(true)}
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-hairline font-display text-[0.9375rem] font-semibold hover:border-ink"
      >
        {exported ? "Auditor pack ready: 44 checks" : "Export the auditor pack"}
      </button>
    </div>
  );
}
