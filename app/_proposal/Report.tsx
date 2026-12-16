"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Inter, Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import Spotlight from "@/components/Spotlight";
import { BOOK_A_CALL_URL, HIZMEDIA_EMAIL } from "@/lib/hizmedia";
import Platform from "./Platform";
import "./report.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-report-body" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["400", "500", "700", "800"], variable: "--font-report-label" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-report-mono" });

function useInView<T extends HTMLElement>(threshold = 0.15) {
  // A callback ref keeps the node in state, so nothing reads a ref during render.
  const [node, setNode] = useState<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [node, threshold]);

  return { observe: setNode, inView };
}

// Eased 0 to 1 progress while `active`; every state update happens in a frame callback.
function useTween(active: boolean, duration: number, delay = 0) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!active) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const t = reduce ? 1 : Math.min((now - start) / duration, 1);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    const timer = setTimeout(() => { raf = requestAnimationFrame(tick); }, reduce ? 0 : delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [active, duration, delay]);

  return active ? progress : 0;
}

function CountUp({ value, suffix = "", className, duration = 1200 }: { value: number; suffix?: string; className: string; duration?: number }) {
  const { observe, inView } = useInView<HTMLDivElement>(0.4);
  const p = useTween(inView, duration);

  return (
    <div className={`${className}${p >= 1 ? " landed" : ""}`} ref={observe}>
      {Math.round(p * value).toLocaleString()}{suffix}
    </div>
  );
}

function RingGauge({ score, max = 5, color, duration = 1000 }: { score: number; max?: number; color: string; duration?: number }) {
  const { observe, inView } = useInView<HTMLDivElement>(0.4);
  const deg = useTween(inView, duration, 250) * (score / max) * 360;

  return (
    <div
      className="pscore-ring"
      ref={observe}
      style={{ background: `conic-gradient(${color} ${deg}deg, rgba(11,24,55,0.1) 0)` }}
    >
      <div className="pscore-ring-inner">{score}<small>/{max}</small></div>
    </div>
  );
}

function DonutChart({ segments, duration = 1100 }: { segments: { pct: number; color: string }[]; duration?: number }) {
  const { observe, inView } = useInView<HTMLDivElement>(0.4);
  const sweep = useTween(inView, duration) * 100;

  const stops: string[] = [];
  let acc = 0;
  for (const seg of segments) {
    const len = Math.max(0, Math.min(seg.pct, sweep - acc));
    stops.push(`${seg.color} ${acc}% ${acc + len}%`);
    acc += len;
  }
  stops.push(`rgba(11, 24, 55, 0.06) ${acc}% 100%`);

  return <div className="donut" ref={observe} style={{ background: `conic-gradient(${stops.join(", ")})` }} />;
}

let mrRippleId = 0;

function MagneticLink({
  href,
  className = "",
  solid = true,
  onClick,
  children,
}: {
  href?: string;
  className?: string;
  solid?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number; size: number }[]>([]);

  const onMove = (e: React.MouseEvent<HTMLAnchorElement & HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    el.style.setProperty("--btn-gx", `${(px / rect.width) * 100}%`);
    el.style.setProperty("--btn-gy", `${(py / rect.height) * 100}%`);
    const mx = Math.max(-8, Math.min(8, (px / rect.width - 0.5) * 16));
    const my = Math.max(-9, Math.min(4, (py / rect.height - 0.5) * 16 - 2));
    el.style.setProperty("--btn-mx", `${mx}px`);
    el.style.setProperty("--btn-my", `${my}px`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--btn-mx", "0px");
    el.style.setProperty("--btn-my", "0px");
  };

  const onClickRipple = (e: React.MouseEvent<HTMLAnchorElement & HTMLButtonElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const id = mrRippleId++;
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      setRipples((r) => [...r, { id, x, y, size }]);
      setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 650);
    }
    onClick?.();
  };

  const Tag = href ? "a" : "button";

  return (
    <Tag
      ref={ref as never}
      href={href}
      type={href ? undefined : "button"}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClickRipple}
      className={`btn-magnetic ${className}`}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {children}
      {solid && <span className="btn-glow" aria-hidden />}
      {ripples.map((r) => (
        <span
          key={r.id}
          className={`ripple ${solid ? "ripple-light" : "ripple-dark"}`}
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
          aria-hidden
        />
      ))}
    </Tag>
  );
}


type TabId = "overview" | "market" | "audit" | "roadmap" | "platform" | "next" | "summary";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "market", label: "Competitor Apps" },
  { id: "audit", label: "App & Site Audit" },
  { id: "roadmap", label: "Stores & Roadmap" },
  { id: "platform", label: "Your App" },
  { id: "next", label: "Next Steps" },
  { id: "summary", label: "Executive Summary" },
];

type Sev = "Critical" | "High" | "Medium" | "Low";
type Finding = { id: string; sev: Sev; title: string; ev: string; fix: string; src: string };

/* Live web app audit, 16 Dec 2026: view only, no typing, no submissions, no probing. */
const SECURITY: Finding[] = [
  { id: "S1", sev: "Critical", title: "Live criminal case data sits on the previous vendor’s shared staging server, with firm-to-firm separation switched off", ev: "The app and API both run on the vendor’s own domains. Orchid’s brief confirms the shared staging server and that PostgreSQL row-level security is off there. At risk: the firm’s client records, including juveniles, and every future firm on the same database.", fix: "Orchid’s own Day-1 plan: a dedicated AWS London environment, row-level security on, two rehearsals, a 3-hour cutover and 30 days of read-only rollback.", src: "Observed + Orchid’s brief" },
  { id: "S2", sev: "High", title: "The API quietly falls back to the database owner account", ev: "If APP_DATABASE_URL is missing, the API connects as the owner role, which skips every row-level security policy without a warning.", fix: "Refuse to start in production without the restricted role, and check at startup that the role can’t bypass row-level security.", src: "Orchid’s brief" },
  { id: "S3", sev: "High", title: "Fixed credentials ship in the code", ev: "A migration sets a literal password for the app’s database role in every environment, and a seed creates a platform admin with a fixed password hash.", fix: "Rotate both in the new environment before any data arrives, keep them in Secrets Manager and require 2FA for platform admins.", src: "Orchid’s brief" },
  { id: "S4", sev: "High", title: "No browser security headers, while login tokens sit in local storage", ev: "HSTS only: no Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy or Permissions-Policy. The 7-day refresh token is kept in localStorage, so one script injection would hand over a week-long session.", fix: "A strict CSP with frame-ancestors ’none’ and nosniff. Refresh tokens in HttpOnly, Secure, SameSite cookies with a shorter life.", src: "Observed + Orchid’s brief" },
  { id: "S5", sev: "High", title: "No rate limiting on sign-in or admin sign-in", ev: "Nothing limits password guessing on the sign-in or platform-admin sign-in routes.", fix: "AWS WAF rate rules, request size limits, a lockout with backoff and alerts on spikes.", src: "Orchid’s brief" },
  { id: "S6", sev: "High", title: "Shared logins hide who did what", ev: "Team accounts are named after roles, not people. The Audit page itself says IP and device are “the practical way to tell activity apart even under a shared login”. One full-access account uses a personal webmail address.", fix: "One named account per person, firm-domain emails only and 2FA for everyone. A must before a phone can be tied to a person.", src: "Observed" },
  { id: "S7", sev: "High", title: "The audit log records the load balancer’s address, not the user’s", ev: "Every recent entry shows an internal 10.0.x.x address. Three reps’ uploads look as if they came from the same few IPs, and our view-only session looked like any staff member’s.", fix: "Trust X-Forwarded-For only from the known load balancer, store the real client IP, add a device ID for phones and give outside reviewers named read-only accounts.", src: "Observed" },
  { id: "S8", sev: "High", title: "AI receives unredacted client data without a no-retention agreement", ev: "15 AI features send case material, including personal data, to Anthropic. Zero Data Retention isn’t in place, and the DPIAs don’t yet list the AI, voice, email and e-signature providers as sub-processors.", fix: "Sign the ZDR agreement, update every firm’s DPIA and send only the fields each AI task needs.", src: "Orchid’s brief" },
  { id: "S9", sev: "Medium", title: "Three tenant tables rely on app checks only", ev: "Representation order documents, letter templates and 2FA backup codes have no row-level security. Harmless with one firm, a real risk from firm number two.", fix: "Add the policies before onboarding another firm.", src: "Orchid’s brief" },
  { id: "S10", sev: "Medium", title: "Workflow rules are enforced in the browser, not on the server", ev: "Stage transition checks run in the web screens, so anything that calls the API directly, including a phone app, could skip a required step.", fix: "Move every transition check into the API. This is a hard prerequisite for offline sync.", src: "Orchid’s brief · to validate" },
  { id: "S11", sev: "Medium", title: "Uploaded evidence goes into AI prompts", ev: "Third-party documents are passed to Claude for tagging and summaries, so hidden text could steer the output. Human approval limits the harm.", fix: "Mark document text as untrusted in prompts, show provenance beside AI output and log the prompt, model and output for each generation.", src: "To validate" },
  { id: "S12", sev: "Medium", title: "The firm can’t remove its own leavers", ev: "The Team page is read-only and changes go through the account manager, so a leaver’s access depends on the vendor replying in time.", fix: "Give the firm admin instant deactivation, with a log entry.", src: "Observed" },
  { id: "S13", sev: "Medium", title: "SMS 2FA isn’t configured", ev: "The Twilio Verify service ID is missing on staging, so SMS codes can’t work. App-based 2FA exists.", fix: "Make app-based 2FA or passkeys mandatory and keep SMS as a fallback.", src: "Orchid’s brief" },
  { id: "S14", sev: "Medium", title: "The voice line takes calls from anywhere", ev: "The only two calls logged came from US toll-free numbers and ended incomplete. A public number with an AI agent behind it costs money per minute.", fix: "Allow-list DSCC caller IDs or ask for a PIN, with call-length and spend alerts.", src: "Observed · to validate" },
  { id: "S15", sev: "Medium", title: "Background jobs and live calls run in one process", ev: "Eight scheduled jobs and live call state are held in memory. A second server would send reminders twice, and a restart drops live calls.", fix: "A job queue with locking before scaling or adding sync traffic from phones.", src: "Orchid’s brief" },
  { id: "S16", sev: "Low", title: "Release pipeline gaps", ev: "Pushes to develop deploy to production, lint is commented out and frontend tests don’t block a release. The pipeline still sits in the vendor’s Vercel team.", fix: "Production deploys from main only, with tests and lint as required checks.", src: "Orchid’s brief" },
  { id: "S17", sev: "Low", title: "Smaller header and branding items", ev: "HSTS lacks includeSubDomains, the static shell returns Access-Control-Allow-Origin: *, and two admin screens still carry the vendor’s name.", fix: "Tidy as part of Phase 0.", src: "Observed + Orchid’s brief" },
];

