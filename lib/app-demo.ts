// Content for the clickable Orchid Field prototype (/app) and the store listings (/app/store).
// Orchid Field is the phone companion to the Orchid AI platform for police station reps
// and duty solicitors: take the DSCC referral, run the attendance offline, record time,
// and sync to Orchid when there is signal. Every person, case and place here is fictional
// sample data; nothing is taken from Orchid's live system.

import type { IconName } from "@/components/AppPrototype";

export type Block =
  | { kind: "hero"; eyebrow?: string; title: string; text?: string; image?: string; cta?: { label: string; to?: string } }
  | { kind: "cards"; title?: string; items: { title: string; meta?: string; image?: string; to?: string }[] }
  | { kind: "list"; title?: string; items: { title: string; meta?: string; badge?: string; to?: string }[] }
  | { kind: "stats"; items: { label: string; value: string }[] }
  | { kind: "text"; title?: string; text: string }
  | { kind: "button"; label: string; to?: string; toast?: string }
  /** A row of tabs, as on the web app's New Intake (Client, Custody / Case, Attendance). */
  | { kind: "segments"; items: { label: string; to?: string; active?: boolean }[] }
  | { kind: "search"; placeholder: string }
  /** Form fields, shown filled or empty. `unknown` adds the web app's "Unknown" tick box (true = ticked). */
  | { kind: "fields"; title?: string; items: { label: string; value?: string; placeholder?: string; required?: boolean; unknown?: boolean; select?: boolean }[] }
  /** The case workflow: every stage, with those before `current` done. `collapse` shows only the stages near the current one. */
  | { kind: "stages"; title?: string; current: number; items: string[]; collapse?: boolean }
  | { kind: "toggle"; label: string; meta?: string; on: boolean }
  | { kind: "bars"; title?: string; items: { label: string; value: number; display?: string }[] };

export type Screen = { id: string; title: string; blocks: Block[] };
export type Tab = { id: string; label: string; icon: IconName; screen: string };

export type AppDemo = {
  /** App name as it appears under the icon (keep it under ~12 characters). */
  name: string;
  /** Square app icon in /public (1024x1024 PNG), or leave out to draw `initials`. */
  iconSrc?: string;
  initials: string;
  tabs: Tab[];
  screens: Record<string, Screen>;
  /** The sample push notification. `to` is the screen it opens. */
  push: { title: string; body: string; to?: string };
  /** The line under the biometric unlock. */
  unlockNote: string;
};

// The case workflow as the web app shows it: stage 0 (case and client details, taken at the
// point of charge) and twelve more, 13 in all.
export const STAGES = [
  "Case and client details",
  "Legal aid application",
  "Legal aid letter",
  "LAA submission and URN",
  "CCDCS download",
  "AI case summary",
  "Disclosure review",
  "Brief to counsel",
  "Defence statement",
  "Court dates and deadlines",
  "Correspondence",
  "SQM and Lexcel compliance",
  "Billing and LAA claim",
];

