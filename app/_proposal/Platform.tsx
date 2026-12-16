"use client";

import Image from "next/image";
import Link from "next/link";
import DeviceFrame from "@/components/DeviceFrame";
import AppPrototype from "@/components/AppPrototype";
import { APP } from "@/lib/app-demo";

/*
 * "Your App": what Orchid has today next to what we would build: the app, then the
 * website redesign that comes with it. Facts on the left are measured or observed (16 Dec 2026);
 * the right is the working prototype and the website concept at /.
 */

const panel = "flex flex-col gap-5 rounded-[1.25rem] border border-hairline p-6 sm:p-7";
const tag = "w-fit rounded-full px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase";

function Facts({ items, tone }: { items: [string, string][]; tone: "before" | "after" }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map(([b, t]) => (
        <li key={t} className="flex gap-3 text-[0.9375rem] leading-6">
          <span aria-hidden className={`mt-2 size-2 shrink-0 rounded-full ${tone === "before" ? "bg-stop" : "bg-go"}`} />
          <span>
            <b className="font-semibold">{b}</b> {t}
          </span>
        </li>
      ))}
    </ul>
  );
}

const FEATURES: [string, string, string][] = [
  ["New Intake (Entry Point form)", "Offline intake: client, custody and attendance", "Saves as you type, encrypted on the phone, sends when signal returns"],
  ["Dashboard callback timer", "45-minute call-back clock", "Runs on the phone, with an alert before it expires"],
  ["Document upload on the case record", "Camera capture of the custody record and charge sheet", "Photos stored encrypted, uploaded later, never in the camera roll"],
  ["Cases list (382 rows, one page)", "My cases, read-only offline", "Only the rep's own open cases, for a short window, wiped on sign-out"],
  ["Email sign-in, shared role logins", "Named sign-in with 2FA, then Face ID or fingerprint", "Unlocks offline for a set time; each phone can be revoked by the firm"],
  ["Nothing (no notifications)", "Push alerts for new DSCC referrals", "The referral opens straight on the attendance screen"],
  ["Time recorded later at a desk", "Interview timer and attendance time", "Time captured on the spot, against the attendance"],
];

const JOURNEY: [string, string, string][] = [
  ["Referral arrives", "A call or a dashboard check; nothing on the phone", "Push alert opens the attendance"],
  ["Start the intake", "3 taps to a blank form (good)", "1 tap from the alert or Today"],
  ["Interrupted mid-form", "No draft saved and no leave warning: the work is probably lost (U1)", "Every field saved on the phone as you type"],
  ["No signal in the custody suite", "The page fails to load, with no message (U19)", "Carries on offline; a “waiting to send” list shows what is queued"],
  ["Type a phone number", "Plain text field, 14px, iOS zooms in (U11)", "Number pad, 16px fields, 44px targets"],
  ["Finish and save", "Nothing required: a case can save with no name (U2)", "A short required minimum, everything else can be “Unknown”"],
  ["Back at the office", "Re-key notes, find the case, open the right stage (U3)", "Already synced, with the real UFN assigned by the server"],
];

const APPROACHES = [
  { label: "Not recommended", title: "Wrap the website in an app shell", text: "Quick, but it still needs signal, keeps the web app's security gaps, and Apple rejects apps that are a repackaged website (guideline 4.2)." },
  { label: "Not enough", title: "Progressive web app", text: "Some offline is possible, but iOS can clear its storage and background sync is limited. Fine as a stopgap for the office, not for reps." },
  { label: "Recommended", title: "Expo (React Native) field app", text: "One TypeScript codebase for iPhone and Android, the same language as Orchid, reusing its shared validation code. Encrypted on-device storage, a sync queue, biometrics and push.", on: true },
  { label: "Not recommended", title: "Two native apps", text: "Swift and Kotlin: two codebases and two teams, no code shared with Orchid, and more cost for nothing a rep would notice." },
];