const UX: Finding[] = [
  { id: "U1", sev: "Critical", title: "An interrupted intake is probably lost", ev: "New Intake has three tabs (Client, Custody / Case, Attendance) but registers no leave warning and stores no draft. A rep called away, losing signal or tapping the wrong menu item will most likely lose everything typed.", fix: "Autosave every field, restore it on return and warn before leaving. In the app this becomes the offline queue.", src: "Observed signals · to validate with dummy data" },
  { id: "U2", sev: "High", title: "Nothing on the intake form is required", ev: "Not even first name, last name or custody station. The “Unknown” tick boxes suit custody reality, but a case can save with no name at all.", fix: "Require a short minimum (name or alias, station, offence, time of call) and let everything else be “Unknown”.", src: "Observed" },
  { id: "U3", sev: "High", title: "Opening a case lands on the wrong stage", ev: "Cases open on stage 0 with a banner: “You’re viewing a different stage than where this case actually is.”", fix: "Open each case on its current stage.", src: "Observed" },
  { id: "U4", sev: "High", title: "Saved values are tap-to-edit buttons, next to destructive actions", ev: "About 20 values on a case record become edit fields when tapped, each document’s “Remove” sits beside “Download” and “Archive case” is in the header. On a phone, that’s easy accidents on legal records.", fix: "View mode by default with one Edit per section, Remove behind a menu with a named confirmation, and undo for archive.", src: "Observed" },
  { id: "U5", sev: "High", title: "One small switch turns off the phone agent", ev: "A 44 × 24px toggle at the top of the dashboard stops DSCC calls being answered automatically.", fix: "Move it to Settings, confirm the change and show a red banner while the agent is off.", src: "Observed · to validate" },
  { id: "U6", sev: "High", title: "The dashboard shows zero while it loads", ev: "“New This Week” reads 0 before 29 arrives. On slow mobile data, that’s a false zero.", fix: "Skeletons or a dash until data loads, never 0.", src: "Observed" },
  { id: "U7", sev: "High", title: "The cases list is one long page", ev: "All 382 rows render at once, with no pagination or saved filters, an unlabelled search box and 20px-tall links.", fix: "Server pagination, “My cases” and “Needs attention” views, a labelled search and whole-row taps.", src: "Observed" },
  { id: "U8", sev: "High", title: "The AI agent’s value is invisible", ev: "The dashboard says the agent “is taking calls”, yet 0 cases came from it and its two logged calls were incomplete.", fix: "Show calls answered, intakes created and failures each week, with a test call button for admins.", src: "Observed" },
  { id: "U9", sev: "Medium", title: "Tables cut off at smaller widths", ev: "At 778px, AI Voice Calls hides Consent, Outcome and the review buttons with no sign there’s more.", fix: "Stack rows into cards below tablet width.", src: "Observed" },
  { id: "U10", sev: "Medium", title: "Mixed date formats", ev: "“11/4/2026, 11:47:57 PM” on one screen, “16/12/2026” on others. In a UK legal file, 11/4 reads as 11 April.", fix: "One en-GB format and a 24-hour clock everywhere.", src: "Observed" },
  { id: "U11", sev: "Medium", title: "The intake form isn’t phone-friendly", ev: "14px inputs make iOS zoom on every field, phone numbers open the full keyboard, there are no autocomplete hints and the tick boxes are 14px.", fix: "16px inputs, phone and email field types, 44px targets and one column on phones.", src: "Observed" },
  { id: "U12", sev: "Medium", title: "The number of stages depends on where you look", ev: "The dashboard shows 5 phases, Orchid’s documents 13 stages and the website 12.", fix: "One stage map, used in the app, the documents and the site.", src: "Observed" },
  { id: "U13", sev: "Medium", title: "Shared accounts make the app impersonal", ev: "The dashboard greets “Welcome back, Firm” and can’t show “my cases” or who changed what.", fix: "Named accounts (S6), then personal views.", src: "Observed" },
  { id: "U14", sev: "Medium", title: "Small tap targets", ev: "11 controls on the dashboard and 60 on a case record are under 32px in one direction.", fix: "44px minimum on anything a thumb uses.", src: "Observed" },
  { id: "U15", sev: "Medium", title: "Insider copy for new staff", ev: "SaBC, Entry Point, DSCC, UFN and MAAT ID go unexplained, and one intake heading reads like a developer’s note.", fix: "Helper text on first use and plain headings.", src: "Observed" },
  { id: "U16", sev: "Low", title: "Low-contrast text on the intake card", ev: "“Capture a new client” measured very low contrast. It may sit over an image.", fix: "Check by eye and fix.", src: "To validate" },
  { id: "U17", sev: "Low", title: "Messy data entry shows through", ev: "A spelling mistake in an offence, and names in a mix of ALL CAPS and Title Case. These spread into letters and claims.", fix: "An offence pick-list and name casing on save.", src: "Observed" },
  { id: "U18", sev: "Low", title: "Small accessibility gaps", ev: "No skip link, no live region for saves and errors, and unlabelled custom selects. Page language, heading order and alt text are already right.", fix: "Add the three missing pieces.", src: "Observed" },
  { id: "U19", sev: "Low", title: "No offline signal at all", ev: "No web manifest and no service worker: with no signal the page simply fails, with no message.", fix: "In the app: a clear offline state and a “waiting to send” list.", src: "Observed" },
];

/* orchidcrm.ai design review: the team's own call plus measured evidence. */
const SITE_DESIGN: Finding[] = [
  { id: "D1", sev: "High", title: "The site looks “very AI”, and it doesn’t land with partners", ev: "Our team’s first impression: AI styling is fine, but here it isn’t executed well. Dark, busy pages with stock-style AI imagery (glowing scales of justice, ambient gradients) don’t suit a corporate buyer who wants sleek and easy.", fix: "A light, corporate design in Orchid’s navy, orchid and gold, led by the real product on sample data. The concept is live on the first page of this pitch.", src: "Spotted by our team" },
  { id: "D2", sev: "High", title: "On a phone it opens with a blank purple block", ev: "The main image takes 17.9s to appear in Lighthouse’s mobile test, and the home page weighs 6,092 KiB. Photos named .jpg are 1.8 to 3.1 MB PNGs.", fix: "Modern formats at the right sizes (about 5.2 MB saved) and the headline rendered first.", src: "Measured" },
  { id: "D3", sev: "Medium", title: "The main button doesn’t stand out", ev: "Contrast is 2.15:1 at the gold end of the gradient, and the navy end blends into the page.", fix: "One solid brass button with dark text, for one action.", src: "Measured" },
  { id: "D4", sev: "Medium", title: "A £49 pupillage banner sits above the product", ev: "An ebook for would-be barristers is the first thing a firm partner sees.", fix: "Give it its own page.", src: "Observed" },
  { id: "D5", sev: "Medium", title: "Headings read as joined-up words to search engines", ev: "Animated headings put each word in its own block with no space, so the raw HTML reads “Criminallawfirmsfacedailypressure”.", fix: "Animate real text with CSS.", src: "Observed" },
];

const SEV_CLASS: Record<Sev, string> = { Critical: "critical", High: "high", Medium: "medium", Low: "low" };

function FindingItem({ f }: { f: Finding }) {
  return (
    <div className="fa-item">
      <div className="f-title">
        <span className={`pri ${SEV_CLASS[f.sev]}`}>{f.id} · {f.sev}</span> {f.title}
      </div>
      <div className="f-ev"><b>Evidence</b>{f.ev} <span className="f-src">{f.src}</span></div>
      <div className="f-rec"><b>Fix</b>{f.fix}</div>
    </div>
  );
}

function FindingGroups({ items, label }: { items: Finding[]; label: string }) {
  const top = items.filter((f) => f.sev === "Critical" || f.sev === "High");
  const rest = items.filter((f) => f.sev === "Medium" || f.sev === "Low");
  return (
    <>
      <div className="fa-flat">
        {top.map((f) => <FindingItem key={f.id} f={f} />)}
      </div>
      {rest.length > 0 && (
        <details className="acc">
          <summary>{label}: {rest.length} {[...new Set(rest.map((f) => f.sev.toLowerCase()))].join(" and ")} findings<span className="plus">+</span></summary>
          <div className="acc-body">
            {rest.map((f) => <FindingItem key={f.id} f={f} />)}
          </div>
        </details>
      )}
    </>
  );
}

