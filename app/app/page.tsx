// The clickable Orchid Field prototype on iPhone and Android. Display only, sample data.
import Link from "next/link";
import AppShowcase from "@/components/AppShowcase";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Orchid Field, on iPhone and Android",
  description: "A clickable preview of Orchid Field: the Orchid web app's Dashboard, Cases, New Intake and AI Voice Calls, made for a phone, on iPhone and Android.",
  path: "/app",
});

export default function AppPage() {
  return (
    <main className="bg-mesh-cream min-h-screen px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <p data-reveal className="text-center font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-accent">The app</p>
        <h1 data-reveal style={{ ["--d" as string]: "80ms" }} className="mx-auto mt-3 max-w-3xl text-center font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
          Orchid, in the custody suite. <em className="font-script text-accent">On both phones.</em>
        </h1>
        <p data-reveal style={{ ["--d" as string]: "160ms" }} className="mx-auto mt-4 max-w-2xl text-center font-sans text-base leading-relaxed text-muted">
          Orchid Field follows the web app your team already uses: the Dashboard, Cases, New Intake and AI Voice Calls, made for a phone and
          working with no signal. Sample data only.
        </p>
        <div className="mt-12">
          <AppShowcase />
        </div>
        <p className="mt-12 text-center font-sans text-sm">
          <Link href="/app/store" className="font-bold text-accent underline underline-offset-4">See it in the App Store and Google Play</Link>
        </p>
      </div>
    </main>
  );
}
