import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import RevealObserver from "@/components/RevealObserver";
import { pageMeta } from "@/lib/meta";
import ChallengeScroller from "./_site/ChallengeScroller";
import FirmDashboard from "./_site/FirmDashboard";
import {
  AccessLive,
  ClaimLive,
  CommsLive,
  ComplianceLive,
  DashboardLive,
  DictationLive,
  DocsLive,
  GovernanceLive,
  WorkflowLive,
} from "./_site/live";
import "./_site/site.css";

/*
 * The front page of the pitch: a concept for a new orchidcrm.ai. The look takes Drawn's
 * front page as its reference (a navy hero on a grid with product cards around the heading,
 * dark product tiles, a curved closing call to action), in Orchid's own navy, orchid and gold.
 * The sections and the words are Orchid's own, from the live orchidcrm.ai, in the same order.
 * Two changes: the workflow is 13 stages (the live site says 12), and the logo strip and
 * testimonial are marked "to confirm" until Orchid confirms them. Product screens use sample data.
 */

export const metadata = pageMeta({
  title: "Orchid AI: CRM and audit for UK criminal law firms",
  description:
    "Orchid AI is the all-in-one platform for criminal case management, CRM, compliance and audit. AI does the heavy lifting. You stay in control. A website concept by Hizmedia.",
  path: "/",
});

const DEMO_HREF = "#start";

