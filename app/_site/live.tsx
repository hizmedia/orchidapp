"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { STAGES } from "@/lib/app-demo";

/*
  Live pieces of the Orchid app for the platform cards. Each one copies a real
  screen or action from Orchid's web app (from our audit of it, never a live
  log-in) and runs on sample data: it plays by itself while in view and
  answers to taps and clicks. Visitors who ask for reduced motion see the
  finished state, and everything still responds to taps.
*/

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeCalm = (cb: () => void) => {
  const mq = window.matchMedia(REDUCE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** In view, and whether the visitor asked for reduced motion. */
function useLive<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  const calm = useSyncExternalStore(
    subscribeCalm,
    () => window.matchMedia(REDUCE).matches,
    () => false,
  );
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView, calm };
}

/** A light app screen inside a dark card. */
function Screen({
  title,
  meta,
  children,
  className = "",
}: {
  title: string;
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-2.5 rounded-2xl bg-paper p-3.5 text-ink sm:gap-3 sm:p-4 shadow-[0_24px_48px_-28px_rgb(0_0_0/0.6)] ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex min-w-0 items-center gap-2 text-[0.8125rem] font-semibold">
          <span
            aria-hidden
            className="size-2 shrink-0 rounded-full bg-orchid"
          />
          <span className="truncate">{title}</span>
        </span>
        {meta}
      </div>
      {children}
    </div>
  );
}

function Pill({
  tone = "mist",
  children,
}: {
  tone?: "mist" | "go" | "amber" | "stop";
  children: ReactNode;
}) {
  const tones = {
    mist: "bg-mist text-violet",
    go: "bg-go/10 text-go",
    amber: "bg-amber/15 text-[#8a5a00]",
    stop: "bg-stop/10 text-stop",
  };
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-semibold whitespace-nowrap ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

const Tick = () => (
  <svg
    aria-hidden
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const small =
  "rounded-full px-3 py-1.5 text-[0.8125rem] font-semibold transition-colors";

/* 1. The 13-stage case workflow, as on a case record. */
export function WorkflowLive() {
  const { ref, inView, calm } = useLive<HTMLDivElement>();
  const [cur, setCur] = useState(7);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!inView || calm || !auto) return;
    const t = setInterval(() => setCur((c) => (c + 1) % STAGES.length), 1700);
    return () => clearInterval(t);
  }, [inView, calm, auto]);
  const pick = (i: number) => {
    setAuto(false);
    setCur((i + STAGES.length) % STAGES.length);
  };
  return (
    <div ref={ref}>
      <Screen
        title="R v Carter · 161226/001"
        meta={
          <Pill>
            Stage {cur + 1} of {STAGES.length}
          </Pill>
        }
      >
        <ol className="grid grid-cols-13 gap-1" aria-label="Workflow stages">
          {STAGES.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => pick(i)}
                aria-label={`Stage ${i + 1}: ${s}`}
                aria-current={i === cur ? "step" : undefined}
                className={`block h-2.5 w-full rounded-full transition-colors duration-300 ${
                  i < cur
                    ? "bg-violet"
                    : i === cur
                      ? "bg-brass"
                      : "bg-hairline hover:bg-violet/30"
                }`}
              />
            </li>
          ))}
        </ol>
        <div
          key={cur}
          className="os-pop flex flex-col gap-1 rounded-xl bg-cream px-3 py-2.5"
        >
          <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-violet uppercase">
            Current stage
          </span>
          <span className="font-display text-[1.125rem] leading-tight font-semibold">
            {STAGES[cur]}
          </span>
          <span className="text-[12px] text-slate">
            Next: {STAGES[(cur + 1) % STAGES.length]}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12px] text-slate">Tap a stage to open it</span>
          <span className="flex gap-1.5">
            <button
              type="button"
              onClick={() => pick(cur - 1)}
              aria-label="Previous stage"
              className={`${small} border border-hairline hover:bg-mist`}
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => pick(cur + 1)}
              aria-label="Next stage"
              className={`${small} bg-ink text-white hover:bg-ink/85`}
            >
              ›
            </button>
          </span>
        </div>
      </Screen>
    </div>
  );
}