// The app follows the web app's own sections and words (Dashboard, Cases, New Intake with its
// Client, Custody / Case and Attendance tabs, AI Voice Calls, SaBC Claims, Audit, Team and
// Settings), cut down to what a rep needs on a phone, plus what only a phone can add:
// offline saving, the camera, Face ID and push alerts. Display only: nothing here saves.
export const APP: AppDemo = {
  name: "Orchid Field",
  iconSrc: "/app-icon.png",
  initials: "OF",
  unlockNote: "Your cases and intakes, protected on this phone",
  push: { title: "New DSCC referral", body: "The AI voice agent took a referral for Riverside custody suite. Call back within 45 minutes.", to: "call" },
  tabs: [
    { id: "dashboard", label: "Dashboard", icon: "home", screen: "dashboard" },
    { id: "cases", label: "Cases", icon: "folder", screen: "cases" },
    { id: "intake", label: "New Intake", icon: "plus", screen: "intake" },
    { id: "calls", label: "Calls", icon: "phone", screen: "calls" },
    { id: "more", label: "More", icon: "menu", screen: "more" },
  ],
  screens: {
    dashboard: {
      id: "dashboard",
      title: "Dashboard",
      blocks: [
        { kind: "text", text: "Welcome back, A. Rahman." },
        { kind: "toggle", label: "AI voice agent is taking calls", meta: "DSCC calls answered day and night", on: true },
        { kind: "hero", eyebrow: "Callback timer · 45 minutes", title: "J. Carter · Riverside", text: "Referral 21:40. Call the custody suite back by 22:25. 38 minutes left.", cta: { label: "Open the case", to: "case" } },
        { kind: "stats", items: [
          { label: "New this week", value: "12" },
          { label: "Overdue callbacks", value: "1" },
          { label: "Awaiting solicitor input", value: "3" },
          { label: "Waiting to send", value: "2" },
        ] },
        { kind: "bars", title: "Cases by phase", items: [
          { label: "Police station", value: 14 },
          { label: "Matter intake", value: 9 },
          { label: "Evidence and analysis", value: 8 },
          { label: "Advocacy preparation", value: 6 },
          { label: "Compliance and billing", value: 4 },
        ] },
        { kind: "bars", title: "Funding", items: [
          { label: "Legal aid", value: 92, display: "92%" },
          { label: "Private", value: 8, display: "8%" },
        ] },
        { kind: "list", title: "Recent cases", items: [
          { title: "J. Carter", meta: "Assault (s.47) · Stage 1", badge: "Tonight", to: "case" },
          { title: "M. Osei", meta: "Theft · Stage 6", to: "case" },
          { title: "D. Hughes", meta: "Burglary · Stage 9", to: "case" },
        ] },
      ],
    },
    cases: {
      id: "cases",
      title: "Cases",
      blocks: [
        { kind: "search", placeholder: "Search name, UFN or offence" },
        { kind: "segments", items: [{ label: "My cases", active: true }, { label: "Needs attention" }, { label: "All" }] },
        { kind: "list", items: [
          { title: "J. Carter", meta: "161226/001 · Assault (s.47) · Stage 1", badge: "Advice call logged", to: "case" },
          { title: "M. Osei", meta: "021226/003 · Theft · Stage 6", badge: "Bail 14 Jan", to: "case" },
          { title: "D. Hughes", meta: "251126/002 · Burglary · Stage 9", badge: "Court 9 Jan", to: "case" },
          { title: "S. Ahmed", meta: "181126/004 · Possession · Stage 4", badge: "RUI", to: "case" },
        ] },
        { kind: "text", text: "Your own open cases, readable offline for 7 days and wiped when you sign out." },
      ],
    },
    case: {
      id: "case",
      title: "J. Carter",
      blocks: [
        { kind: "stats", items: [
          { label: "UFN", value: "161226/001" },
          { label: "Funding", value: "Legal aid" },
        ] },
        { kind: "stages", title: "Workflow", current: 1, items: STAGES, collapse: true },
        { kind: "list", title: "Case and client details", items: [
          { title: "Client", meta: "Jordan Carter · born 04/03/1998" },
          { title: "Custody", meta: "Riverside custody suite · RS/2214/26" },
          { title: "Attendance", meta: "Called back 21:52 · interview 23:10" },
        ] },
        { kind: "list", title: "Documents", items: [
          { title: "Custody record.jpg", meta: "AI tag: custody record · from this phone", badge: "Queued" },
          { title: "Charge sheet.pdf", meta: "AI tag: charge sheet", badge: "Download" },
          { title: "File opening sheet", meta: "Filled in from the intake", badge: "Auto" },
        ] },
        { kind: "list", title: "Letters", items: [
          { title: "Legal aid letter", meta: "Generated in Orchid when you're online" },
          { title: "Client care letter", meta: "Sent 16/12/2026" },
        ] },
        { kind: "button", label: "Photograph a document", toast: "Saved on this phone, encrypted. It uploads with signal." },
      ],
    },
    intake: {
      id: "intake",
      title: "New Intake",
      blocks: [
        { kind: "text", text: "Entry Point. Saved on this phone as you type, and sent to Orchid when you're back online." },
        { kind: "segments", items: [{ label: "Client", active: true }, { label: "Custody / Case", to: "intake-custody" }, { label: "Attendance", to: "intake-attendance" }] },
        { kind: "fields", items: [
          { label: "First name", value: "Jordan", required: true },
          { label: "Last name", value: "Carter", required: true },
          { label: "Date of birth", value: "04/03/1998", unknown: false },
          { label: "Address", unknown: true },
          { label: "Phone", placeholder: "Opens the number pad", unknown: false },
          { label: "National Insurance number", unknown: true },
          { label: "Interpreter needed", value: "No", select: true },
        ] },
        { kind: "button", label: "Next: Custody / Case", to: "intake-custody" },
      ],
    },
    "intake-custody": {
      id: "intake-custody",
      title: "New Intake",
      blocks: [
        { kind: "segments", items: [{ label: "Client", to: "intake" }, { label: "Custody / Case", active: true }, { label: "Attendance", to: "intake-attendance" }] },
        { kind: "fields", items: [
          { label: "Custody station", value: "Riverside custody suite", required: true, select: true },
          { label: "Custody number", value: "RS/2214/26", unknown: false },
          { label: "Offence", value: "Assault (s.47)", required: true, select: true },
          { label: "Time of arrest", value: "21:05", unknown: false },
          { label: "Officer in the case", unknown: true },
          { label: "Time of DSCC call", value: "21:40", required: true },
        ] },
        { kind: "button", label: "Next: Attendance", to: "intake-attendance" },
      ],
    },
    "intake-attendance": {
      id: "intake-attendance",
      title: "New Intake",
      blocks: [
        { kind: "segments", items: [{ label: "Client", to: "intake" }, { label: "Custody / Case", to: "intake-custody" }, { label: "Attendance", active: true }] },
        { kind: "fields", items: [
          { label: "Called back", value: "21:52" },
          { label: "Disclosure", value: "Received from the officer" },
          { label: "Advice", value: "Prepared statement", select: true },
          { label: "Interview", value: "23:10" },
          { label: "Outcome", placeholder: "Bail, RUI, charge or NFA", select: true },
          { label: "Photos", value: "2: custody record, charge sheet" },
        ] },
        { kind: "button", label: "Capture intake", toast: "Captured. It goes to Orchid when you have signal." },
      ],
    },
    calls: {
      id: "calls",
      title: "AI Voice Calls",
      blocks: [
        { kind: "toggle", label: "AI voice agent is taking calls", meta: "Turn off in Settings", on: true },
        { kind: "stats", items: [
          { label: "Calls this week", value: "6" },
          { label: "Intakes created", value: "4" },
        ] },
        { kind: "list", title: "Recent calls", items: [
          { title: "DSCC referral", meta: "16/12/2026 21:40 · Riverside · consent given", badge: "Review", to: "call" },
          { title: "DSCC referral", meta: "15/12/2026 02:14 · Northfield · intake created", badge: "Done", to: "call" },
          { title: "Incomplete call", meta: "14/12/2026 11:47 · caller hung up", badge: "Check" },
        ] },
      ],
    },
    call: {
      id: "call",
      title: "DSCC referral",
      blocks: [
        { kind: "stats", items: [
          { label: "Received", value: "21:40" },
          { label: "Length", value: "3m 12s" },
        ] },
        { kind: "list", title: "What the agent did", items: [
          { title: "Took the referral details", badge: "Done" },
          { title: "Opened a new intake", badge: "Done" },
          { title: "Alerted the solicitor on call", badge: "Done" },
          { title: "Started the 45-minute callback timer", badge: "Live" },
        ] },
        { kind: "text", title: "Transcript", text: "DSCC: Referral for Riverside custody suite. Client Jordan Carter, arrested 21:05 for assault. Agent: Thank you. I've opened an intake and alerted the solicitor on call." },
        { kind: "button", label: "Open the intake", to: "intake" },
      ],
    },
    more: {
      id: "more",
      title: "More",
      blocks: [
        { kind: "list", items: [
          { title: "SaBC Claims", meta: "Bulk claim file for the Legal Aid Agency", to: "sabc" },
          { title: "Time recorded", meta: "Travel, waiting, consultation, interview", to: "time" },
          { title: "Audit", meta: "Uploads, downloads, views and changes", to: "audit" },
          { title: "Team", meta: "Who's in the firm, and their roles", to: "team" },
          { title: "Settings", meta: "Voice agent, letters, references, PIN", to: "settings" },
          { title: "Account", meta: "Face ID, notifications, this phone", to: "account" },
        ] },
      ],
    },
    sabc: {
      id: "sabc",
      title: "SaBC Claims",
      blocks: [
        { kind: "stats", items: [
          { label: "December claims", value: "18" },
          { label: "Ready to submit", value: "15" },
        ] },
        { kind: "list", items: [
          { title: "J. Carter", meta: "Police station attendance", badge: "Draft" },
          { title: "M. Osei", meta: "Police station attendance", badge: "Ready" },
          { title: "D. Hughes", meta: "Magistrates' court", badge: "Ready" },
        ] },
        { kind: "text", text: "Claims build from the case file. The bulk file is sent from the office web app." },
      ],
    },
    time: {
      id: "time",
      title: "Time recorded",
      blocks: [
        { kind: "stats", items: [{ label: "Tonight", value: "2h 10m" }, { label: "Work type", value: "Police station" }] },
        { kind: "list", items: [
          { title: "Travel", meta: "21:55 to 22:20", badge: "25m" },
          { title: "Waiting", meta: "22:20 to 22:45", badge: "25m" },
          { title: "Consultation", meta: "22:45 to 23:05", badge: "20m" },
          { title: "Interview", meta: "Running", badge: "Live" },
        ] },
        { kind: "button", label: "Start travel home", toast: "Travel started. Time saved to J. Carter." },
      ],
    },
    audit: {
      id: "audit",
      title: "Audit",
      blocks: [
        { kind: "segments", items: [{ label: "All", active: true }, { label: "Uploads" }, { label: "Changes" }] },
        { kind: "list", items: [
          { title: "Uploaded Custody record.jpg", meta: "A. Rahman · iPhone · 16/12/2026 22:31" },
          { title: "Captured intake: J. Carter", meta: "A. Rahman · iPhone · 16/12/2026 22:30" },
          { title: "Viewed case 021226/003", meta: "B. Khan · Office web app · 16/12/2026 17:04" },
          { title: "Changed custody number", meta: "C. Patel · Office web app · 16/12/2026 15:12" },
        ] },
        { kind: "text", text: "Every entry names the person and the device." },
      ],
    },
    team: {
      id: "team",
      title: "Team",
      blocks: [
        { kind: "list", items: [
          { title: "A. Rahman", meta: "Police station representative", badge: "On call" },
          { title: "B. Khan", meta: "Solicitor, magistrates' court" },
          { title: "C. Patel", meta: "Crown Court" },
          { title: "D. Lewis", meta: "Admin and accounts" },
          { title: "E. Shah", meta: "Firm admin" },
        ] },
      ],
    },
    settings: {
      id: "settings",
      title: "Settings",
      blocks: [
        { kind: "toggle", label: "AI voice agent", meta: "Answers DSCC calls automatically", on: true },
        { kind: "list", items: [
          { title: "Reference number formats" },
          { title: "DSCC PIN" },
          { title: "Email" },
          { title: "Compliance" },
          { title: "Directory" },
          { title: "Letter templates" },
        ] },
        { kind: "text", text: "Firm settings are changed by the firm admin." },
      ],
    },
    account: {
      id: "account",
      title: "Account",
      blocks: [
        { kind: "list", items: [
          { title: "Face ID and fingerprint" },
          { title: "Notifications", meta: "DSCC referrals, callbacks, court and bail dates" },
          { title: "Saved on this phone", meta: "2 items waiting to send, encrypted" },
          { title: "Sign out of this phone" },
          { title: "Request account deletion", meta: "Your firm admin is told and removes your access" },
        ] },
      ],
    },
  },
};