const FAQS = [
  {
    q: "How do we ensure our AI is authentic and protected and does not leak client information?",
    a: "Orchid AI is not a generic AI chatbot. We are building a specialist Vertical AI platform trained using legal expertise and governed by a Human-in-the-Loop review process. Client data remains secure, confidential, and is never used to train public AI models. This approach combines AI efficiency with professional accuracy and trust.",
  },
  {
    q: "Is Orchid AI suitable for firms of all sizes?",
    a: "Orchid AI is designed around real UK criminal practice, legal aid and private matters. Role-based access covers everyone from super admins and senior solicitors to paralegals and accounts, so the platform fits the way your firm is set up.",
  },
  {
    q: "How does Orchid handle AI governance and data protection?",
    a: "Client data is pseudonymised before every AI call. Every output requires human approval and is recorded in an AI use register with a full audit trail.",
  },
  {
    q: "Can Orchid integrate with our existing tools?",
    a: "Orchid brings email, SMS and WhatsApp into one client timeline, handles LAA claims via CWA and CCMS, and takes payments through Stripe, GoCardless and BACS.",
  },
  {
    q: "Is the platform aligned with SQM and Lexcel?",
    a: "Compliance is built in. You get supervision tracking, an AI use register, a Red, Amber, Green status dashboard and a one-click auditor export pack.",
  },
  {
    q: "What does implementation typically look like?",
    a: "Five steps: discovery and alignment, secure onboarding, a pilot deployment with a partner-led team, training and adoption by role, then continuous optimisation with quarterly reviews.",
  },
  {
    q: "Where is our data hosted?",
    a: "Orchid AI is UK hosted by preference, with multi-tenant data isolation, AES-256 encryption at rest and TLS 1.3 in transit.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://orchidcrm.ai/#organization",
      name: "Orchid AI Ltd",
      url: "https://orchidcrm.ai/",
      logo: "https://orchidcrm.ai/orchid-logo.png",
      email: "info@orchidcrm.ai",
      areaServed: "GB",
    },
    {
      "@type": "SoftwareApplication",
      name: "Orchid AI",
      applicationCategory: "BusinessApplication",
      applicationSubCategory:
        "Criminal case management, CRM, compliance and audit",
      operatingSystem: "Web",
      audience: {
        "@type": "BusinessAudience",
        audienceType: "UK criminal law firms",
      },
      publisher: { "@id": "https://orchidcrm.ai/#organization" },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** The four things the live site says Orchid stands on, each with a plain line icon. */
const PILLARS = [
  {
    title: "UK criminal law",
    text: "Purpose-built for criminal practices",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3v18M7 21h10M5 7h14" />
        <path d="m5 7-3 7a3 3 0 0 0 6 0L5 7ZM19 7l-3 7a3 3 0 0 0 6 0l-3-7Z" />
      </svg>
    ),
  },
  {
    title: "SQM & Lexcel",
    text: "Compliance woven into workflow",
    icon: (
      <svg {...iconProps}>
        <path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.3 7.5 9.5 4.3-1.2 7.5-5 7.5-9.5V6L12 3Z" />
        <path d="m8.8 12 2.2 2.2 4.2-4.4" />
      </svg>
    ),
  },
  {
    title: "Audit-ready",
    text: "Evidence trails by default",
    icon: (
      <svg {...iconProps}>
        <path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1Z" />
        <path d="M16 5h2a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h2" />
        <path d="M9 12h6M9 16h4" />
      </svg>
    ),
  },
  {
    title: "Human-in-the-loop",
    text: "Professionals stay in control",
    icon: (
      <svg {...iconProps}>
        <circle cx="10" cy="8" r="3.5" />
        <path d="M3.5 20a6.5 6.5 0 0 1 11-4.7" />
        <path d="m15 18 2 2 4-4.2" />
      </svg>
    ),
  },
];

/** The nine platform cards: Orchid's own titles and words, a live piece of the app, and a call to action each. */
const PLATFORM = [
  {
    eyebrow: "Core platform",
    title: "End-to-End Workflow",
    body: "A fully integrated 13-stage criminal case workflow from instruction through outcome, with every handoff auditable.",
    cta: "Walk through the 13 stages",
    Live: WorkflowLive,
  },
  {
    eyebrow: "Regulatory",
    title: "Compliance by Design",
    body: "SQM and Lexcel aligned workflows with audit-ready reporting built into daily operations, not bolted on.",
    cta: "See a file review",
    Live: ComplianceLive,
  },
  {
    eyebrow: "Trust & safety",
    title: "AI Governance",
    body: "Pseudonymisation, human approval gates, and full audit logging so innovation never compromises accountability.",
    cta: "See AI approval at work",
    Live: GovernanceLive,
  },
  {
    eyebrow: "Client engagement",
    title: "CRM & Communications",
    body: "Integrated WhatsApp, SMS, and correspondence management tied directly to case records.",
    cta: "See the client timeline",
    Live: CommsLive,
  },
  {
    eyebrow: "AI-powered",
    title: "Document Intelligence",
    body: "RAG-powered search and AI-assisted document analysis across matter files, disclosure, and correspondence.",
    cta: "Search a sample bundle",
    Live: DocsLive,
  },
  {
    eyebrow: "Infrastructure",
    title: "Secure Multi-Tenant SaaS",
    body: "Enterprise-grade security with isolated firm environments, role-based access, and UK data residency options.",
    cta: "Talk through security",
    Live: AccessLive,
  },
  {
    eyebrow: "Finance",
    title: "Billing & Payments",
    body: "LAA billing workflows with Stripe and GoCardless integration: accurate, timely, and defensible.",
    cta: "See a claim built",
    Live: ClaimLive,
  },
  {
    eyebrow: "Productivity",
    title: "Voice Dictation",
    body: "Attendance notes and time recording through AI-assisted dictation with solicitor review built in.",
    cta: "Try dictation in a demo",
    Live: DictationLive,
  },
  {
    eyebrow: "Insights",
    title: "Management Dashboards",
    body: "Real-time operational, financial, and compliance analytics for partners and practice managers.",
    cta: "See the partner dashboard",
    Live: DashboardLive,
  },
];

const pill =
  "inline-flex items-center justify-center rounded-full font-display font-semibold transition-colors";
const gridLines =
  "bg-[linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.06)_1px,transparent_1px)] bg-[size:56px_56px]";
const softText =
  "bg-[linear-gradient(90deg,#f3edf6,#cdb5de)] bg-clip-text text-transparent";

export default function OrchidSite() {
  return (
    <div id="top" className="os-root flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <ConceptBar />
      <SiteHeader />

      <main className="flex flex-1 flex-col">
        {/* Hero: navy, on a faint grid, curved at the foot. The product sits around the heading on wide screens. */}
        <div className="-mt-20 bg-cream">
          <section className="relative overflow-hidden rounded-b-[50%_2.5rem] bg-ink pt-36 text-white sm:rounded-b-[50%_5rem] sm:pt-40 xl:flex xl:min-h-[52rem] xl:items-center xl:pt-24">
            <div
              aria-hidden
              className={`os-in-fade absolute inset-0 ${gridLines} [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent)]`}
            />
            <div
              aria-hidden
              className="os-in-fade absolute top-0 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 -translate-y-1/3 bg-[radial-gradient(closest-side,rgb(155_127_184/0.45),transparent)] [--d:200ms]"
            />
            <HeroScene />
            <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-7 px-5 text-center">
              <div
                aria-hidden
                className="absolute inset-x-0 -inset-y-16 -z-10 hidden bg-[radial-gradient(closest-side,#0b1837_58%,transparent)] xl:block"
              />
              <a
                href="#now-live"
                className="os-in inline-flex min-h-9 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-[0.875rem] font-semibold text-white/90 hover:bg-white/10"
              >
                <span
                  aria-hidden
                  className="size-2 rounded-full bg-[#5fc79c]"
                />
                Now live · UK criminal law firms
                <span aria-hidden>→</span>
              </a>
              <h1 className="os-in max-w-4xl font-display text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance [--d:60ms] sm:text-6xl lg:text-[4.25rem]">
                Run every case, from police station{" "}
                <span className={softText}>to Crown Court.</span>
              </h1>
              <p className="os-in max-w-2xl text-white/75 [--d:300ms] sm:text-lg sm:leading-8">
                Orchid AI is the all-in-one platform for criminal case
                management, CRM, compliance and audit. AI does the heavy
                lifting. You stay in control.
              </p>
              <div className="os-in flex w-full flex-col justify-center gap-3 [--d:420ms] sm:w-auto sm:flex-row">
                <a
                  href={DEMO_HREF}
                  className={`${pill} min-h-12 bg-brass px-7 text-ink hover:bg-brass-soft`}
                >
                  Book a demonstration
                </a>
                <a
                  href="#platform"
                  className={`${pill} min-h-12 border border-white/20 bg-white/5 px-7 text-white hover:bg-white/10`}
                >
                  Explore the platform
                </a>
              </div>
              <ul className="os-in flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.875rem] text-white/70 [--d:520ms]">
                {[
                  "SQM and Lexcel aligned",
                  "UK hosted",
                  "Human approval on every AI output",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="text-orchid-soft" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <HeroStack />
          </section>
        </div>

        {/* Now live: the launch, the four things Orchid stands on, its compliance and who uses it, in one section. */}
        <section
          id="now-live"
          aria-labelledby="now-live-heading"
          className="scroll-mt-24 border-b border-hairline bg-cream"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-7 px-5 pt-12 sm:pt-14">
            <div className="os-reveal flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div className="flex flex-col items-start gap-3">
                <p className="inline-flex items-center gap-2 rounded-full bg-go/10 px-3 py-1 text-[0.8125rem] font-semibold text-go">
                  <span aria-hidden className="relative flex size-2">
                    <span className="absolute inset-0 animate-ping rounded-full bg-go/60 motion-reduce:hidden" />
                    <span className="relative size-2 rounded-full bg-go" />
                  </span>
                  Now live
                </p>
                <h2
                  id="now-live-heading"
                  className="font-display text-[1.625rem] leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-[2rem]"
                >
                  Onboarding selected UK criminal law firms
                </h2>
              </div>
              <p className="max-w-md text-[0.9375rem] text-slate lg:pb-1 lg:text-right">
                Following a successful launch in Birmingham on 1 September 2026,
                Orchid AI is now live and onboarding selected UK criminal law
                firms.
              </p>
            </div>

            <div className="os-reveal-late w-full overflow-hidden rounded-[1.75rem] border border-hairline bg-paper shadow-[0_32px_64px_-48px_rgb(11_24_55/0.45)]">
              <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
                {PILLARS.map(({ title, text, icon }, i) => (
                  <li
                    key={title}
                    className={`flex items-center gap-3.5 border-hairline px-5 py-4 sm:py-5 ${i > 0 ? "border-t sm:border-t-0" : ""} ${i % 2 ? "sm:border-l" : ""} ${
                      i > 1 ? "sm:border-t lg:border-t-0" : ""
                    } ${i === 2 ? "lg:border-l" : ""}`}
                  >
                    <span
                      aria-hidden
                      className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink text-brass"
                    >
                      {icon}
                    </span>
                    <span className="flex flex-col">
                      <span className="font-display text-[1.0625rem] font-semibold">
                        {title}
                      </span>
                      <span className="text-[0.875rem] text-slate">{text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              {/* Compliant by design: the panel's footer. */}
              <div
                id="compliance"
                className="flex scroll-mt-28 flex-col gap-3 border-t border-hairline bg-ink px-5 py-4 text-white sm:px-7 lg:flex-row lg:items-center lg:gap-6"
              >
                <p className="shrink-0 font-mono text-[12px] tracking-[0.14em] text-orchid-soft uppercase">
                  Compliant by design
                </p>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:ml-auto">
                  {[
                    "UK Hosted",
                    "GDPR Compliant",
                    "ISO 27001 Aligned",
                    "UK DPA Ready",
                    "SQM & Lexcel",
                  ].map((t) => (
                    <li
                      key={t}
                      className="inline-flex items-center gap-2 text-[0.875rem] font-semibold"
                    >
                      <span
                        aria-hidden
                        className="inline-flex size-5 items-center justify-center rounded-full bg-brass text-ink"
                      >
                        <Check />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Who uses it, straight under the panel. */}
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 pt-7 pb-9 lg:flex-row lg:items-center lg:gap-8">
            <p className="flex shrink-0 flex-wrap items-center gap-2 text-[0.875rem] font-semibold text-slate">
              Trusted by leading UK criminal law practices <ToConfirm />
            </p>
            <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="marquee-track">
                {[0, 1].map((k) => (
                  <ul
                    key={k}
                    aria-hidden={k === 1}
                    className="flex shrink-0 items-center"
                  >
                    {[
                      "Crown Defence LLP",
                      "Meridian Criminal",
                      "Ashford & Co",
                      "Northgate Chambers",
                      "Sterling Legal",
                      "Harbour Street Law",
                    ].map((n) => (
                      <li
                        key={n}
                        className="mx-6 font-display text-[1.125rem] font-semibold tracking-[-0.02em] whitespace-nowrap text-ink/40"
                      >
                        {n}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* The challenge: pinned, the cards slide in from the right as the page scrolls. */}
        <ChallengeScroller
          intro={
            <div className="os-reveal flex flex-col items-start gap-3">
              <Eyebrow>The challenge</Eyebrow>
              <h2
                id="challenge-heading"
                className="font-display text-[1.75rem] leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-[2.5rem]"
              >
                Criminal law firms face daily pressure
              </h2>
              <p className="max-w-md text-[0.9375rem] text-slate sm:text-lg sm:leading-8 [@media(max-height:640px)]:hidden">
                Complex workflows, rising compliance burdens and disconnected
                tools. The risk sits with you.
              </p>
            </div>
          }
        />

        {/* The platform: nine dark cards on orchid mist. Each rises as the page scrolls and the next settles on top of it; each holds a live piece of the Orchid app and its own call to action. */}
        <section
          id="platform"
          aria-labelledby="platform-heading"
          className="relative scroll-mt-24 overflow-clip bg-mist"
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(rgb(155_127_184/0.28)_1.2px,transparent_1.2px)] bg-[size:22px_22px] [mask-image:linear-gradient(to_bottom,black_10%,transparent_75%)]"
          />
          <div
            aria-hidden
            className="absolute -top-48 -right-56 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(209_172_91/0.22),transparent)]"
          />
          <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-20 sm:gap-12 sm:py-24">
            <SectionIntro
              id="platform-heading"
              eyebrow="Platform"
              title="A comprehensive suite built for criminal law"
            >
              Nine integrated capabilities, each purpose-designed for UK
              criminal practices, from matter workflow through billing,
              compliance, and partner analytics.
            </SectionIntro>

            <ol className="flex flex-col gap-6 pb-4">
              {PLATFORM.map(({ eyebrow, title, body, cta, Live }, i) => (
                <StackCard
                  key={title}
                  index={i}
                  total={PLATFORM.length}
                  eyebrow={eyebrow}
                  title={title}
                  body={body}
                  cta={cta}
                >
                  <Live />
                </StackCard>
              ))}
            </ol>

            <div className="os-reveal flex flex-col items-center gap-4 text-center">
              <p className="font-display text-[1.125rem] font-semibold">
                All modules included.{" "}
                <span className="text-slate">
                  One platform, one audit trail, one source of truth for your
                  firm.
                </span>
              </p>
              <ul className="flex flex-wrap justify-center gap-2">
                {["SQM", "Lexcel", "LAA", "GDPR"].map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-hairline bg-paper px-3.5 py-1.5 font-mono text-[12px] font-semibold tracking-[0.1em] text-violet"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Dashboards: the real Orchid dashboard as it is today, then partner analytics, which aren't built yet. */}
        <section
          aria-labelledby="dashboards-heading"
          className="border-y border-hairline bg-cream"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-20 sm:gap-12 sm:py-24">
            <div className="os-reveal flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div className="flex flex-col items-start gap-3">
                <Eyebrow>Dashboards that drive decisions</Eyebrow>
                <h2
                  id="dashboards-heading"
                  className="font-display text-[1.875rem] leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-[2.75rem]"
                >
                  The whole firm at a glance
                </h2>
              </div>
              <p className="max-w-md text-slate sm:text-lg sm:leading-8">
                See Orchid&apos;s web dashboard at a desk and Orchid Field on a
                phone. The sample case counts and names are illustrative.
              </p>
            </div>

            <div className="os-reveal">
              <FirmDashboard />
            </div>

            {/* What doesn't exist yet, said plainly. */}
            <div className="os-reveal-late grid gap-6 rounded-[1.75rem] border border-dashed border-violet/40 bg-paper p-5 sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-10">
              <div className="flex flex-col items-start gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-violet/10 px-3 py-1 text-[0.8125rem] font-semibold text-violet">
                  <span
                    aria-hidden
                    className="size-1.5 rounded-full bg-violet"
                  />
                  Not built yet
                </span>
                <h3 className="font-display text-[1.5rem] leading-tight font-semibold tracking-[-0.02em] sm:text-[1.875rem]">
                  Partner analytics, coming next
                </h3>
                <p className="text-slate">
                  Billing, LAA collection and time to bill, in one view for
                  managing partners. It isn&apos;t in Orchid today. Firms who
                  join now help decide what goes in it.
                </p>
                <a
                  href="#start"
                  className="mt-1 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-display text-[0.9375rem] font-semibold text-white hover:bg-ink/85"
                >
                  Help shape it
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
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
              <ul
                className="grid gap-2.5 sm:grid-cols-3"
                aria-label="Planned figures"
              >
                {[
                  "Billed this month",
                  "LAA collection rate",
                  "Average time to bill",
                ].map((label) => (
                  <li
                    key={label}
                    className="flex flex-col gap-3 rounded-xl border border-dashed border-hairline bg-cream/60 p-4"
                  >
                    <span className="text-[12px] text-slate">{label}</span>
                    <span
                      aria-hidden
                      className="h-7 w-20 rounded bg-[repeating-linear-gradient(135deg,rgb(155_127_184/0.18)_0_6px,transparent_6px_12px)]"
                    />
                    <span className="font-mono text-[11px] tracking-[0.08em] text-violet uppercase">
                      Planned
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Why Orchid AI: a criminal case workflow, with the firm-wide capabilities around it. */}
        <section
          id="why"
          aria-labelledby="why-heading"
          className="relative scroll-mt-24 overflow-hidden bg-ink text-white"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-56 -right-48 size-[38rem] rounded-full bg-[radial-gradient(closest-side,rgb(155_127_184/0.24),transparent)]"
          />
          <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-20 sm:gap-12 sm:py-24">
            <div className="os-reveal grid gap-5 lg:grid-cols-[1fr_0.72fr] lg:items-end lg:gap-12">
              <div className="flex flex-col items-start gap-4">
                <Eyebrow dark>Why Orchid AI</Eyebrow>
                <h2
                  id="why-heading"
                  className="max-w-3xl font-display text-[2.25rem] leading-[1.05] font-semibold tracking-[-0.035em] text-balance sm:text-[3.5rem]"
                >
                  Criminal defence has its own rhythm.
                  <span className="text-orchid-soft"> Orchid is built around it.</span>
                </h2>
              </div>
              <p className="max-w-xl text-[0.9375rem] leading-7 text-white/70 sm:text-lg sm:leading-8">
                From the first client details to billing, keep the case journey,
                compliance work and AI assistance connected in one platform.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-[0.82fr_1.18fr]">
              <div className="os-reveal flex flex-col justify-between gap-10 overflow-hidden rounded-[1.75rem] bg-paper p-6 text-ink sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-violet uppercase">
                    One connected case journey
                  </span>
                  <span className="rounded-full bg-mist px-3 py-1 font-mono text-[11px] font-semibold text-violet">
                    UK criminal practice
                  </span>
                </div>
                <div>
                  <p className="font-display text-[6.5rem] leading-[0.82] font-semibold tracking-[-0.08em] sm:text-[8rem]">
                    13
                  </p>
                  <p className="mt-4 max-w-xs font-display text-[1.375rem] leading-tight font-semibold sm:text-[1.625rem]">
                    stages from client entry to billing
                  </p>
                </div>
                <div>
                  <div
                    aria-hidden
                    className="relative h-px bg-hairline"
                  >
                    <span className="absolute top-1/2 left-0 size-3 -translate-y-1/2 rounded-full border-[3px] border-violet bg-paper" />
                    <span className="absolute top-1/2 right-0 size-3 -translate-y-1/2 rounded-full border-[3px] border-brass bg-paper" />
                  </div>
                  <div className="mt-3 flex justify-between font-mono text-[10px] tracking-[0.08em] text-slate uppercase sm:text-[11px]">
                    <span>Client entry</span>
                    <span>Billing</span>
                  </div>
                </div>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {[
                  [
                    "Casework, not generic matters",
                    "A workflow shaped around UK criminal practice, legal aid and private cases.",
                  ],
                  [
                    "AI with a solicitor in control",
                    "Use AI to assist with summaries and drafts. Your team reviews and approves the work.",
                  ],
                  [
                    "Compliance in the day-to-day",
                    "SQM and Lexcel aligned processes keep supervision and audit evidence close to the work.",
                  ],
                  [
                    "A clearer view across the firm",
                    "See callbacks, case progress and work waiting for attention from one shared dashboard.",
                  ],
                ].map(([title, text], i) => (
                  <li
                    key={title}
                    className={`${i % 2 ? "os-reveal-late" : "os-reveal"} flex min-h-48 flex-col justify-between gap-6 rounded-2xl border border-white/12 bg-white/[0.045] p-5 sm:p-6`}
                  >
                    <span className="font-mono text-[11px] tracking-[0.12em] text-brass uppercase">
                      0{i + 1} / Why it matters
                    </span>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display text-[1.125rem] leading-snug font-semibold sm:text-[1.25rem]">
                        {title}
                      </h3>
                      <p className="text-[0.875rem] leading-6 text-white/65">
                        {text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="os-reveal flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-5 sm:flex-row sm:items-center">
              <p className="max-w-2xl text-[0.875rem] leading-6 text-white/60">
                Purpose-built for criminal defence teams, with AI as an assistant
                and people responsible for every decision.
              </p>
              <a
                href="#platform"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brass px-5 py-2.5 font-display text-sm font-semibold text-ink transition-colors hover:bg-brass-soft"
              >
                Explore the platform <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </section>

        {/* Implementation. */}
        <section
          id="process"
          aria-labelledby="process-heading"
          className="scroll-mt-24 bg-paper"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 py-20 sm:py-24">
            <SectionIntro
              id="process-heading"
              eyebrow="Implementation"
              title="A partnership approach to transformation"
            >
              We don&apos;t drop software and disappear. Every firm receives
              structured onboarding designed around criminal practice realities.
            </SectionIntro>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
              {/* Step one: where every firm starts, with the way in. */}
              <div className="os-reveal relative flex flex-col gap-4 overflow-hidden rounded-[1.75rem] bg-ink p-6 text-white sm:p-8 lg:sticky lg:top-28 lg:self-start">
                <div
                  aria-hidden
                  className="absolute -top-24 -right-24 size-64 rounded-full bg-orchid opacity-30 mix-blend-screen blur-3xl"
                />
                <span className="relative flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-brass font-mono text-[13px] font-semibold text-ink">
                    01
                  </span>
                  <span className="font-mono text-[12px] tracking-[0.12em] text-orchid-soft uppercase">
                    Where every firm starts
                  </span>
                </span>
                <h3 className="relative font-display text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] sm:text-[2.125rem]">
                  Discovery &amp; alignment
                </h3>
                <p className="relative text-white/75 sm:text-lg sm:leading-8">
                  We map your firm&apos;s workflows, compliance obligations, and
                  integration requirements.
                </p>
                <div className="relative mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="#start"
                    className="inline-flex items-center gap-2 rounded-full bg-brass px-5 py-3 font-display text-[1rem] font-semibold text-ink transition hover:brightness-105"
                  >
                    Book your discovery call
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
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                  <span className="text-[13px] text-white/60">
                    No commitment required.
                  </span>
                </div>
              </div>

              {/* Steps two to five, on one line. */}
              <ol className="relative flex flex-col">
                <span
                  aria-hidden
                  className="absolute top-5 bottom-5 left-5 w-px bg-hairline"
                />
                {[
                  [
                    "Secure onboarding",
                    "Dedicated environment provisioning, data migration planning, and role configuration.",
                  ],
                  [
                    "Pilot deployment",
                    "A controlled rollout with a partner-led team before firm-wide adoption.",
                  ],
                  [
                    "Training & adoption",
                    "Role-based training for fee earners, clerks, and compliance officers.",
                  ],
                  [
                    "Continuous optimisation",
                    "Quarterly reviews, regulatory updates, and roadmap access as your practice evolves.",
                  ],
                ].map(([title, text], i) => (
                  <li
                    key={title}
                    className={`${i % 2 ? "os-reveal-late" : "os-reveal"} relative flex gap-5 pb-8 last:pb-0`}
                  >
                    <span className="relative z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-paper font-mono text-[13px] font-semibold text-ink">
                      {String(i + 2).padStart(2, "0")}
                    </span>
                    <span className="flex flex-col gap-1.5 pt-1.5">
                      <h3 className="font-display text-[1.25rem] font-semibold">
                        {title}
                      </h3>
                      <p className="text-slate">{text}</p>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Phase 2 roadmap: a navy band, the grid behind it. */}
        <section
          aria-labelledby="roadmap-heading"
          className="relative overflow-clip bg-ink text-white"
        >
          <div
            aria-hidden
            className={`absolute inset-0 ${gridLines} [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,black,transparent)]`}
          />
          <div
            aria-hidden
            className="os-grain-light absolute inset-0 opacity-[0.05]"
          />
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-20 sm:py-24 lg:grid-cols-[1fr_1.2fr]">
            <div className="os-reveal flex flex-col gap-5">
              <Eyebrow dark>Phase 2 roadmap</Eyebrow>
              <h2
                id="roadmap-heading"
                className="font-display text-[2.25rem] leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-[3rem]"
              >
                Continuous innovation.{" "}
                <span className={softText}>Greater value.</span>
              </h2>
              <p className="text-white/75 sm:text-lg sm:leading-8">
                Orchid AI keeps growing with the firms it serves.
              </p>
              <a
                href={DEMO_HREF}
                className={`${pill} mt-2 min-h-12 w-fit bg-brass px-7 text-ink hover:bg-brass-soft`}
              >
                Book a demonstration
              </a>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                ["LAA CCMS API integration", null],
                ["DCS auto file pull", null],
                ["On-premise local LLM", null],
                ["Client portal and mobile app", "/app"],
                ["Xero and QuickBooks", null],
                ["Welsh language support", null],
              ].map(([title, href], i) => (
                <li
                  key={title}
                  className={`${i % 2 ? "os-reveal-late" : "os-reveal"} flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5`}
                >
                  <span className="flex items-center gap-3 font-display text-[1.0625rem] font-semibold">
                    <span
                      aria-hidden
                      className="font-mono text-[12px] font-normal text-orchid-soft"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {title}
                  </span>
                  {href && (
                    <Link
                      href={href}
                      className="shrink-0 rounded-full bg-brass px-3 py-1 text-[12px] font-semibold text-ink hover:bg-brass-soft"
                    >
                      Preview →
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Testimonials. */}
        <section aria-labelledby="testimonial-heading" className="bg-cream">
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-10 px-5 py-20 text-center sm:py-24">
            <div className="os-reveal flex flex-col items-center gap-4">
              <Eyebrow>Testimonials</Eyebrow>
              <h2
                id="testimonial-heading"
                className="font-display text-[2rem] leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-[2.5rem]"
              >
                Trusted by partners, compliance leads, and practice managers
              </h2>
            </div>
            <figure className="os-reveal-late flex flex-col items-center gap-7 rounded-[1.75rem] border border-hairline bg-paper px-6 py-10 shadow-[0_32px_64px_-48px_rgb(11_24_55/0.5)] sm:px-14">
              <span
                aria-hidden
                className="font-display text-[4rem] leading-[0.5] text-orchid"
              >
                &ldquo;
              </span>
              <blockquote className="font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.02em] text-balance sm:text-[1.75rem]">
                We evaluated six platforms. Orchid was the only one that
                understood criminal workflow complexity and regulatory depth
                from day one.
              </blockquote>
              <figcaption className="flex items-center gap-3 text-left">
                <span
                  aria-hidden
                  className="inline-flex size-11 items-center justify-center rounded-full bg-ink font-display font-semibold text-white"
                >
                  S
                </span>
                <span className="flex flex-col">
                  <span className="font-semibold">Sarah Whitfield</span>
                  <span className="text-[0.875rem] text-slate">
                    Managing Partner
                  </span>
                </span>
                <ToConfirm />
              </figcaption>
            </figure>
          </div>
        </section>

        {/* FAQ. */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="scroll-mt-24 border-t border-hairline bg-paper pb-16 sm:pb-24"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div className="os-reveal lg:sticky lg:top-28 lg:self-start">
              <Eyebrow>FAQ</Eyebrow>
              <h2
                id="faq-heading"
                className="mt-4 font-display text-[2rem] leading-tight font-semibold tracking-[-0.03em] sm:text-[2.5rem]"
              >
                Questions from firms like yours
              </h2>
              <p className="mt-4 text-slate">
                Can&apos;t find what you&apos;re looking for? Our team is ready
                to discuss your practice&apos;s specific requirements.
              </p>
              <a
                href="mailto:info@orchidcrm.ai"
                className="mt-4 inline-block font-semibold text-violet underline underline-offset-4"
              >
                info@orchidcrm.ai
              </a>
            </div>
            <div className="flex flex-col gap-3">
              {FAQS.map((f) => (
                <details
                  key={f.q}
                  className="os-reveal group rounded-2xl border border-hairline bg-paper transition-colors open:border-orchid/50 open:bg-cream"
                >
                  <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 px-5 py-4 font-display text-[1.0625rem] font-semibold">
                    {f.q}
                    <span
                      aria-hidden
                      className="os-faq-plus inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-mist text-violet transition-transform"
                    >
                      +
                    </span>
                  </summary>
                  <p className="px-5 pb-5 text-slate">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteClose />
      <RevealObserver />
    </div>
  );
}

// Chrome -----------------------------------------------------------------------------

/** A thin note above the site: this is a concept, and where the proposal is. */
function ConceptBar() {
  return (
    <div className="relative z-50 bg-[#060f24] text-white/75">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 py-2 text-center text-[0.8125rem]">
        <span>
          <b className="font-semibold text-brass">Concept</b> · A proposed new
          orchidcrm.ai by Hizmedia. Sample content only.
        </span>
        <span className="flex gap-4">
          <Link
            href="/proposal"
            className="font-semibold text-white underline underline-offset-4"
          >
            Read the proposal
          </Link>
          <Link
            href="/app"
            className="font-semibold text-white underline underline-offset-4"
          >
            See the app
          </Link>
        </span>
      </div>
    </div>
  );
}

function Wordmark({ size = 34 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      <Image
        src="/orchid/orchid-symbol.png"
        alt=""
        width={size}
        height={size}
        className="object-contain"
        style={{ width: size, height: size }}
      />
      <span className="font-display text-[1.1875rem] font-semibold tracking-[-0.02em]">
        Orchid AI
      </span>
    </span>
  );
}

const navLink =
  "hidden min-h-11 items-center rounded-full px-4 text-[0.875rem] font-semibold text-white/80 hover:bg-white/10 hover:text-white";

function SiteHeader() {
  return (
    <div className="sticky top-3 z-40 px-4 sm:top-4">
      <header className="relative mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-white/10 bg-ink/90 py-2 pr-2 pl-4 text-white shadow-[0_12px_32px_-16px_rgb(11_24_55/0.6)] backdrop-blur-md">
        <a
          href="#top"
          className="flex min-h-11 items-center rounded-full"
          aria-label="Orchid AI, back to top"
        >
          <Wordmark />
        </a>
        <nav aria-label="Site" className="flex items-center gap-1">
          <a href="#platform" className={`${navLink} md:inline-flex`}>
            Platform
          </a>
          <a href="#compliance" className={`${navLink} md:inline-flex`}>
            Security
          </a>
          <a href="#why" className={`${navLink} lg:inline-flex`}>
            Why Orchid
          </a>
          <a href="#process" className={`${navLink} lg:inline-flex`}>
            Process
          </a>
          <a
            href={DEMO_HREF}
            className={`${pill} ml-1 min-h-11 bg-brass px-5 text-[0.875rem] text-ink hover:bg-brass-soft`}
          >
            <span className="sm:hidden">Book a demo</span>
            <span className="hidden sm:inline">Book a demonstration</span>
          </a>
        </nav>
      </header>
    </div>
  );
}

/**
 * The close of the page: the call to book a demonstration and the footer, in
 * one navy block that curves up over the section before it. The demonstration
 * words are Orchid's own.
 */
function SiteClose() {
  const linkCols: [string, [string, string][]][] = [
    [
      "Platform",
      [
        ["Case workflow", "#platform"],
        ["AI governance", "#platform"],
        ["CRM & comms", "#platform"],
        ["Billing & payments", "#platform"],
      ],
    ],
    [
      "Company",
      [
        ["Security", "#compliance"],
        ["Implementation", "#process"],
        ["FAQ", "#faq"],
        ["Contact us", "mailto:info@orchidcrm.ai"],
      ],
    ],
  ];
  return (
    <div className="relative z-10 -mt-10 overflow-clip rounded-t-[50%_2.5rem] bg-ink text-white sm:-mt-20 sm:rounded-t-[50%_5rem]">
      <div
        aria-hidden
        className={`absolute inset-x-0 top-0 h-[44rem] ${gridLines} [mask-image:radial-gradient(ellipse_60%_60%_at_50%_35%,black,transparent)]`}
      />
      <div
        aria-hidden
        className="absolute top-40 left-1/2 h-[32rem] w-[64rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(155_127_184/0.38),transparent)]"
      />

      {/* Book a demonstration */}
      <section
        id="start"
        aria-labelledby="start-heading"
        className="relative mx-auto flex w-full max-w-4xl scroll-mt-24 flex-col items-center gap-6 px-5 pt-24 text-center sm:pt-36"
      >
        <p className="os-reveal inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.875rem] font-semibold text-white/90">
          <span aria-hidden className="size-2 rounded-full bg-[#5fc79c]" />
          Now live · UK hosted
        </p>
        <h2
          id="start-heading"
          className="os-reveal font-display text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-[4.5rem]"
        >
          See Orchid AI <span className={softText}>in action</span>
        </h2>
        <p className="os-reveal max-w-2xl text-white/75 sm:text-lg sm:leading-8">
          Following a successful launch in Birmingham on 1 September 2026,
          Orchid AI is now live and onboarding selected UK criminal law firms.
          Book a demonstration to explore the platform with our team and discuss
          onboarding for your firm.
        </p>
        <div className="os-reveal-late flex w-full flex-col items-center gap-4">
          <p className="font-mono text-[12px] tracking-[0.12em] text-orchid-soft uppercase">
            What your demonstration includes
          </p>
          <ul className="flex flex-wrap justify-center gap-2">
            {[
              "A tailored walkthrough of the live platform",
              "The 13-stage criminal workflow from intake to billing",
              "AI governance, compliance and audit in practice",
              "A conversation about onboarding for your firm",
            ].map((t) => (
              <li
                key={t}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 py-1.5 pr-3.5 pl-1.5 text-left text-[0.875rem] text-white/85"
              >
                <span
                  aria-hidden
                  className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brass text-ink"
                >
                  <Check />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="os-reveal-late flex flex-col items-center gap-3 pt-2">
          <a
            href={DEMO_HREF}
            className={`${pill} min-h-14 gap-2 bg-brass px-8 text-[1.0625rem] text-ink hover:bg-brass-soft`}
          >
            Book a demonstration <span aria-hidden>→</span>
          </a>
          <p className="max-w-sm text-[0.8125rem] text-white/55">
            No commitment required. We will only use your details to arrange
            your demonstration and follow up on onboarding.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative mx-auto w-full max-w-6xl px-5 pt-20 sm:pt-28">
        <div className="grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
            <Wordmark size={34} />
            <p className="max-w-sm text-white/70">
              AI-powered criminal case management and compliance automation for
              UK criminal law practices.
            </p>
            <ul className="flex flex-wrap gap-2" aria-label="Compliance">
              {["UK data residency", "ISO 27001 aligned", "GDPR compliant"].map(
                (t) => (
                  <li
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-2.5 py-1 text-[12px] font-semibold text-white/80"
                  >
                    <span aria-hidden className="text-brass">
                      <Check />
                    </span>
                    {t}
                  </li>
                ),
              )}
            </ul>
          </div>
          {linkCols.map(([title, links]) => (
            <nav key={title} aria-label={title} className="flex flex-col">
              <p className="mb-2 font-mono text-[12px] tracking-[0.12em] text-orchid-soft uppercase">
                {title}
              </p>
              {links.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="flex min-h-10 w-fit items-center text-white/75 transition-colors hover:text-white"
                >
                  {label}
                </a>
              ))}
            </nav>
          ))}
        </div>

        <p
          aria-hidden
          className="mt-12 font-display text-[23vw] leading-[0.8] font-semibold tracking-[-0.06em] whitespace-nowrap text-white/[0.06] select-none sm:mt-16 lg:text-[14.5rem]"
        >
          Orchid AI
        </p>

        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-[0.8125rem] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Orchid AI Ltd. All rights reserved. Registered in England
            &amp; Wales.
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a href="#top" className="hover:text-white">
              Privacy Policy
            </a>
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase">
              Powered by LexFlow
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}

// Building blocks -----------------------------------------------------------------------

function Eyebrow({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <p
      className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-[0.8125rem] font-semibold ${
        dark
          ? "border-white/15 bg-white/5 text-orchid-soft"
          : "border-hairline bg-paper text-violet"
      }`}
    >
      <span aria-hidden className="flex gap-1">
        <span className="size-1.5 rounded-full bg-ink-3" />
        <span className="size-1.5 rounded-full bg-orchid" />
        <span className="size-1.5 rounded-full bg-brass" />
      </span>
      {children}
    </p>
  );
}

function SectionIntro({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="os-reveal mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className="font-display text-[2.25rem] leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-[3rem]"
      >
        {title}
      </h2>
      <p className="text-slate sm:text-lg sm:leading-8">{children}</p>
    </div>
  );
}

/**
 * One platform card in the stack. It sticks a little lower than the one before,
 * so the edges of earlier cards show above it as it settles on top. On a phone
 * the whole card fits under the header, so nothing is hidden when the next one
 * covers it.
 */
function StackCard({
  index,
  total,
  eyebrow,
  title,
  body,
  cta,
  children,
}: {
  index: number;
  total: number;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  children: ReactNode;
}) {
  const pad = (n: number) => String(n).padStart(2, "0");
  const action = (
    <a
      href="#start"
      className="inline-flex w-fit items-center gap-2 rounded-full bg-brass px-5 py-2.5 font-display text-[0.9375rem] font-semibold text-ink transition hover:brightness-105"
    >
      {cta}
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
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  );
  return (
    <li
      className="sticky top-[calc(5.25rem+var(--i)*0.25rem)] lg:top-[calc(6.5rem+var(--i)*0.75rem)]"
      style={{ "--i": index } as React.CSSProperties}
    >
      <article className="relative grid overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink text-white shadow-[0_-16px_40px_-28px_rgb(11_24_55/0.6),0_24px_48px_-28px_rgb(11_24_55/0.7)] lg:min-h-[26rem] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div
          aria-hidden
          className="absolute -top-28 -right-28 size-72 rounded-full bg-orchid opacity-30 mix-blend-screen blur-3xl"
        />
        <div
          aria-hidden
          className="os-grain-light absolute inset-0 opacity-[0.06]"
        />
        <div className="relative flex flex-col gap-2 px-5 pt-4 sm:gap-3 sm:px-8 sm:pt-8 lg:pb-8">
          <p className="flex items-center gap-2.5 font-mono text-[12px] tracking-[0.12em] text-orchid-soft uppercase">
            <span className="text-brass">
              {pad(index + 1)}/{pad(total)}
            </span>
            <span aria-hidden className="h-px w-5 bg-brass" />
            {eyebrow}
          </p>
          <h3 className="font-display text-[1.375rem] leading-tight font-semibold tracking-[-0.02em] text-balance sm:text-[1.875rem]">
            {title}
          </h3>
          <p className="max-w-md text-[0.9375rem] leading-6 text-white/75 sm:text-base sm:leading-7">
            {body}
          </p>
          <div className="mt-auto hidden pt-4 lg:block">{action}</div>
        </div>
        <div className="relative flex flex-col gap-3 px-4 pt-3 pb-4 sm:gap-4 sm:px-8 sm:pt-4 sm:pb-8 lg:justify-center lg:py-8 lg:pl-0">
          {children}
          <div className="px-1 lg:hidden">{action}</div>
        </div>
      </article>
    </li>
  );
}

/** Marks a claim carried over from the live site that Orchid needs to confirm before launch. */
function ToConfirm() {
  return (
    <span className="inline-flex items-center rounded border border-dashed border-violet/50 px-1.5 font-sans text-[12px] font-semibold text-violet">
      to confirm
    </span>
  );
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="m2.5 6.2 2.3 2.3 4.7-5" />
    </svg>
  );
}

// Product pieces (static) ------------------------------------------------------------------

const card = "rounded-2xl border border-white/10 bg-paper text-left text-ink";

/** The 13 stages in four phases, with the sample matter at stage 8. */
// The hero's product cards, from the live site's hero: still, never moving once they land.

function StatsCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`grid w-80 grid-cols-3 gap-2 p-4 shadow-[0_40px_80px_-24px_rgb(0_0_0/0.7)] ${card} ${className}`}
    >
      {[
        ["£1.2M", "Billed this month"],
        ["412", "Active matters"],
        ["92%", "LAA collection"],
      ].map(([n, l]) => (
        <span key={l} className="flex flex-col gap-1 rounded-xl bg-cream p-2.5">
          <span className="font-display text-[1.25rem] leading-none font-semibold">
            {n}
          </span>
          <span className="text-[11px] leading-tight text-slate">{l}</span>
        </span>
      ))}
    </div>
  );
}

function AlertsCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex w-72 flex-col gap-2 p-4 shadow-[0_32px_64px_-24px_rgb(0_0_0/0.6)] ${card} ${className}`}
    >
      {[
        ["CTL warning", "R v Hughes", "3 days", "bg-stop/10 text-stop"],
        [
          "AI draft ready",
          "Brief to counsel",
          "Review",
          "bg-amber/12 text-[#8a5d0e]",
        ],
        ["Compliance check passed", "", "Green", "bg-go/10 text-go"],
        ["Client care letter signed", "", "Done", "bg-mist text-violet"],
      ].map(([a, b, tag, tone]) => (
        <span
          key={a}
          className="flex items-center justify-between gap-3 border-b border-hairline pb-2 last:border-0 last:pb-0"
        >
          <span className="flex flex-col leading-tight">
            <span className="text-[0.8125rem] font-semibold">{a}</span>
            {b && <span className="text-[11px] text-slate">{b}</span>}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${tone}`}
          >
            {tag}
          </span>
        </span>
      ))}
    </div>
  );
}

function DraftCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex w-72 flex-col gap-3 p-4 shadow-[0_32px_64px_-24px_rgb(0_0_0/0.6)] ${card} ${className}`}
    >
      <span className="flex items-center justify-between">
        <span className="font-semibold">AI draft ready</span>
        <span className="rounded-full bg-amber/12 px-2.5 py-1 text-[12px] font-semibold text-[#8a5d0e]">
          Review
        </span>
      </span>
      <span className="text-[0.8125rem] text-slate">
        Brief to counsel · 4 sources linked in the bundle
      </span>
      <span className="flex gap-2">
        <span className="flex min-h-9 flex-1 items-center justify-center rounded-full bg-ink text-[0.8125rem] font-semibold text-white">
          Approve
        </span>
        <span className="flex min-h-9 items-center justify-center rounded-full border border-hairline px-4 text-[0.8125rem] font-semibold">
          Edit
        </span>
      </span>
    </div>
  );
}

function GovernanceCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex w-72 flex-col gap-2.5 p-4 shadow-[0_32px_64px_-24px_rgb(0_0_0/0.6)] ${card} ${className}`}
    >
      <span className="flex items-center gap-2 text-[0.875rem] font-semibold">
        <span aria-hidden className="size-2 rounded-full bg-go" /> AI
        governance, live
      </span>
      {[
        ["Human approval on AI outputs", "Active"],
        ["Pseudonymised before every AI call", "Safe"],
      ].map(([a, b]) => (
        <span
          key={a}
          className="flex items-center justify-between gap-3 border-t border-hairline pt-2 text-[0.8125rem]"
        >
          <span>{a}</span>
          <span className="rounded-full bg-go/10 px-2.5 py-0.5 text-[11px] font-semibold text-go">
            {b}
          </span>
        </span>
      ))}
    </div>
  );
}

/** Wide screens: the live site's hero cards, small and quiet, around the heading. */
function HeroScene() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden xl:block"
    >
      <div className="relative mx-auto h-full max-w-[90rem] opacity-75">
        <StatsCard className="os-in-left absolute top-[13%] left-[1%] scale-[0.74] -rotate-4 [--d:600ms]" />
        <AlertsCard className="os-in-right absolute top-[11%] right-[2%] scale-[0.78] rotate-4 [--d:700ms]" />
        <DraftCard className="os-in-left absolute bottom-[9%] left-[3%] scale-[0.78] rotate-3 [--d:820ms]" />
        <GovernanceCard className="os-in-right absolute right-[3%] bottom-[11%] scale-[0.8] -rotate-3 [--d:950ms]" />
      </div>
    </div>
  );
}

/** Up to small laptops: the firm's figures and today's alerts under the text. */
function HeroStack() {
  return (
    <div
      aria-hidden
      className="os-in relative mx-auto mt-16 w-full max-w-5xl px-5 pb-20 [--d:650ms] sm:mt-20 sm:pb-24 xl:hidden"
    >
      <div className="relative mx-auto flex w-fit max-w-full flex-col items-center">
        <StatsCard className="max-w-full" />
        <AlertsCard className="relative mt-[-0.75rem] ml-8 max-w-[calc(100%-2rem)] sm:absolute sm:top-1/2 sm:-right-64 sm:mt-0 sm:ml-0" />
      </div>
    </div>
  );
}