const READINESS: { area: string; weight: number; score: number }[] = [
  { area: "Mobile UX", weight: 25, score: 35 },
  { area: "Security", weight: 20, score: 20 },
  { area: "Technical readiness", weight: 20, score: 45 },
  { area: "Mobile performance", weight: 15, score: 55 },
  { area: "Store readiness", weight: 10, score: 15 },
  { area: "Accessibility", weight: 10, score: 70 },
];

const COMPETITORS: { name: string; count: number; hi?: boolean }[] = [
  { name: "LEAP", count: 486 },
  { name: "Clio", count: 199 },
  { name: "Crime QRH", count: 160 },
  { name: "OspreyApproach", count: 4 },
  { name: "Tuckers Criminal Solicitors", count: 3 },
  { name: "Actionstep", count: 1 },
  { name: "CaseRatio Offline (Tuckers)", count: 1 },
  { name: "Orchid Field", count: 0, hi: true },
];

const OFFLINE: [string, string, string][] = [
  ["New intake (client, custody, attendance)", "Yes", "Saved on the phone as you type and sent when signal returns. The core of the app."],
  ["Attendance notes and checklists", "Yes", "Same queue. Each note is timestamped on the phone and the server keeps both times."],
  ["Photos, scans and voice memos", "Yes", "Captured offline, stored encrypted and uploaded later. Large videos wait for Wi-Fi."],
  ["My assigned cases", "Yes, read-only", "An encrypted copy of the rep’s own open cases for a short window, then wiped."],
  ["45-minute callback timer", "Yes", "Runs on the phone with local alerts. The call to the station still needs signal."],
  ["Case reference (UFN)", "Partly", "A temporary reference offline; the server assigns the real UFN on sync, so two reps never take the same number."],
  ["Signing in", "Partly", "First sign-in each week online with 2FA, then Face ID or fingerprint unlocks offline for a set time."],
  ["Letters and PDFs already made", "Partly", "Cached ones can be viewed. New letters need the server."],
  ["Conflict check and client look-up", "No", "Needs the firm’s full client database. Flagged “check when online”."],
  ["AI summaries, drafting and tagging", "No", "Runs through the server. Queued and run once synced."],
  ["AI voice agent", "No", "Server-side by nature and unaffected by the app."],
  ["Legal aid e-signature", "No", "Needs a live signing session. Capturing it offline would weaken the evidence."],
  ["Claims, settings, team, audit, email", "No", "Office tasks that stay on the web."],
];

const STORE: [string, string, string, string][] = [
  ["Apple Developer Program", "Organisation account, $99 a year. Organisations need a D-U-N-S number, so start early.", "To open", "Orchid owns it; we set it up"],
  ["Private distribution (Apple)", "A Custom App through Apple Business Manager. Apple still reviews it, so the reviewers get a demo login and sample data. The private option can only be chosen before the app’s first approval.", "Planned", "Decided before first submission"],
  ["Not a repackaged website (Apple 4.2)", "Apple rejects apps that just show a website.", "Met by design", "A native Expo app"],
  ["Sign in with Apple (Apple 4.8)", "Not required when the app uses only the company’s own sign-in, or is a business app for existing accounts.", "Not needed", "Firm accounts only"],
  ["In-app account deletion (Apple 5.1.1(v))", "Applies if the app lets people create accounts. Orchid Field doesn’t: firms create them.", "Not needed", "Explained in review notes"],
  ["Google Play Console", "Organisation account, $25 once. The 12 testers for 14 days rule applies to personal accounts only.", "To open", "Orchid owns it; we set it up"],
  ["Managed Google Play (private)", "Private apps are auto-approved and typically ready within 10 minutes. Permanently private apps are exempt from the deletion and target-API rules.", "Planned", "We still target API 36"],
  ["Push notifications", "Apple Push Notification service and Firebase Cloud Messaging keys, for DSCC referral alerts.", "To create", "In Orchid’s accounts"],
  ["Phones and data protection", "DPIA updated for phones, with juvenile data in mind; a device policy and a one-page guide for reps.", "To write", "With Orchid"],
];