// Store listing copy. App Store: name 30, subtitle 30, promotional text 170, keywords 100
// (comma separated, not shown), description 4,000. Google Play: title 30, short description
// 80, full description 4,000. Orchid Field is distributed privately to client firms first
// (Apple Business Manager Custom App and managed Google Play), UK only.
export const STORE = {
  developer: "Orchid AI Ltd",
  category: "Business",
  subtitle: "Police station work, offline",
  shortDescription: "Police station intake, cases and the callback timer. Works with no signal.",
  keywords: "police station,legal aid,criminal defence,duty solicitor,attendance,custody,LAA,PACE,solicitor",
  description:
    "Orchid Field is the phone companion to Orchid AI for UK criminal defence firms. It follows the web app your firm already uses, made for a phone in a custody suite.\n\nWhen the AI voice agent takes a DSCC referral, the alert opens the case and the 45-minute callback timer starts. Run New Intake (client, custody and attendance) even with no signal: every field is saved on the phone, encrypted, and sent to Orchid as soon as you are back online.\n\n• Dashboard: callback timer, overdue callbacks and recent cases\n• New Intake that saves as you type, with no signal\n• Your cases and the 13-stage workflow, readable offline\n• Photos of the custody record and charge sheet, uploaded when you have signal\n• Legal aid time recorded as you go\n• Face ID or fingerprint sign-in\n\nFor staff of firms using Orchid AI. Your firm gives you access.",
  whatsNew: "First release.",
  ageRating: "4+ / PEGI 3 (to confirm with the questionnaire)",
  // Draft only: Orchid confirms what the app actually collects before submission.
  privacy: [
    { label: "Contact info", use: "Client details entered by firm staff, for the case (TO CONFIRM)", linked: true },
    { label: "Sensitive info", use: "Offence and custody details, for the case (TO CONFIRM)", linked: true },
    { label: "Photos", use: "Custody records captured for the case (TO CONFIRM)", linked: true },
    { label: "Diagnostics", use: "Crash reports (TO CONFIRM)", linked: false },
  ],
  /** Screen ids from APP.screens to show as store screenshots, in order. */
  screenshots: ["dashboard", "intake", "case", "calls"],
};