export default function Platform() {
  return (
    <div>
      {/* ---------- THE APP: TODAY VS ORCHID FIELD ---------- */}
      <section style={{ borderTop: "none" }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">The app</div>
            <h2>The rep&apos;s night at the station, today and with Orchid Field.</h2>
            <p>Orchid calls the intake a phone task, but today it is a desktop web form. We didn&apos;t screenshot the live app because it holds real client records, so the left side lists what the audit observed. The right is a working prototype on sample data: tap through it.</p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <div className={`${panel} bg-paper`}>
              <span className={`${tag} bg-stop/10 text-stop`}>Today · the web app on a phone</span>
              <Facts
                tone="before"
                items={[
                  ["0 of about 20", "intake fields are required, not even a name."],
                  ["No draft, no warning:", "an interrupted intake is most likely lost."],
                  ["No offline at all:", "no manifest or service worker; with no signal the page just fails."],
                  ["14px inputs", "make iOS zoom on every field; phone numbers open the full keyboard."],
                  ["382 cases", "render on one page, with 20px-tall links."],
                  ["Shared role logins,", "so the app can't show “my cases” or who did what."],
                ]}
              />
              <div className="mt-auto grid grid-cols-3 gap-3 border-t border-hairline pt-5 text-center">
                {[
                  ["19", "UX findings"],
                  ["1", "critical"],
                  ["2.6s", "slowest dashboard call"],
                ].map(([n, l]) => (
                  <div key={l} className="flex flex-col">
                    <span className="font-display text-[1.75rem] font-semibold">{n}</span>
                    <span className="text-[12px] text-slate">{l}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`${panel} items-center bg-mist`}>
              <span className={`${tag} self-start bg-go/10 text-go`}>With Orchid Field · iPhone and Android</span>
              <div className="mr-proto">
                <DeviceFrame platform="ios" scale={0.62} label="Orchid Field prototype">
                  <AppPrototype app={APP} platform="ios" />
                </DeviceFrame>
              </div>
              <p className="text-center text-[0.875rem] text-slate">Unlock, then try the Dashboard, New Intake and a case. Sample data only.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/app" className="rounded-full bg-ink px-5 py-2.5 font-display text-[0.9375rem] font-semibold text-white!">
                  Open the full prototype
                </Link>
                <Link href="/app/store" className="rounded-full border border-hairline bg-paper px-5 py-2.5 font-display text-[0.9375rem] font-semibold">
                  See the store listings
                </Link>
              </div>
            </div>
          </div>

          <div className="audit-sub" style={{ marginTop: 48 }}>Feature map: web today → app → what the phone adds</div>
          <table className="data wide">
            <thead>
              <tr><th>In the web app today</th><th>In Orchid Field</th><th>What the phone adds</th></tr>
            </thead>
            <tbody>
              {FEATURES.map(([a, b, c]) => (
                <tr key={a}><td>{a}</td><td><b>{b}</b></td><td>{c}</td></tr>
              ))}
            </tbody>
          </table>

          <div className="audit-sub" style={{ marginTop: 48 }}>A rep&apos;s journey, step by step</div>
          <table className="data wide">
            <thead>
              <tr><th>Step</th><th>Today</th><th>In the app</th></tr>
            </thead>
            <tbody>
              {JOURNEY.map(([a, b, c]) => (
                <tr key={a}><td>{a}</td><td>{b}</td><td><b>{c}</b></td></tr>
              ))}
            </tbody>
          </table>
          <p className="chart-note">The office keeps the web app. Conflict checks, AI drafting, letters, e-signatures and LAA claims stay online by design; the app queues them and flags &quot;check when online&quot;.</p>
        </div>
      </section>

      {/* ---------- BUILD APPROACH ---------- */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">How we would build it</div>
            <h2>An addition to Orchid, not a rewrite.</h2>
            <p>Orchid&apos;s own hiring guide calls a rewrite a red flag, and we agree. The field app sits beside the platform and talks to its API.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {APPROACHES.map((a) => (
              <div key={a.title} className={`${panel} bg-paper ${a.on ? "border-2 border-violet" : ""}`}>
                <span className={`${tag} ${a.on ? "bg-violet text-white" : "bg-cream text-slate"}`}>{a.label}</span>
                <h3 className="font-display text-[1.25rem] font-semibold">{a.title}</h3>
                <p className="text-slate">{a.text}</p>
              </div>
            ))}
          </div>
          <div className="scope-note">
            <b>Data on the phone:</b> an encrypted database with keys in the Keychain or Keystore; Face ID or fingerprint to open; only the rep&apos;s own open cases, for a short window; nothing in backups or the camera roll; wiped on sign-out or by a remote wipe; a named user and device ID on every audit entry.
          </div>
        </div>
      </section>

      {/* ---------- THE WEBSITE ---------- */}
      <section>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Included · The website</div>
            <h2>orchidcrm.ai, rebuilt for the people who sign the contract.</h2>
            <p>Partners and practice managers buy Orchid. The current site speaks in AI imagery and claims they can&apos;t check. The redesign keeps Orchid&apos;s navy, orchid and gold, and lets the product do the talking.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
            <div className={`${panel} bg-paper`}>
              <span className={`${tag} bg-stop/10 text-stop`}>Today · orchidcrm.ai on a phone</span>
              <div className="relative mx-auto h-[26rem] w-[13rem] overflow-hidden rounded-[2rem] border-[6px] border-[#0b0b0c] bg-ink">
                <Image src="/orchid/today-mobile-home.jpg" alt="orchidcrm.ai home page on a phone, December 2026" width={412} height={2600} className="w-full" />
              </div>
              <Facts
                tone="before"
                items={[
                  ["17.9s", "for the main image to appear on mobile (Lighthouse, simulated)."],
                  ["6,092 KiB", "home page; photos are 1.8 to 3.1 MB PNGs named .jpg."],
                  ["Privacy Policy", "links to “#”, yet the demo form collects personal data."],
                  ["Six firm logos", "under “Trusted by”, with one firm live."],
                ]}
              />
            </div>
            <div className={`${panel} bg-ink text-white`}>
              <span className={`${tag} bg-white/10 text-orchid-soft`}>The redesign · live concept</span>
              <Link href="/" className="group block overflow-hidden rounded-2xl border border-white/10">
                <Image src="/orchid/concept-home.png" alt="The proposed orchidcrm.ai home page" width={1440} height={1000} className="w-full transition-transform duration-500 group-hover:scale-[1.02]" />
              </Link>
              <Facts
                tone="after"
                items={[
                  ["Product, not stock imagery:", "the matter, the deadlines, the AI draft and the compliance view, on sample data."],
                  ["13 stages,", "matching the platform and Orchid's own documents."],
                  ["Company number, privacy policy and an About page,", "the details solicitors check first."],
                  ["Claims that match the system:", "no logos, no ISO badge, no “pseudonymised” until it's true."],
                  ["Organization, SoftwareApplication and FAQ markup,", "plus robots.txt and a sitemap."],
                ]}
              />
              <Link href="/" className="w-fit rounded-full bg-brass px-5 py-2.5 font-display text-[0.9375rem] font-semibold text-ink!">
                Open the website concept
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PROOF ---------- */}
      <section style={{ borderBottom: "none" }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="eyebrow">Already built and running</div>
            <h2>The website concept follows Drawn, a product we built and run.</h2>
            <p>Drawn (bookdrawn.com) is Hizmedia&apos;s own booking platform for UK blood testing clinics: a Next.js and TypeScript product with patient booking, a clinic dashboard, UK hosting and GDPR paperwork, and a marketing site whose front page is the model for Orchid&apos;s.</p>
          </div>
          <ul className="fix-list in-view">
            <li>Same stack as Orchid&apos;s web app: Next.js, React and TypeScript, so the website and app share types and tooling with the platform</li>
            <li>Health data handled under UK GDPR, with a DPIA, record of processing and breach plan written alongside the product</li>
            <li>Interactive product demos on the front page, built from the real product&apos;s rules rather than screenshots</li>
          </ul>
          <div className="scope-note">To confirm at scoping: which store apps we show as references; repository access under NDA so we can size the API work; and who on Orchid&apos;s platform team owns the sync endpoints the app needs.</div>
        </div>
      </section>
    </div>
  );
}