export default function Report() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [menuOpen, setMenuOpen] = useState(false);

  const { observe: readinessRef, inView: readinessIn } = useInView<HTMLDivElement>();
  const { observe: chartRef, inView: chartIn } = useInView<HTMLDivElement>();
  const { observe: packRef, inView: packIn } = useInView<HTMLDivElement>();
  const { observe: timelineRef, inView: timelineIn } = useInView<HTMLDivElement>();
  const { observe: donutRowRef, inView: donutRowIn } = useInView<HTMLDivElement>();
  const { observe: issueListRef, inView: issueListIn } = useInView<HTMLDivElement>();
  const { observe: tileGridRef, inView: tileGridIn } = useInView<HTMLDivElement>();
  const { observe: seoTileRef, inView: seoTileIn } = useInView<HTMLDivElement>();
  const { observe: rootCauseRef, inView: rootCauseIn } = useInView<HTMLDivElement>();
  const { observe: twoColRef, inView: twoColIn } = useInView<HTMLDivElement>();
  const { observe: fixListRef, inView: fixListIn } = useInView<HTMLUListElement>();
  const { observe: pkgGridRef, inView: pkgGridIn } = useInView<HTMLDivElement>();
  const { observe: ctaRef, inView: ctaIn } = useInView<HTMLDivElement>();
  const { observe: transformRef, inView: transformIn } = useInView<HTMLDivElement>();
  const { observe: faqRef, inView: faqIn } = useInView<HTMLDivElement>();
  const { observe: execHeroRef, inView: execHeroIn } = useInView<HTMLDivElement>();
  const { observe: execFindingsRef, inView: execFindingsIn } = useInView<HTMLDivElement>();
  const { observe: execPathRef, inView: execPathIn } = useInView<HTMLDivElement>();
  const { observe: execFeatureRef, inView: execFeatureIn } = useInView<HTMLDivElement>();

  const selectTab = (id: TabId) => {
    setActiveTab(id);
    setMenuOpen(false);
    window.history.replaceState(null, "", `#${id}`);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // Each tab has its own address (/proposal#audit), so a tab can be linked to directly.
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (TABS.some((t) => t.id === id)) setActiveTab(id as TabId);
    };
    const raf = requestAnimationFrame(fromHash);
    window.addEventListener("hashchange", fromHash);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".sec-head, .hz-sec-head, .a11y-table, .scope-note, table.data.wide");
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("in-view", entry.isIntersecting);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => observer.observe(el));

    // Content blocks without their own animation rise into view once, with a small stagger.
    const rise = document.querySelectorAll<HTMLElement>(
      ".page.active .findings > *, .page.active .fa-flat > *, .page.active details.acc, .page.active .quick-checks, .page.active table.data:not(.a11y-table), .page.active .chart-note, .page.active .hz-findings > *"
    );
    rise.forEach((el, i) => {
      el.classList.add("mr-rise");
      el.style.setProperty("--mr-d", `${(i % 4) * 90}ms`);
    });
    const riser = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("mr-in"); riser.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    rise.forEach((el) => riser.observe(el));
    return () => { observer.disconnect(); riser.disconnect(); };
  }, [activeTab]);

  const acceptHref = `mailto:${HIZMEDIA_EMAIL}?subject=${encodeURIComponent("Orchid AI: accepting the app and website proposal")}`;

  return (
    <div className={`mr-report ${inter.variable} ${bricolage.variable} ${jetbrainsMono.variable}`}>
      <div className="topbar">
        <div className="wrap">
          <div className="nav">
            <img className="brand-logo" src="/hizmedia-assets/hizmedia-logo.png" alt="Hizmedia" />
            <Link href="/" className="back-link">
              <span aria-hidden="true">←</span> Orchid AI website concept
            </Link>
            <div className="tag">App Proposal &amp; Audit · Orchid AI · December 2026</div>
          </div>
          <div className="prepared-for">
            <span className="meta-chip client-chip"><img src="/orchid/orchid-symbol.png" alt="" className="client-mark" /><b>Prepared for</b> Saleema Mahmood, Founder, Orchid AI</span>
            <span className="meta-chip"><b>Scope</b> Orchid Field app, full build, website redesign included</span>
            <span className="meta-chip"><b>Date</b> 16 December 2026</span>
          </div>
        </div>
      </div>
      <nav className="tabs" aria-label="Report sections">
        <div className="wrap tabs-row">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`tab-btn${t.id === "summary" ? " tab-hiz" : ""}${activeTab === t.id ? " active" : ""}`}
              onClick={() => selectTab(t.id)}
              aria-current={activeTab === t.id ? "page" : undefined}
            >
              {t.label}
            </button>
          ))}
        </div>
        {/* Mobile navbar: current section, progress, and a menu of every section */}
        <div className="tabs-mobile">
          <button type="button" className="tabs-mobile-bar" aria-expanded={menuOpen} aria-controls="mr-section-menu" onClick={() => setMenuOpen((o) => !o)}>
            <span className="tabs-mobile-count">{TABS.findIndex((t) => t.id === activeTab) + 1}/{TABS.length}</span>
            <span className="tabs-mobile-label">{TABS.find((t) => t.id === activeTab)?.label}</span>
            <span className="tabs-mobile-icon" aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
          </button>
          <div className="tabs-mobile-progress" aria-hidden="true"><span style={{ width: `${((TABS.findIndex((t) => t.id === activeTab) + 1) / TABS.length) * 100}%` }} /></div>
          <div id="mr-section-menu" className={`tabs-mobile-menu${menuOpen ? " open" : ""}`}>
            {TABS.map((t, i) => (
              <button key={t.id} type="button" className={`tabs-mobile-item${activeTab === t.id ? " active" : ""}`} onClick={() => selectTab(t.id)}>
                <span>{String(i + 1).padStart(2, "0")}</span>{t.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ============ PAGE 1: OVERVIEW ============ */}
      <div className={`page${activeTab === "overview" ? " active" : ""}`} id="overview">
        <div className="hero">
          <div className="wrap">
            <div className="eyebrow">The opportunity · UK criminal defence</div>
            <h1>The work happens in custody.<br />The software lives <em>on a desk.</em></h1>
            <p className="lede">Orchid already runs real cases for a Birmingham criminal defence practice. We reviewed the live web app (view only), orchidcrm.ai, the apps solicitors already use and Orchid&apos;s four handover documents. Here is where things stand, and what we would build: Orchid Field, an offline app for iPhone and Android, with a redesigned orchidcrm.ai included.</p>
            <div className="hero-cta">
              <MagneticLink className="btn" onClick={() => selectTab("next")}>See the plan &amp; price</MagneticLink>
              <span className="hero-cta-note">The app, with the website redesign included: £7,000 + £450/month</span>
            </div>
            <div className="stat-bar">
              <div className="stat"><CountUp value={382} className="num" /><div className="label">Live cases, all keyed in by hand</div><div className="foot">0 created by the AI voice agent so far</div></div>
              <div className="stat"><CountUp value={17} className="num" /><div className="label">Security findings in the live app</div><div className="foot">1 critical, 7 high</div></div>
              <div className="stat"><CountUp value={19} className="num" /><div className="label">UX findings in the live app</div><div className="foot">1 critical: an interrupted intake is probably lost</div></div>
              <div className="stat"><CountUp value={18} suffix="s" className="num" /><div className="label">For orchidcrm.ai to show on a phone</div><div className="foot">Largest content paint 17.9s, Lighthouse mobile</div></div>
            </div>
          </div>
        </div>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">App Readiness Score</div>
              <h2>39 out of 100. A strong engine, not yet ready to go mobile.</h2>
              <p>Our weighted score for how ready Orchid is to put on a phone today. The code and the office workflow are good; hosting, logins and field use pull it down. Every point below is fixable, and most are already in Orchid&apos;s own plan.</p>
            </div>
            <div className="readiness">
              <div className="readiness-score">
                <RingGauge score={39} max={100} color="var(--hz-teal)" />
                <div className="readiness-cap">Weighted across six areas. Our judgement from a read-only review, not a lab measurement.</div>
              </div>
              <div className={`chart${readinessIn ? " in-view" : ""}`} ref={readinessRef}>
                {READINESS.map((r, i) => (
                  <div className="bar-row" key={r.area}>
                    <div className="rank-badge">{i + 1}</div>
                    <div className="name">{r.area}<span className="weight-tag">{r.weight}% weight</span></div>
                    <div className="bar-track"><div className="bar-fill" style={{ width: `${r.score}%` }}></div></div>
                    <div className="val">{r.score}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Four findings that shape the whole plan</div>
              <h2>The product is real. The phone, the hosting and the website haven&apos;t caught up.</h2>
            </div>
            <div className="findings">
              <div className="finding">
                <div className="who">Hosting</div>
                <span className="finding-stat">Critical · S1</span>
                <h3>Live case data sits on the old vendor&apos;s shared server.</h3>
                <p>With firm-to-firm separation switched off. Orchid&apos;s Day-1 plan fixes it, and the app waits for it.</p>
                <button type="button" className="finding-link" onClick={() => selectTab("audit")}>See the security audit <span aria-hidden="true">→</span></button>
              </div>
              <div className="finding">
                <div className="who">Field UX</div>
                <span className="finding-stat">0 of about 20 fields required</span>
                <h3>An interrupted intake is probably lost.</h3>
                <p>No draft, no leave warning, no offline, at the exact moment Orchid calls a phone task.</p>
                <button type="button" className="finding-link" onClick={() => selectTab("platform")}>See today vs the app <span aria-hidden="true">→</span></button>
              </div>
              <div className="finding">
                <div className="who">Website</div>
                <span className="finding-stat">SEO, GEO, AEO: 11 of 30</span>
                <h3>The site promises more than the system does today.</h3>
                <p>&ldquo;UK hosted&rdquo;, 12 stages, six firm logos and a privacy link to &ldquo;#&rdquo;. Solicitors check.</p>
                <button type="button" className="finding-link" onClick={() => selectTab("audit")}>See the site audit <span aria-hidden="true">→</span></button>
              </div>
              <div className="finding">
                <div className="who">Market</div>
                <span className="finding-stat">LEAP, 1-star: &ldquo;Useless for Legal Aid&rdquo;</span>
                <h3>The big apps don&apos;t do legal aid police station work.</h3>
                <p>The one offline police station app we found was built by a single firm for itself.</p>
                <button type="button" className="finding-link" onClick={() => selectTab("market")}>See the competitor apps <span aria-hidden="true">→</span></button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ============ PAGE 2: MARKET & COMPETITOR APPS ============ */}
      <div className={`page${activeTab === "market" ? " active" : ""}`} id="market">
        <section style={{ borderTop: "none" }}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Apps UK solicitors already have</div>
              <h2>The ratings belong to practice management apps.</h2>
              <p>Every legal app we could find on the UK App Store that a criminal defence firm might use, by number of ratings.</p>
            </div>
            <div className={`chart${chartIn ? " in-view" : ""}`} ref={chartRef}>
              {COMPETITORS.map((c, i) => (
                <div className={`bar-row${c.hi ? " hi" : ""}`} key={c.name}>
                  <div className="rank-badge">{c.hi ? "•" : i + 1}</div>
                  <div className="name">{c.name}{c.hi && <span className="you-tag">Yours</span>}</div>
                  <div className="bar-track"><div className="bar-fill" style={{ width: `${Math.max((c.count / 486) * 100, c.count ? 0.8 : 0)}%` }}></div></div>
                  <div className="val">{c.hi ? "New" : c.count}</div>
                </div>
              ))}
            </div>
            <p className="chart-note">Rating counts from the App Store (GB), checked 16 December 2026. iAttend and Bullseye were announced in the legal press as police station apps but we couldn&apos;t find either in the App Store.</p>
            <table className="data wide">
              <thead>
                <tr><th>App</th><th>App Store (GB)</th><th>Google Play</th><th>Last update</th><th>What it is</th></tr>
              </thead>
              <tbody>
                <tr><td>LEAP</td><td>4.5 (486)</td><td>3.4 (153)</td><td>23 Nov 2026</td><td>Practice management for law firms</td></tr>
                <tr><td>Clio</td><td>4.7 (199)</td><td>4.6 (758)</td><td>11 Dec 2026</td><td>Practice management for law firms</td></tr>
                <tr><td>Crime QRH</td><td>4.9 (160)</td><td>Not checked</td><td>Not recorded</td><td>Paid criminal law reference (£4.99)</td></tr>
                <tr className="self"><td>CaseRatio Offline (New)</td><td>5.0 (1)</td><td>Listed</td><td>3 Jul 2026</td><td>A criminal firm&apos;s own offline police station app</td></tr>
                <tr><td>Tuckers Criminal Solicitors</td><td>2.3 (3)</td><td>Not checked</td><td>2 May 2025</td><td>A firm&apos;s app for its own clients</td></tr>
                <tr><td>OspreyApproach</td><td>4.0 (4)</td><td>Not checked</td><td>2021</td><td>Case management</td></tr>
                <tr><td>Actionstep</td><td>1.0 (1)</td><td>Not checked</td><td>2021</td><td>Practice management</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">What solicitors say about the big two</div>
              <h2>Built for private client billing, and it shows.</h2>
              <p>Quoted from 1 and 2-star App Store (GB) reviews. The complaints are about legal aid, sign-in and speed: the three things Orchid Field is designed around.</p>
            </div>
            <div className={`pack-grid${packIn ? " in-view" : ""}`} ref={packRef}>
              <div className="pack-card">
                <div className="pack-status gap">LEAP · low review</div>
                <div className="kw">Legal aid time</div>
                <div className="headline">&ldquo;Useless for Legal Aid time recording&rdquo;</div>
                <p className="miss">&ldquo;...cannot cope with entering anything other than private rates.&rdquo;</p>
              </div>
              <div className="pack-card">
                <div className="pack-status gap">LEAP · low review</div>
                <div className="kw">Client details</div>
                <div className="headline">&ldquo;Cannot record any legal aid time recordings&rdquo;</div>
                <p className="miss">&ldquo;...cannot see DOB of client or their National Insurance number.&rdquo;</p>
              </div>
              <div className="pack-card">
                <div className="pack-status gap">Clio · low review</div>
                <div className="kw">Sign-in</div>
                <div className="headline">&ldquo;Pathetic MFA&rdquo;</div>
                <p className="miss">Two-factor sign-in that gets in the way. Orchid Field asks for 2FA once, then Face ID or fingerprint.</p>
              </div>
              <div className="pack-card">
                <div className="pack-status gap">Clio · low review</div>
                <div className="kw">Speed</div>
                <div className="headline">&ldquo;App so slow is unusable&rdquo;</div>
                <p className="miss">Orchid Field reads from the phone first, so the rep&apos;s own cases open with or without signal.</p>
              </div>
            </div>
          </div>
        </section>

        <section style={{ borderBottom: "none" }}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">What the gap means for Orchid</div>
              <h2>Firms want this badly enough to build their own.</h2>
            </div>
            <div className="fa-flat">
              <div className="fa-item"><div className="f-title">The closest thing to Orchid Field is one firm&apos;s in-house app</div><div className="f-ev"><b>Evidence</b>CaseRatio Offline (New), published by Tuckers, is an offline police station app updated in July 2026 and also on Google Play. It has one rating.</div><div className="f-rec"><b>What it means</b>The need is real. A firm with Orchid gets it without building and maintaining an app of its own.</div></div>
              <div className="fa-item"><div className="f-title">The big two leave legal aid behind</div><div className="f-ev"><b>Evidence</b>LEAP and Clio have the ratings, but their low reviews name legal aid time, client identifiers, sign-in and speed.</div><div className="f-rec"><b>What it means</b>Orchid Field should lead with legal aid: the attendance, the 45-minute callback and the time, captured in the custody suite.</div></div>
              <div className="fa-item"><div className="f-title">Announced is not shipped</div><div className="f-ev"><b>Evidence</b>Two police station apps announced in the legal press weren&apos;t in the App Store when we checked.</div><div className="f-rec"><b>What it means</b>A working pilot in real custody suites is a stronger story than a launch announcement. The plan ends with one.</div></div>
            </div>
            <div className="scope-note">Nothing we found combines legal aid case management with offline police station work in one app. That is Orchid Field&apos;s position, for firms that already run Orchid.</div>
          </div>
        </section>
      </div>

      {/* ============ PAGE 3: APP & SITE AUDIT ============ */}
      <div className={`page${activeTab === "audit" ? " active" : ""}`} id="audit">
        <section style={{ borderTop: "none" }}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">The live web app and orchidcrm.ai</div>
              <h2>A good product is no use if no one can see it.</h2>
              <p>Orchid&apos;s engine is strong: the code is well built and a live firm runs real cases on it. But buyers can&apos;t find it in search, the website hides it behind slow pages and claims they can&apos;t check, and the AI agent&apos;s work doesn&apos;t show. Reps can&apos;t use it where the work happens, either. So this audit starts with being seen, then covers the app itself.</p>
            </div>
            <div className="findings">
              <div className="finding">
                <div className="who">Search</div>
                <span className="finding-stat">4 indexable pages</span>
                <h3>Google and AI search barely see it.</h3>
                <p>No sitemap, no robots.txt and no structured data on any page.</p>
              </div>
              <div className="finding">
                <div className="who">On a phone</div>
                <span className="finding-stat">17.9s to show</span>
                <h3>The site opens with a blank purple block.</h3>
                <p>A 6 MB home page, with photos of 1.8 to 3.1 MB each.</p>
              </div>
              <div className="finding">
                <div className="who">Trust</div>
                <span className="finding-stat">Privacy link: &ldquo;#&rdquo;</span>
                <h3>Solicitors check, and find gaps.</h3>
                <p>No About, Privacy or company details, and claims that run ahead of the system.</p>
              </div>
              <div className="finding">
                <div className="who">In the product</div>
                <span className="finding-stat">U8 · High</span>
                <h3>The AI agent&apos;s best work doesn&apos;t show.</h3>
                <p>The dashboard says it&apos;s taking calls, but shows no calls answered or intakes created.</p>
              </div>
            </div>

            <div className="audit-sub" style={{ marginTop: 48 }}>Priority summary: 36 findings in the live app, plus the website</div>
            <div className={`donut-row${donutRowIn ? " in-view" : ""}`} ref={donutRowRef}>
              <div className="donut-wrap">
                <DonutChart segments={[
                  { pct: 5.6, color: "var(--hz-teal)" },
                  { pct: 38.9, color: "var(--hz-clay)" },
                  { pct: 38.9, color: "rgba(11, 24, 55, 0.32)" },
                  { pct: 16.6, color: "rgba(11, 24, 55, 0.12)" },
                ]} />
                <div className="donut-label"><CountUp value={36} className="n" /><div className="t">App findings</div></div>
              </div>
              <div className="legend">
                <div className="li"><div className="dot critical"></div><div className="lbl">Critical</div><div className="cnt">2 findings</div></div>
                <div className="li"><div className="dot high"></div><div className="lbl">High</div><div className="cnt">14 findings</div></div>
                <div className="li"><div className="dot medium"></div><div className="lbl">Medium</div><div className="cnt">14 findings</div></div>
                <div className="li"><div className="dot low"></div><div className="lbl">Low</div><div className="cnt">6 findings</div></div>
              </div>
            </div>
            <div className={`issue-list${issueListIn ? " in-view" : ""}`} ref={issueListRef}>
              <div className="issue-row"><div className="it">S1 · Live case data on the old vendor&apos;s shared staging server, separation off</div><span className="pri critical">Critical</span></div>
              <div className="issue-row"><div className="it">U1 · An interrupted intake is probably lost</div><span className="pri critical">Critical</span></div>
              <div className="issue-row"><div className="it">S4 · No security headers, with week-long tokens in local storage</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">S6 · Shared role logins hide who did what</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">S8 · AI gets unredacted client data, no retention agreement yet</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">U2 · No required fields on intake, not even a name</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">Website · Claims run ahead of the system; privacy link goes nowhere</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">Website · Looks &ldquo;very AI&rdquo; and takes 17.9s to show on a phone</div><span className="pri high">High</span></div>
              <div className="issue-row"><div className="it">U19 · No offline signal at all: no manifest, no service worker</div><span className="pri low">Low</span></div>
            </div>
            <div className="scope-note"><b>How we looked:</b> this is a live system holding real criminal defence records, so we only looked. We loaded pages and read them, and didn&apos;t type in a field, submit a form, probe the API or change a setting. Labels: <b>Observed</b> means we saw it; <b>Orchid&apos;s brief</b> means Orchid&apos;s own code review reports it; <b>To validate</b> means a strong lead for a test on a copy with dummy data. No client names or personal details appear here.</div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">1. Being seen: orchidcrm.ai and search</div>
              <h2>Firms can&apos;t buy what they can&apos;t find.</h2>
              <p>Partners look for software in Google, in AI assistants such as ChatGPT and on their phones. Today orchidcrm.ai gives them four indexable pages, no sitemap, no structured data and a main image that takes 17.9 seconds to appear on a phone. When they do find it, missing pages and unchecked claims give them reasons to doubt it. SEO, GEO and AEO together score 11 out of 30.</p>
            </div>
            <div className={`tile-grid${seoTileIn ? " in-view" : ""}`} ref={seoTileRef}>
              <div className="tile"><div className="tl">SEO</div><div className="tv">4 / 10</div></div>
              <div className="tile"><div className="tl">GEO (AI search)</div><div className="tv">3 / 10</div></div>
              <div className="tile"><div className="tl">AEO (answers)</div><div className="tv">4 / 10</div></div>
              <div className="tile"><div className="tl">Indexable pages</div><div className="tv">4</div></div>
              <div className="tile"><div className="tl">robots, sitemap, llms.txt</div><div className="tv">All 404</div></div>
              <div className="tile"><div className="tl">Structured data</div><div className="tv">None</div></div>
              <div className="tile"><div className="tl">Home images without alt</div><div className="tv">17 of 19</div></div>
              <div className="tile"><div className="tl">Lighthouse performance</div><div className="tv">62 / 67</div></div>
            </div>
            <div className="fa-flat">
              <div className="fa-item"><div className="f-title"><span className="pri high">High</span> Claims run ahead of the system</div><div className="f-ev"><b>Evidence</b>&ldquo;UK hosted&rdquo; (live data is on shared staging today, S1), &ldquo;ISO 27001 aligned&rdquo;, &ldquo;pseudonymised before every AI call&rdquo; (the audit found unredacted data, S8), a &ldquo;12-stage workflow&rdquo; (there are 13), six firm logos under &ldquo;Trusted by&rdquo; with one firm live, WhatsApp (off by default) and &ldquo;Powered by LexFlow&rdquo; in the footer.</div><div className="f-rec"><b>Fix</b>Say only what&apos;s true today and add the rest after Phase 0. For a product selling compliance to law firms, the site must match the system exactly.</div></div>
              <div className="fa-item"><div className="f-title"><span className="pri high">High</span> The pages buyers check first are missing</div><div className="f-ev"><b>Evidence</b>/about, /contact, /privacy and /terms all return 404. The Privacy Policy link is &ldquo;#&rdquo; while the demo form collects personal data. No company number or registered office anywhere.</div><div className="f-rec"><b>Fix</b>About, Contact, Privacy and Terms pages, and company details in the footer.</div></div>
              <div className="fa-item"><div className="f-title"><span className="pri medium">Medium</span> Search engines get no map</div><div className="f-ev"><b>Evidence</b>robots.txt, sitemap.xml and llms.txt return 404. No structured data on any page. /security has 315 words, though it&apos;s the page buyers check most.</div><div className="f-rec"><b>Fix</b>Crawl files; Organization, SoftwareApplication and FAQ markup; fuller pages for the workflow, legal aid billing and security.</div></div>
              <div className="fa-item"><div className="f-title"><span className="pri medium">Medium</span> Unknown addresses confuse Google</div><div className="f-ev"><b>Evidence</b>The 404 page points its canonical at the homepage and carries both &ldquo;noindex&rdquo; and &ldquo;index, follow&rdquo;.</div><div className="f-rec"><b>Fix</b>A plain 404 with noindex only.</div></div>
            </div>
            <p className="quick-checks-note">Already right: titles on the home page are on target, share cards are complete on every page, and the language is set to en-GB.</p>

            <div className="audit-sub">Design and first impression</div>
            <FindingGroups items={SITE_DESIGN} label="The website" />
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">2. The app: mobile UX</div>
              <h2>Built for the desk, used in a cell block.</h2>
              <p>The office side reads well: labels match how criminal lawyers talk, the file opening sheet shows where each field came from, and there were no console errors. The trouble is the moment Orchid itself calls mobile: a rep in a custody suite, interrupted, on a phone, with patchy signal.</p>
            </div>
            <FindingGroups items={UX} label="The web app" />

            <div className="audit-sub">How the scenarios came out</div>
            <table className="data">
              <thead>
                <tr><th>Scenario</th><th>Result</th><th>What we found</th></tr>
              </thead>
              <tbody>
                <tr><td>New hire onboarding</td><td>3 of 5</td><td>A trained legal aid rep finds intake in 3 taps. No guided start, and the acronyms block anyone new.</td></tr>
                <tr><td>What changed?</td><td>3 of 5</td><td>Overdue callbacks and recent cases are well placed. No &ldquo;since your last visit&rdquo; view, because logins are shared.</td></tr>
                <tr><td>Wrong turn recovery</td><td>Partly tested</td><td>The sidebar is always one tap away. Opening a case takes an extra tap to reach the right stage (U3).</td></tr>
                <tr><td>Interrupted workflow</td><td>Not run</td><td>Needs typing into the form. The signals point to data loss (U1).</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">3. Security</div>
              <h2>Move house first.</h2>
              <p>The application is well built. Its weak points are where it runs and how people sign in. Phone work should wait until every critical and high item is closed, because putting this data on phones multiplies each one. Most of these are already in Orchid&apos;s Day-1 brief.</p>
            </div>
            <FindingGroups items={SECURITY} label="The web app" />
            <div className="fa-flat" style={{ marginTop: 24 }}>
              <div className="fa-item"><div className="f-title"><span className="pri medium">Website · Medium</span> orchidcrm.ai sends HSTS and nothing else</div><div className="f-ev"><b>Evidence</b>No Content-Security-Policy, frame protection or other security headers, on a site that sells compliance. <span className="f-src">Observed</span></div><div className="f-rec"><b>Fix</b>The full header set on the new site from day one.</div></div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">4. Technical readiness</div>
              <h2>Offline: what&apos;s possible, and what isn&apos;t.</h2>
              <p>&ldquo;Make it an offline app&rdquo; can&apos;t mean the whole platform: the voice agent, AI drafting, letters, e-signatures and claims run on servers by design. The job that really happens without signal is the rep&apos;s, at the police station. So the plan is an offline-first field app for reps, and the office keeps the web app.</p>
            </div>
            <div className={`tile-grid${tileGridIn ? " in-view" : ""}`} ref={tileGridRef}>
              <div className="tile"><div className="tl">Offline today</div><div className="tv">None</div></div>
              <div className="tile"><div className="tl">Web manifest / service worker</div><div className="tv">None</div></div>
              <div className="tile"><div className="tl">Slowest dashboard call</div><div className="tv">2.6s</div></div>
              <div className="tile"><div className="tl">Case rows per page</div><div className="tv">382</div></div>
              <div className="tile"><div className="tl">Stage rules enforced</div><div className="tv">In the browser</div></div>
              <div className="tile"><div className="tl">Scheduled jobs</div><div className="tv">One process</div></div>
              <div className="tile"><div className="tl">Refresh token</div><div className="tv">7 days, localStorage</div></div>
              <div className="tile"><div className="tl">Stack</div><div className="tv">Next.js + NestJS</div></div>
            </div>

            <table className="data wide">
              <thead>
                <tr><th>Feature</th><th>Offline on the phone?</th><th>How it would work</th></tr>
              </thead>
              <tbody>
                {OFFLINE.map(([a, b, c]) => (
                  <tr key={a} className={b.startsWith("Yes") ? "self" : undefined}><td>{a}</td><td><b>{b}</b></td><td>{c}</td></tr>
                ))}
              </tbody>
            </table>

            <div className={`root-cause${rootCauseIn ? " in-view" : ""}`} ref={rootCauseRef}>
              <div className="rc-badge">!</div>
              <div className="rc-body">
                <div className="rc-title">What the API needs before a phone can sync</div>
                <p className="rc-desc">Offline only works if the server is the referee. Today some rules live in the browser and some state lives in one process.</p>
                <ul className="rc-symptoms">
                  <li>Stage rules moved to the server (S10)</li>
                  <li>Sync endpoints where every change carries an ID, so retries never duplicate</li>
                  <li>Temporary references, with the real UFN given on sync</li>
                  <li>Per-device sessions that can be revoked, and push notifications</li>
                  <li>A job queue with locking (S15)</li>
                </ul>
                <div className="rc-fix"><b>Plan</b>We build the sync endpoints the app needs, in Orchid&apos;s repository and reviewed by Orchid&apos;s platform team. The exact split of API work is confirmed at scoping, after a code review.</div>
              </div>
            </div>
          </div>
        </section>

        <section style={{ borderBottom: "none" }}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">5. Accessibility</div>
              <h2>Fixable gaps in both the app and the site.</h2>
              <p>Lighthouse scores the site 94 (home) and 90 (platform) for accessibility, and the app gets language and heading order right. These are the gaps that remain.</p>
            </div>
            <table className="data a11y-table">
              <thead>
                <tr><th>Area</th><th>Issue</th><th>Why it matters</th></tr>
              </thead>
              <tbody>
                <tr><td>Image alt text (site)</td><td>17 of 19 home page images have empty alt text.</td><td>Screen reader users miss what the images show, and so do search engines.</td></tr>
                <tr><td>Tap targets (app)</td><td>60 controls on a case record are under 32px in one direction.</td><td>A thumb in a hurry hits the wrong thing, next to Remove and Archive.</td></tr>
                <tr><td>Form fields (app)</td><td>14px inputs zoom the page on iOS; phone fields open the full keyboard.</td><td>Slower, more error-prone entry on the job the app exists for.</td></tr>
                <tr><td>Announcements (app)</td><td>No skip link, no live region for saves and errors, unlabelled selects.</td><td>Screen reader users don&apos;t hear that a save worked or failed.</td></tr>
                <tr><td>Contrast (both)</td><td>The site&apos;s main button is 2.15:1 at its gold end; one app line measured very low.</td><td>Hard to read in bright light or with low vision.</td></tr>
                <tr><td>Dates (app)</td><td>US and UK date orders on different screens.</td><td>11/4 can be read as 11 April in a legal file.</td></tr>
              </tbody>
            </table>
            <div className="scope-note">Orchid Field is built to WCAG 2.2 AA from the start: 16px fields, 44px targets, screen reader labels, Dynamic Type and one en-GB date format.</div>
          </div>
        </section>
      </div>

      {/* ============ PAGE 4: STORE READINESS & ROADMAP ============ */}
      <div className={`page${activeTab === "roadmap" ? " active" : ""}`} id="roadmap">
        <section style={{ borderTop: "none" }}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Store readiness</div>
              <h2>Private first, in Orchid&apos;s own accounts.</h2>
              <p>Orchid Field is for law firm staff, not the public, so it goes out privately: a Custom App through Apple Business Manager and a private app on managed Google Play. Store rules checked against Apple&apos;s and Google&apos;s published policies, 16 December 2026.</p>
            </div>
            <table className="data wide">
              <thead>
                <tr><th>Requirement</th><th>The rule</th><th>Status</th><th>Who</th></tr>
              </thead>
              <tbody>
                {STORE.map(([a, b, c, d]) => (
                  <tr key={a} className={c === "Met by design" || c === "Not needed" ? "self" : undefined}><td><b>{a}</b></td><td>{b}</td><td>{c}</td><td>{d}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="chart-note">Store review times are set by Apple and Google, not by us. We plan for them, and nothing on the release date depends on a review being quick.</p>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">The one dependency</div>
              <h2>Phase 0 is Orchid&apos;s, and it comes first whoever builds the app.</h2>
              <p>Real client records can&apos;t go onto phones while they sit on a shared staging server with separation switched off. The move is in Orchid&apos;s own handover plan and isn&apos;t part of this proposal. We work alongside it: the website doesn&apos;t wait for it, and the app is built against a test firm with dummy data until the cutover.</p>
            </div>
            <div className={`two-col${twoColIn ? " in-view" : ""}`} ref={twoColRef}>
              <div>
                <div className="audit-sub">Phase 0 · Orchid&apos;s plan · 4 to 6 weeks</div>
                <ul className="recommend-list">
                  <li>Orchid-owned AWS London, Vercel, Anthropic (with ZDR), Twilio, Resend and DocuSeal accounts</li>
                  <li>Fix S1 to S5 and S9, rotate every credential, add headers and rate limits</li>
                  <li>Two rehearsals, the 3-hour cutover and 30 days of read-only rollback</li>
                  <li>Named accounts for every user (S6) and real client IPs in the audit log (S7)</li>
                </ul>
              </div>
              <div>
                <div className="audit-sub">Worth doing on the web app meanwhile</div>
                <ul className="recommend-list">
                  <li>Autosave and required fields on New Intake (U1, U2)</li>
                  <li>Open cases on their current stage (U3)</li>
                  <li>View mode with Edit per section and a safe Remove (U4)</li>
                  <li>One date format, server pagination and a safer voice agent switch (U5, U7, U10)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section style={{ borderBottom: "none" }}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Recommended roadmap</div>
              <h2>The app build, with the website done first.</h2>
              <p>Week counts are our estimates for a small senior team. We confirm them after a code review.</p>
            </div>
            <div className={`timeline${timelineIn ? " in-view" : ""}`} ref={timelineRef}>
              <div className="tl-stage"><div className="tl-dot"></div><h5>Weeks 0 to 6 · Website (included)</h5>
                <ul>
                  <li>Content and claims checked against the system</li>
                  <li>Design and build from the concept, in Orchid&apos;s Vercel</li>
                  <li>About, Contact, Privacy, Terms, company details</li>
                  <li>Robots, sitemap, llms.txt, structured data, headers</li>
                  <li>Launch; &ldquo;UK hosted&rdquo; copy switched on after Phase 0</li>
                </ul>
              </div>
              <div className="tl-stage"><div className="tl-dot"></div><h5>About 9 to 12 weeks · App build</h5>
                <ul>
                  <li>Sync endpoints, temporary references, device sessions and push</li>
                  <li>Expo app: sign-in with 2FA, then Face ID or fingerprint</li>
                  <li>Offline intake, attendance and evidence, with a &ldquo;waiting to send&rdquo; list</li>
                  <li>My cases, the 45-minute timer with alerts, remote wipe</li>
                  <li>Built on a test firm; real data only after the cutover</li>
                </ul>
              </div>
              <div className="tl-stage"><div className="tl-dot"></div><h5>2 to 4 weeks · Pilot &amp; private release</h5>
                <ul>
                  <li>TestFlight and Google Play closed testing</li>
                  <li>2 to 3 reps for two weeks in real custody suites</li>
                  <li>Fixes, then release through Apple Business Manager and managed Google Play</li>
                  <li>DPIA for phones, device policy and a one-page guide for reps</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ============ PAGE 5: YOUR APP & WEBSITE ============ */}
      <div className={`page${activeTab === "platform" ? " active" : ""}`} id="platform">
        {activeTab === "platform" && <Platform />}
      </div>

      {/* ============ PAGE 6: NEXT STEPS ============ */}
      <div className={`page${activeTab === "next" ? " active" : ""}`} id="next">
        <section className="fix" style={{ borderTop: "none" }}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">The Orchid Field package</div>
              <h2>What we would actually do.</h2>
            </div>
            <ul className={`fix-list${fixListIn ? " in-view" : ""}`} ref={fixListRef}>
              <li>Build Orchid Field for iPhone and Android: offline intake, attendance and evidence for police station reps</li>
              <li>Build the API pieces the app needs to sync safely, in Orchid&apos;s repository and reviewed by Orchid&apos;s team</li>
              <li>Pilot it with 2 to 3 reps in real custody suites, then release it privately to firms</li>
              <li>Included: a redesigned orchidcrm.ai, light, corporate and led by the real product</li>
              <li>Make every claim on the site match the system, and add the pages and details solicitors check</li>
              <li>Fix the site&apos;s speed, search basics and security headers from day one</li>
              <li>Keep it all running afterwards: updates for new iOS and Android versions, monitoring and site care</li>
            </ul>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">What actually changes</div>
              <h2>Same platform. Now it works where the work is.</h2>
            </div>
            <div className={`transform-strip${transformIn ? " in-view" : ""}`} ref={transformRef}>
              <div className="transform-tile">
                <div className="transform-label">Intake with no signal</div>
                <div className="transform-row"><span className="transform-before">Lost</span><span className="transform-arrow">→</span><span className="transform-after">Saved and queued</span></div>
              </div>
              <div className="transform-tile">
                <div className="transform-label">Who did what, on which phone</div>
                <div className="transform-row"><span className="transform-before">Shared login</span><span className="transform-arrow">→</span><span className="transform-after">Named + device</span></div>
              </div>
              <div className="transform-tile">
                <div className="transform-label">Website claims you can&apos;t back up</div>
                <div className="transform-row"><span className="transform-before">Several</span><span className="transform-arrow">→</span><span className="transform-after">None</span></div>
              </div>
              <div className="transform-tile">
                <div className="transform-label">Map for search engines</div>
                <div className="transform-row"><span className="transform-before">All 404</span><span className="transform-arrow">→</span><span className="transform-after">Sitemap + schema</span></div>
              </div>
            </div>
          </div>
        </section>

        <section style={{ borderTop: "none" }}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">The price</div>
              <h2>One package: the app, with the extras included.</h2>
              <p>One setup fee for the full Orchid Field build. The website redesign, the store set-up and the pilot come with it, and one monthly fee keeps everything running.</p>
            </div>

            <div className={`pkg-grid${pkgGridIn ? " in-view" : ""}`} data-mode="monthly" ref={pkgGridRef}>
              <Spotlight className="pkg-card popular">
                <div className="pkg-tag">The service</div>
                <div className="pkg-name">Orchid Field</div>
                <div className="pkg-title">The app · full build</div>
                <div className="pkg-desc">An offline-first field app for police station reps, on iPhone and Android, added to the platform rather than replacing it.</div>
                <div className="pkg-price-block">
                  <div className="pkg-price-row">
                    <div className="pkg-price-label">Setup, one time</div>
                    <div className="pkg-price-value">£7,000</div>
                  </div>
                  <div className="pkg-price-row">
                    <div className="pkg-price-label">Then, ongoing</div>
                    <div className="pkg-price-value accent">£450<small>/mo</small></div>
                    <div className="pkg-price-note">Terms set out in the contract</div>
                  </div>
                </div>
                <div className="pkg-group">The app</div>
                <ul className="pkg-check">
                  <li>Expo (React Native) app for iOS and Android, one TypeScript codebase</li>
                  <li>2FA sign-in, then Face ID or fingerprint; remote wipe</li>
                  <li>Offline intake, attendance, photos and voice memos</li>
                  <li>My cases, 45-minute timer, push alerts for DSCC referrals</li>
                  <li>The sync endpoints the app needs</li>
                </ul>
                <div className="pkg-btn"><MagneticLink href={acceptHref}>Accept the proposal</MagneticLink></div>
              </Spotlight>

              <Spotlight className="pkg-card">
                <div className="pkg-tag subtle">Included</div>
                <div className="pkg-name">Website</div>
                <div className="pkg-title">orchidcrm.ai · redesign</div>
                <div className="pkg-desc">The concept on the first page of this pitch, built out and launched in Orchid&apos;s own hosting, so the site matches the app it sells.</div>
                <div className="pkg-group">Included</div>
                <ul className="pkg-check">
                  <li>Light, corporate design in Orchid&apos;s navy, orchid and gold</li>
                  <li>Home, Platform, Workflow, Security, App, About, Contact, FAQ</li>
                  <li>Privacy Policy, Terms and company details</li>
                  <li>Every claim checked against the system</li>
                  <li>Compressed images and fast mobile loading</li>
                  <li>Robots, sitemap, llms.txt, structured data and security headers</li>
                </ul>
              </Spotlight>

              <Spotlight className="pkg-card">
                <div className="pkg-tag subtle">Included</div>
                <div className="pkg-name">Release &amp; care</div>
                <div className="pkg-title">Stores, pilot and upkeep</div>
                <div className="pkg-desc">Everything between a finished build and reps using it, and keeping it working afterwards.</div>
                <div className="pkg-group">Included</div>
                <ul className="pkg-check">
                  <li>Store accounts set up in Orchid&apos;s name</li>
                  <li>Pilot with TestFlight and Play closed testing</li>
                  <li>Private release via Apple Business Manager and managed Google Play</li>
                </ul>
                <div className="pkg-group">The monthly fee covers</div>
                <ul className="pkg-check">
                  <li>App updates for new iOS and Android versions</li>
                  <li>Crash and uptime monitoring for the app and site</li>
                  <li>Website care and small content changes</li>
                  <li>Store renewals managed (fees paid by Orchid)</li>
                </ul>
              </Spotlight>
            </div>

            <div className="scope-note"><b>Not in this price:</b> the Phase 0 platform move and hardening (Orchid&apos;s own plan); Apple&apos;s $99 a year and Google&apos;s $25 one-off fees, paid by Orchid into its own accounts; running costs for AWS, Vercel and other services; and fixes to the existing web app.</div>
          </div>
        </section>

        <section style={{ borderTop: "none" }}>
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">Before you decide</div>
              <h2>FAQs</h2>
            </div>
            <div className={`faq-list${faqIn ? " in-view" : ""}`} ref={faqRef}>
              <details className="acc">
                <summary>Who owns the accounts and the code?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>Orchid does. Every account (Apple, Google, Expo, hosting and the domain) is opened in Orchid&apos;s name, and all the code and design is Orchid&apos;s. That matches the contract rules in Orchid&apos;s own hiring guide, including an exit and handover clause.</p>
                </div>
              </details>
              <details className="acc">
                <summary>Why can&apos;t real data reach the app before the migration?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>Because today it sits on a shared staging server with firm-to-firm separation switched off (S1). Copying it onto phones would multiply that risk. We build and test the app against a test firm with dummy data while Phase 0 runs, and connect it to real data only after the cutover.</p>
                </div>
              </details>
              <details className="acc">
                <summary>Is the platform move part of this price?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>No. The move to Orchid-owned AWS London and the Day-1 hardening are Orchid&apos;s Phase 0, and this proposal treats them as a dependency. We&apos;re happy to quote for them separately if that helps.</p>
                </div>
              </details>
              <details className="acc">
                <summary>What do the app stores cost?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>Apple&apos;s Developer Program is $99 a year and needs a D-U-N-S number for an organisation, so it&apos;s worth starting early. Google Play is $25 once. Orchid pays both directly, so the accounts are Orchid&apos;s from day one.</p>
                </div>
              </details>
              <details className="acc">
                <summary>How long will it take?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>The website takes about six weeks and runs alongside Phase 0. The app is roughly 9 to 12 weeks of build, then a 2 to 4 week pilot and release. These are estimates we confirm after a code review, and store review times are set by Apple and Google, not by us.</p>
                </div>
              </details>
              <details className="acc">
                <summary>Could the app go public in the stores later?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>Yes, but Apple only lets you choose private distribution before an app&apos;s first approval, so we settle the choice before the first submission. Private first suits Orchid today: only firm staff use it, and you decide which firms get it.</p>
                </div>
              </details>
              <details className="acc">
                <summary>What happens after I accept?<span className="plus">+</span></summary>
                <div className="acc-body">
                  <p>We ask for read access to the repositories under NDA and a test firm with dummy data, confirm the API split and timings, sign the contract and open the store accounts in Orchid&apos;s name. Website work can start straight away.</p>
                </div>
              </details>
            </div>
          </div>
        </section>

        <div className={`cta${ctaIn ? " in-view" : ""}`} ref={ctaRef}>
          <div className="wrap">
            <div className="cta-flourish">Ready when you are.</div>
            <h2>Let&apos;s take Orchid to the police station.</h2>
            <MagneticLink className="btn" href={acceptHref}>Accept the proposal</MagneticLink>
            <div className="cta-note">Or <a href={BOOK_A_CALL_URL} target="_blank" rel="noopener">book a call</a> to go through it together first.</div>
          </div>
          <div className="wrap">
            <footer className="meta">Methodology: a view-only review of the live Orchid web app on 16 December 2026, using the attack classes from Cloudflare&apos;s open-source security-audit skill (guidance mode) and a UX audit method covering screens, workflows and scenarios; Orchid&apos;s Day-1 Stabilization and Migration Brief, Owner&apos;s Guide, Hiring Guide and Account Checklist; a passive review of orchidcrm.ai (page source, response headers and Lighthouse 12 mobile, simulated); and App Store (GB) and Google Play listings for competitor apps. Code findings marked &ldquo;Orchid&apos;s brief&rdquo; come from Orchid&apos;s own review and haven&apos;t been checked by us. The App Readiness Score is our weighted judgement, not a lab measurement.</footer>
          </div>
        </div>
      </div>

      {/* ============ PAGE 7: EXECUTIVE SUMMARY (HizMedia brand) ============ */}
      <div className={`page${activeTab === "summary" ? " active" : ""}`} id="summary">

        <div className="hz-header">
          <div className="wrap">
            <div className="hz-brand-row">
              <img className="hz-logo" src="/hizmedia-assets/hizmedia-logo.png" alt="Hizmedia" />
              <span className="hz-x" aria-hidden="true">×</span>
              <img className="hz-client-logo" src="/orchid/orchid-logo.png" alt="Orchid AI" />
            </div>
            <div className="hz-doc-tag">Executive Summary · Orchid AI · December 2026</div>
          </div>
        </div>

        <section className="hz-hero" style={{ borderTop: "none" }}>
          <div className={`wrap${execHeroIn ? " in-view" : ""}`} ref={execHeroRef}>
            <div className="hz-eyebrow">The short version</div>
            <h2>Orchid works at the desk. Now let&apos;s make it work at the police station.</h2>
            <p className="hz-lede">Orchid is a well-built platform with a live firm and 382 real cases. The intake it calls a phone task is a desktop form with no offline, the hosting needs to move before any data goes near a phone, and the website promises more than the system does today. This page is the plain summary of what we found and what we would build.</p>

            <div className="hz-stat-bar">
              <div className="hz-stat"><CountUp value={39} suffix="/100" className="hz-num" /><div className="hz-label">App Readiness Score</div><div className="hz-foot">Strong code, weak field use and hosting</div></div>
              <div className="hz-stat"><CountUp value={36} className="hz-num" /><div className="hz-label">Findings in the live app</div><div className="hz-foot">17 security, 19 UX, 2 critical</div></div>
              <div className="hz-stat"><CountUp value={0} className="hz-num" /><div className="hz-label">Offline capability today</div><div className="hz-foot">No manifest, no service worker</div></div>
              <div className="hz-stat"><CountUp value={11} suffix="/30" className="hz-num" /><div className="hz-label">Website search score</div><div className="hz-foot">SEO, GEO and AEO combined</div></div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="hz-sec-head">
              <div className="hz-eyebrow">Four findings</div>
              <h3>What stands between Orchid and the phone.</h3>
              <p>None of this is a mystery. It&apos;s four specific gaps, and Orchid&apos;s own documents already point at most of them.</p>
            </div>
            <div className={`hz-findings${execFindingsIn ? " in-view" : ""}`} ref={execFindingsRef}>
              <div className="hz-finding">
                <span className="hz-finding-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg></span>
                <div className="hz-who">Hosting</div>
                <h4>Live data on a shared server.</h4>
                <p>Case records sit on the previous vendor&apos;s staging server with firm separation off. Orchid&apos;s Phase 0 moves them, and the app connects to real data only after that.</p>
              </div>
              <div className="hz-finding">
                <span className="hz-finding-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="2" width="12" height="20" rx="2" /><line x1="11" y1="18" x2="13" y2="18" /></svg></span>
                <div className="hz-who">Field use</div>
                <h4>The intake is lost if a rep is interrupted.</h4>
                <p>No draft, no required fields, no offline, 14px inputs. Orchid Field saves every field on the phone and sends it when signal returns.</p>
              </div>
              <div className="hz-finding">
                <span className="hz-finding-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><line x1="3" y1="12" x2="21" y2="12" /><path d="M12 3a14 14 0 010 18M12 3a14 14 0 000 18" /></svg></span>
                <div className="hz-who">Website</div>
                <h4>The site runs ahead of the system.</h4>
                <p>Claims that can&apos;t be backed up yet, missing privacy and company pages, 17.9s to show on a phone, and a look that doesn&apos;t suit corporate buyers.</p>
              </div>
              <div className="hz-finding">
                <span className="hz-finding-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg></span>
                <div className="hz-who">Market</div>
                <h4>An open gap in legal aid apps.</h4>
                <p>LEAP and Clio hold the ratings; their low reviews name legal aid. The only offline police station app we found was one firm&apos;s own.</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="hz-sec-head">
              <div className="hz-eyebrow">The path</div>
              <h3>Three stages, with one dependency.</h3>
              <p>Orchid&apos;s Phase 0 moves the platform. Everything we build runs alongside it.</p>
            </div>
            <div className={`hz-path${execPathIn ? " in-view" : ""}`} ref={execPathRef}>
              <div className="hz-path-step">
                <div className="hz-path-dot"></div>
                <div className="hz-step-no">01 · WEEKS 0 TO 6</div>
                <h5>Website first, included</h5>
                <p>The included orchidcrm.ai redesign goes live while Orchid&apos;s Phase 0 moves the platform to its own AWS London account.</p>
              </div>
              <div className="hz-path-step">
                <div className="hz-path-dot"></div>
                <div className="hz-step-no">02 · ABOUT 9 TO 12 WEEKS</div>
                <h5>Build Orchid Field</h5>
                <p>The offline field app for iPhone and Android, plus the sync endpoints it needs, built on a test firm until the cutover.</p>
              </div>
              <div className="hz-path-step">
                <div className="hz-path-dot"></div>
                <div className="hz-step-no">03 · 2 TO 4 WEEKS</div>
                <h5>Pilot and private release</h5>
                <p>2 to 3 reps in real custody suites, then a private release through Apple Business Manager and managed Google Play.</p>
              </div>
            </div>
          </div>
        </section>

        <section style={{ borderBottom: "none" }}>
          <div className="wrap">
            <div className={`hz-feature${execFeatureIn ? " in-view" : ""}`} ref={execFeatureRef}>
              <div className="hz-grid-overlay"></div>
              <div className="hz-glow"></div>
              <div className="hz-feature-inner">
                <div className="hz-flourish">Let&apos;s make it official.</div>
                <h3>Orchid Field, with a new orchidcrm.ai included.</h3>
                <p>A full build of the offline field app for iPhone and Android, piloted with real reps and released privately to firms. Included: a redesigned website whose every claim matches the system. All in Orchid&apos;s own accounts, and kept running afterwards.</p>
                <div className="hz-price-row">
                  <div>
                    <div className="hz-price-tag">Setup, one time</div>
                    <div className="hz-price">£7,000</div>
                  </div>
                  <div>
                    <div className="hz-price-tag">Then, ongoing</div>
                    <div className="hz-price">£450<small>/mo</small></div>
                  </div>
                </div>
                <button type="button" className="hz-btn" onClick={() => selectTab("next")}>See what&apos;s included</button>
              </div>
            </div>
          </div>
        </section>

        <div className="wrap">
          <p className="hz-foot">Methodology: a view-only review of the live Orchid web app, Orchid&apos;s four handover documents, a passive review and Lighthouse test of orchidcrm.ai, and App Store (GB) and Google Play competitor listings, all on 16 December 2026. Full detail sits in the other tabs. Prepared by Hizmedia for Orchid AI.</p>
        </div>

      </div>

      <footer className="mr-footer">
        <div className="wrap">
          <img className="mr-footer-logo" src="/hizmedia-assets/hizmedia-logo.png" alt="Hizmedia" />
          <div className="mr-footer-text">
            <div className="mr-footer-tagline">App proposal &amp; audit, prepared by Hizmedia for Orchid AI</div>
            <div className="mr-footer-copy">© 2026 Hizmedia. Findings based on a review carried out on 16 December 2026. Confidential.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