/* 2. An SQM and Lexcel file review ticking through. */
const CHECKS = [
  "Client care letter sent",
  "Conflict check recorded",
  "Funding decision on file",
  "Supervisor file review",
  "Risk assessment complete",
];
export function ComplianceLive() {
  const { ref, inView, calm } = useLive<HTMLDivElement>();
  const [done, setDone] = useState(0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (calm) {
      const t = setTimeout(() => setDone(CHECKS.length), 0);
      return () => clearTimeout(t);
    }
    const t = setInterval(
      () => setDone((d) => (d >= CHECKS.length ? d : d + 1)),
      650,
    );
    return () => clearInterval(t);
  }, [inView, calm, run]);
  const pct = Math.round((done / CHECKS.length) * 100);
  const ready = done >= CHECKS.length;
  return (
    <div ref={ref}>
      <Screen
        title="File review · R v Osei"
        meta={
          <Pill tone={ready ? "go" : "amber"}>
            {ready ? "SQM ready" : `${pct}%`}
          </Pill>
        }
      >
        <ul className="flex flex-col gap-1.5">
          {CHECKS.map((c, i) => (
            <li key={c} className="flex items-center gap-2.5 text-[0.875rem]">
              <span
                className={`inline-flex size-5 items-center justify-center rounded-full transition-colors duration-300 ${
                  i < done
                    ? "bg-go text-white"
                    : "border border-hairline text-transparent"
                }`}
              >
                <Tick />
              </span>
              <span className={i < done ? "" : "text-slate"}>{c}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-hairline">
            <span
              className="absolute inset-y-0 left-0 rounded-full bg-go transition-[width] duration-500"
              style={{ width: `${pct}%` }}
            />
          </span>
          <button
            type="button"
            onClick={() => {
              setDone(0);
              setRun((r) => r + 1);
            }}
            className={`${small} border border-hairline hover:bg-mist`}
          >
            Run again
          </button>
        </div>
      </Screen>
    </div>
  );
}

/* 3. AI governance: what the AI sees, and the solicitor's approval. */
const DRAFT: (string | { real: string; token: string })[] = [
  "The Crown says ",
  { real: "Jordan Carter", token: "[CLIENT]" },
  " struck ",
  { real: "Mr Lewis", token: "[WITNESS 1]" },
  " outside ",
  { real: "the Riverside Arms", token: "[PLACE]" },
  " at 22:40. Identification rests on one witness, at night.",
];
export function GovernanceLive() {
  const { ref, inView, calm } = useLive<HTMLDivElement>();
  const [masked, setMasked] = useState(false);
  const [auto, setAuto] = useState(true);
  const [approved, setApproved] = useState(false);
  useEffect(() => {
    if (!inView || calm || !auto) return;
    const t = setInterval(() => setMasked((m) => !m), 2400);
    return () => clearInterval(t);
  }, [inView, calm, auto]);
  return (
    <div ref={ref}>
      <Screen
        title="Brief to counsel · AI draft"
        meta={
          <Pill tone={approved ? "go" : "amber"}>
            {approved ? "Approved" : "Needs approval"}
          </Pill>
        }
      >
        <div
          role="group"
          aria-label="Whose view"
          className="grid grid-cols-2 rounded-full bg-cream p-1 text-[12px] font-semibold"
        >
          {[
            ["Your view", false],
            ["What the AI sees", true],
          ].map(([label, m]) => (
            <button
              key={String(label)}
              type="button"
              aria-pressed={masked === m}
              onClick={() => {
                setAuto(false);
                setMasked(m as boolean);
              }}
              className={`rounded-full py-1.5 transition-colors ${masked === m ? "bg-ink text-white" : "text-slate"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="text-[0.875rem] leading-6">
          {DRAFT.map((part, i) =>
            typeof part === "string" ? (
              <span key={i}>{part}</span>
            ) : (
              <span
                key={i}
                className={`rounded px-1 font-semibold transition-colors ${masked ? "bg-violet/15 font-mono text-[12px] text-violet" : "bg-brass/20"}`}
              >
                {masked ? part.token : part.real}
              </span>
            ),
          )}
        </p>
        {approved ? (
          <div className="os-pop flex items-center justify-between gap-2 rounded-xl bg-go/10 px-3 py-2 text-[12px] font-semibold text-go">
            <span className="flex items-center gap-1.5">
              <Tick /> Approved by A. Rahman · in the audit log
            </span>
            <button
              type="button"
              onClick={() => setApproved(false)}
              className="underline underline-offset-2"
            >
              Undo
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setApproved(true)}
              className={`${small} bg-ink text-white hover:bg-ink/85`}
            >
              Approve
            </button>
            <button
              type="button"
              onClick={() => {
                setAuto(false);
                setMasked(false);
              }}
              className={`${small} border border-hairline hover:bg-mist`}
            >
              Edit first
            </button>
          </div>
        )}
      </Screen>
    </div>
  );
}

/* 4. The client timeline: calls, WhatsApp, email, all on the case. */
type Msg = { k: string; t: string; w: string };
const MSGS: Msg[] = [
  { k: "AI call", t: "DSCC referral taken · Riverside", w: "21:40" },
  { k: "WhatsApp", t: "Client sent bail address", w: "09:02" },
  { k: "Email", t: "Client care letter sent", w: "Mon" },
];
export function CommsLive() {
  const { ref, inView, calm } = useLive<HTMLDivElement>();
  const [shown, setShown] = useState(0);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    if (!inView) return;
    if (calm) {
      const t = setTimeout(() => setShown(MSGS.length), 0);
      return () => clearTimeout(t);
    }
    const t = setInterval(
      () => setShown((n) => Math.min(MSGS.length, n + 1)),
      900,
    );
    return () => clearInterval(t);
  }, [inView, calm]);
  const rows: Msg[] = [
    ...(sent
      ? [{ k: "SMS", t: "Hearing reminder sent · 9 Jan", w: "now" }]
      : []),
    ...MSGS.slice(0, shown),
  ];
  return (
    <div ref={ref}>
      <Screen
        title="J. Carter · timeline"
        meta={<Pill>{rows.length} items</Pill>}
      >
        <ul className="flex min-h-[8.5rem] flex-col gap-2">
          {rows.map((r) => (
            <li
              key={r.t}
              className="os-pop flex items-center gap-2.5 border-b border-hairline pb-2 last:border-0 last:pb-0"
            >
              <span className="w-[4.75rem] shrink-0 rounded-full bg-mist px-2 py-0.5 text-center text-[11px] font-semibold text-violet">
                {r.k}
              </span>
              <span className="min-w-0 flex-1 truncate text-[0.8125rem] font-semibold">
                {r.t}
              </span>
              <span className="text-[11px] text-slate">{r.w}</span>
            </li>
          ))}
          {shown < MSGS.length && inView && !calm && (
            <li aria-hidden className="flex gap-1 px-1 py-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="size-1.5 animate-bounce rounded-full bg-violet/50"
                  style={{ animationDelay: `${i * 120}ms` }}
                />
              ))}
            </li>
          )}
        </ul>
        <button
          type="button"
          onClick={() => setSent((s) => !s)}
          className={`${small} w-fit ${sent ? "bg-go/10 text-go" : "bg-ink text-white hover:bg-ink/85"}`}
        >
          {sent ? "Reminder sent · undo" : "Send hearing reminder"}
        </button>
      </Screen>
    </div>
  );
}

/* 5. Document search across the bundle, with the AI's tags. */
const QUERIES: Record<string, [string, string, string][]> = {
  identification: [
    ["Witness statement, W2", "p. 14", "Statement"],
    ["MG5 case summary", "p. 3", "Summary"],
  ],
  interview: [
    ["Interview record (ROTI)", "p. 2", "Interview"],
    ["Custody record", "p. 6", "Custody"],
  ],
  "unused material": [
    ["MG6C schedule", "p. 7", "Disclosure"],
    ["CCTV viewing log", "p. 1", "Exhibit"],
  ],
};
const QKEYS = Object.keys(QUERIES);
export function DocsLive() {
  const { ref, inView, calm } = useLive<HTMLDivElement>();
  const [q, setQ] = useState(0);
  const [typed, setTyped] = useState(QKEYS[0].length);
  const [auto, setAuto] = useState(true);
  const word = QKEYS[q];
  useEffect(() => {
    if (!inView || calm) return;
    if (typed < word.length) {
      const t = setTimeout(() => setTyped((n) => n + 1), 55);
      return () => clearTimeout(t);
    }
    if (!auto) return;
    const t = setTimeout(() => {
      setQ((v) => (v + 1) % QKEYS.length);
      setTyped(0);
    }, 2600);
    return () => clearTimeout(t);
  }, [inView, calm, typed, word, auto]);
  const full = calm || typed >= word.length;
  return (
    <div ref={ref}>
      <Screen title="Search the bundle" meta={<Pill>412 pages</Pill>}>
        <span className="flex items-center gap-2 rounded-full border border-hairline bg-cream px-3 py-2 text-[0.875rem]">
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden
            className="shrink-0 text-slate"
          >
            <circle cx="7" cy="7" r="5" />
            <path d="m11 11 3.5 3.5" strokeLinecap="round" />
          </svg>
          <span>
            {calm ? word : word.slice(0, typed)}
            {!full && (
              <span className="ml-px inline-block h-4 w-px translate-y-0.5 animate-pulse bg-ink" />
            )}
          </span>
        </span>
        <ul className="flex min-h-[5.5rem] flex-col gap-1.5">
          {full &&
            QUERIES[word].map(([doc, page, tag]) => (
              <li
                key={doc}
                className="os-pop flex items-center gap-2 border-t border-hairline pt-1.5 text-[0.8125rem]"
              >
                <span className="min-w-0 flex-1 truncate font-semibold">
                  {doc}
                </span>
                <Pill>AI · {tag}</Pill>
                <span className="font-mono text-[11px] text-slate">{page}</span>
              </li>
            ))}
        </ul>
        <div className="flex flex-wrap gap-1.5">
          {QKEYS.map((k, i) => (
            <button
              key={k}
              type="button"
              aria-pressed={i === q}
              onClick={() => {
                setAuto(false);
                setQ(i);
                setTyped(calm ? k.length : 0);
              }}
              className={`rounded-full px-2.5 py-1 text-[12px] font-semibold transition-colors ${i === q ? "bg-ink text-white" : "bg-mist text-violet hover:bg-violet/20"}`}
            >
              {k}
            </button>
          ))}
        </div>
      </Screen>
    </div>
  );
}

/* 6. Roles and access, as on the Team screen. */
const PERMS: [string, boolean[]][] = [
  ["See every case in the firm", [true, false, false]],
  ["Approve AI drafts", [true, true, false]],
  ["Submit LAA claims", [true, true, false]],
  ["Take intakes on the phone", [true, true, true]],
];
const ROLES = ["Partner", "Solicitor", "Rep"];
export function AccessLive() {
  const { ref, inView, calm } = useLive<HTMLDivElement>();
  const [role, setRole] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!inView || calm || !auto) return;
    const t = setInterval(() => setRole((r) => (r + 1) % ROLES.length), 2200);
    return () => clearInterval(t);
  }, [inView, calm, auto]);
  return (
    <div ref={ref}>
      <Screen title="Team · access" meta={<Pill tone="go">UK hosted</Pill>}>
        <div
          role="group"
          aria-label="Role"
          className="grid grid-cols-3 rounded-full bg-cream p-1 text-[12px] font-semibold"
        >
          {ROLES.map((r, i) => (
            <button
              key={r}
              type="button"
              aria-pressed={i === role}
              onClick={() => {
                setAuto(false);
                setRole(i);
              }}
              className={`rounded-full py-1.5 transition-colors ${i === role ? "bg-ink text-white" : "text-slate"}`}
            >
              {r}
            </button>
          ))}
        </div>
        <ul className="flex flex-col gap-2">
          {PERMS.map(([label, on]) => (
            <li
              key={label}
              className="flex items-center justify-between gap-3 text-[0.8125rem]"
            >
              <span className={on[role] ? "font-semibold" : "text-slate"}>
                {label}
              </span>
              <span
                aria-label={on[role] ? "Allowed" : "Not allowed"}
                className={`relative h-5 w-9 shrink-0 rounded-full transition-colors duration-300 ${on[role] ? "bg-go" : "bg-hairline"}`}
              >
                <span
                  className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-[left] duration-300 ${on[role] ? "left-[1.125rem]" : "left-0.5"}`}
                />
              </span>
            </li>
          ))}
        </ul>
        <span className="text-[11px] text-slate">
          Your firm&apos;s data is kept apart from every other firm. Two-factor
          sign-in on.
        </span>
      </Screen>
    </div>
  );
}

/* 7. Building a claim for the SaBC bulk file. */
const STEPS: [string, string][] = [
  ["Time from the case file", "6.2 hrs"],
  ["Disbursements", "£84.00"],
  ["Fixed fee checked", "Matched"],
  ["Added to December bulk file", "19 claims"],
];
export function ClaimLive() {
  const { ref, inView, calm } = useLive<HTMLDivElement>();
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (calm) {
      const t = setTimeout(() => setStep(STEPS.length), 0);
      return () => clearTimeout(t);
    }
    const t = setInterval(
      () => setStep((s) => (s >= STEPS.length ? s : s + 1)),
      750,
    );
    return () => clearInterval(t);
  }, [inView, calm, run]);
  const ready = step >= STEPS.length;
  return (
    <div ref={ref}>
      <Screen
        title="SaBC claim · R v Osei"
        meta={
          <Pill tone={ready ? "go" : "amber"}>
            {ready ? "Ready for the LAA" : "Building"}
          </Pill>
        }
      >
        <ul className="flex flex-col gap-1.5">
          {STEPS.map(([a, b], i) => (
            <li
              key={a}
              className={`flex items-center justify-between gap-3 border-t border-hairline pt-1.5 text-[0.8125rem] transition-opacity duration-300 first:border-0 first:pt-0 ${i < step ? "" : "opacity-35"}`}
            >
              <span className="flex items-center gap-2">
                <span
                  className={`inline-flex size-4 items-center justify-center rounded-full ${i < step ? "bg-go text-white" : "border border-hairline text-transparent"}`}
                >
                  <Tick />
                </span>
                {a}
              </span>
              <span className="font-semibold">{b}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-2">
          <span className="flex gap-1.5">
            <Pill>Stripe</Pill>
            <Pill>GoCardless</Pill>
          </span>
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setRun((r) => r + 1);
            }}
            className={`${small} bg-ink text-white hover:bg-ink/85`}
          >
            Build again
          </button>
        </div>
      </Screen>
    </div>
  );
}

/* 8. Voice dictation of an attendance note. */
const NOTE =
  "Attended client at Riverside custody suite 22:10. Advised on interview. Client gives a prepared statement. Bail address confirmed.".split(
    " ",
  );
export function DictationLive() {
  const { ref, inView, calm } = useLive<HTMLDivElement>();
  const [rec, setRec] = useState(false);
  const [words, setWords] = useState(0);
  const [started, setStarted] = useState(false);
  // Start once by itself when first seen.
  useEffect(() => {
    if (!inView || started || calm) return;
    const t = setTimeout(() => {
      setStarted(true);
      setRec(true);
    }, 500);
    return () => clearTimeout(t);
  }, [inView, started, calm]);
  useEffect(() => {
    if (!rec) return;
    const t = setInterval(
      () => setWords((w) => Math.min(NOTE.length, w + 1)),
      230,
    );
    return () => clearInterval(t);
  }, [rec]);
  // Stop by itself at the end of the note.
  useEffect(() => {
    if (!rec || words < NOTE.length) return;
    const t = setTimeout(() => setRec(false), 400);
    return () => clearTimeout(t);
  }, [rec, words]);
  const shownWords = calm && !started ? NOTE.length : words;
  const done = shownWords >= NOTE.length && !rec;
  const secs = Math.round(shownWords * 0.6);
  return (
    <div ref={ref}>
      <Screen
        title="Attendance note · R v Carter"
        meta={
          rec ? (
            <Pill tone="stop">
              <span className="size-1.5 animate-pulse rounded-full bg-stop" />{" "}
              00:{String(secs).padStart(2, "0")}
            </Pill>
          ) : (
            <Pill tone={done ? "go" : "mist"}>
              {done ? "Transcribed" : "Ready"}
            </Pill>
          )
        }
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setStarted(true);
              if (rec) setRec(false);
              else {
                setWords(0);
                setRec(true);
              }
            }}
            aria-pressed={rec}
            aria-label={rec ? "Stop dictation" : "Start dictation"}
            className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full text-white transition-colors ${rec ? "bg-stop" : "bg-ink hover:bg-ink/85"}`}
          >
            {rec ? (
              <span className="size-3.5 rounded-sm bg-white" />
            ) : (
              <svg
                aria-hidden
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <rect x="9" y="3" width="6" height="11" rx="3" />
                <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
              </svg>
            )}
          </button>
          <span
            aria-hidden
            className={`flex h-8 flex-1 items-center gap-1 ${rec ? "os-wave" : ""}`}
          >
            {[
              0.5, 0.9, 0.6, 1, 0.7, 0.4, 0.8, 0.55, 0.95, 0.6, 0.45, 0.85, 0.6,
              0.75,
            ].map((h, i) => (
              <span
                key={i}
                className={`w-1.5 rounded-full transition-colors ${rec ? "bg-orchid" : "bg-hairline"}`}
                style={{ height: `${h * 100}%`, animationDelay: `${i * 80}ms` }}
              />
            ))}
          </span>
        </div>
        <p className="min-h-[3.25rem] rounded-xl bg-cream px-3 py-2 text-[0.8125rem] leading-5">
          {NOTE.slice(0, shownWords).join(" ")}
          {rec && (
            <span className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-ink" />
          )}
          {shownWords === 0 && !rec && (
            <span className="text-slate">Tap the microphone and speak.</span>
          )}
        </p>
        <div className="flex flex-wrap gap-1.5">
          <Pill tone={done ? "go" : "mist"}>
            Time recorded {done ? "0.2 hrs" : "…"}
          </Pill>
          <Pill tone={done ? "amber" : "mist"}>
            Solicitor review {done ? "waiting" : "…"}
          </Pill>
        </div>
      </Screen>
    </div>
  );
}

/* 9. The partner dashboard: voice agent, callback timer, cases by phase. */
const PHASES: [string, number][] = [
  ["Police station", 14],
  ["Matter intake", 9],
  ["Evidence and analysis", 8],
  ["Advocacy preparation", 6],
  ["Compliance and billing", 4],
];
const FUNDING: [string, number][] = [
  ["Legal aid", 92],
  ["Private", 8],
];
export function DashboardLive() {
  const { ref, inView, calm } = useLive<HTMLDivElement>();
  const [agent, setAgent] = useState(true);
  const [left, setLeft] = useState(38 * 60);
  const [tab, setTab] = useState<"phase" | "funding">("phase");
  useEffect(() => {
    if (!inView || calm) return;
    const t = setInterval(
      () => setLeft((s) => (s > 0 ? s - 1 : 45 * 60)),
      1000,
    );
    return () => clearInterval(t);
  }, [inView, calm]);
  const rows = tab === "phase" ? PHASES : FUNDING;
  const max = Math.max(...rows.map(([, v]) => v));
  const grow = inView || calm;
  return (
    <div ref={ref}>
      <Screen title="Dashboard" meta={<Pill>Sample</Pill>}>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            role="switch"
            aria-checked={agent}
            onClick={() => setAgent((a) => !a)}
            className="flex flex-col items-start gap-1.5 rounded-xl bg-cream px-3 py-2 text-left"
          >
            <span className="text-[11px] text-slate">AI voice agent</span>
            <span className="flex w-full items-center justify-between gap-2">
              <span className="text-[0.8125rem] font-semibold">
                {agent ? "On" : "Off"}
              </span>
              <span
                className={`relative h-5 w-9 shrink-0 rounded-full transition-colors duration-300 ${agent ? "bg-go" : "bg-hairline"}`}
              >
                <span
                  className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-[left] duration-300 ${agent ? "left-[1.125rem]" : "left-0.5"}`}
                />
              </span>
            </span>
          </button>
          <div className="flex flex-col gap-1 rounded-xl bg-ink px-3 py-2 text-white">
            <span className="text-[11px] text-white/60">
              Callback · J. Carter
            </span>
            <span className="font-mono text-[1.125rem] leading-none font-semibold text-brass tabular-nums">
              {String(Math.floor(left / 60)).padStart(2, "0")}:
              {String(left % 60).padStart(2, "0")}
            </span>
          </div>
        </div>
        <div role="group" aria-label="Chart" className="flex gap-1.5">
          {(
            [
              ["phase", "Cases by phase"],
              ["funding", "Funding"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              aria-pressed={tab === k}
              onClick={() => setTab(k)}
              className={`rounded-full px-2.5 py-1 text-[12px] font-semibold transition-colors ${tab === k ? "bg-ink text-white" : "bg-mist text-violet"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <ul key={tab} className="flex flex-col gap-1.5">
          {rows.map(([label, v]) => (
            <li
              key={label}
              className="grid grid-cols-[7.5rem_1fr_2rem] items-center gap-2 text-[12px]"
            >
              <span className="truncate text-slate">{label}</span>
              <span className="h-1.5 overflow-hidden rounded-full bg-hairline">
                <span
                  className="block h-full rounded-full bg-violet transition-[width] duration-700 ease-out"
                  style={{ width: grow ? `${(v / max) * 100}%` : "0%" }}
                />
              </span>
              <span className="text-right font-semibold tabular-nums">
                {tab === "funding" ? `${v}%` : v}
              </span>
            </li>
          ))}
        </ul>
      </Screen>
    </div>
  );
}
