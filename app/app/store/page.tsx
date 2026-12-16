// Copy to app/app/store/page.tsx. The client's app as it would appear in both stores,
// plus the store copy (with character counts) the client can approve.
import { AppStoreListing, PlayStoreListing } from "@/components/StoreListing";
import { APP, STORE } from "@/lib/app-demo";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Your app in the App Store and Google Play",
  description: "How the app will look in both stores, with draft listing copy and privacy details to approve.",
  path: "/app/store",
});

type Store = "App Store" | "Google Play" | "Both stores";
type Field = { label: string; value: string; max: number; store: Store; wide?: boolean; chips?: boolean };

const fields: Field[] = [
  { label: "App name", value: APP.name, max: 30, store: "Both stores" },
  { label: "Subtitle", value: STORE.subtitle, max: 30, store: "App Store" },
  { label: "Short description", value: STORE.shortDescription, max: 80, store: "Google Play", wide: true },
  { label: "Keywords (not shown to users)", value: STORE.keywords, max: 100, store: "App Store", wide: true, chips: true },
];

const storeTag: Record<Store, string> = {
  "App Store": "bg-[#e8f1fd] text-[#0058b0]",
  "Google Play": "bg-[#e6f4ee] text-[#01734f]",
  "Both stores": "bg-mist text-violet",
};

// Character count against the store's limit, as a bar that turns red only if the copy runs over.
function Meter({ length, max }: { length: number; max: number }) {
  const pct = Math.min(100, (length / max) * 100);
  const tone = length > max ? "bg-stop" : "bg-violet";
  return (
    <div className="flex items-center gap-3">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-hairline" aria-hidden>
        <div className={`h-full rounded-full ${tone}`} style={{ width: `${pct}%` }} />
      </div>
      <span className={`shrink-0 font-sans text-xs tabular-nums ${length > max ? "text-stop" : "text-slate"}`}>
        {length} / {max}
      </span>
    </div>
  );
}

// The full description, with its "• " lines shown as a real list.
function Description({ text }: { text: string }) {
  return (
    <div className="flex flex-col gap-4 font-sans text-[0.9375rem] leading-relaxed text-ink">
      {text.split("\n\n").map((block) => {
        const lines = block.split("\n");
        return lines.every((l) => l.startsWith("• ")) ? (
          <ul key={block} className="flex flex-col gap-2">
            {lines.map((l) => (
              <li key={l} className="flex gap-3">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-violet" />
                {l.slice(2)}
              </li>
            ))}
          </ul>
        ) : (
          <p key={block}>{block}</p>
        );
      })}
    </div>
  );
}

export default function StorePage() {
  return (
    <main className="bg-mesh-dark min-h-screen px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h1 data-reveal className="text-center font-display text-4xl font-semibold text-on-dark sm:text-5xl">In the stores</h1>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {/* Side by side, the Play card sets the row height and the longer App Store card scrolls inside it. */}
          <div data-reveal="left" className="lg:relative">
            <div className="lg:absolute lg:inset-y-0 lg:left-1/2 lg:w-full lg:max-w-[430px] lg:-translate-x-1/2 lg:overflow-y-auto lg:overscroll-contain lg:rounded-[28px] lg:[scrollbar-width:thin]">
              <AppStoreListing />
            </div>
          </div>
          <div data-reveal="right"><PlayStoreListing /></div>
        </div>

        <section data-reveal className="mx-auto mt-24 max-w-5xl">
          <div className="text-center">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-brass-soft">Before submission</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-on-dark sm:text-4xl">Listing copy to approve</h2>
            <p className="mx-auto mt-3 max-w-xl font-sans text-[0.9375rem] leading-relaxed text-on-dark/70">
              Draft copy, checked against each store&apos;s character limits. Orchid approves every line before we submit.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.label} className={`flex flex-col gap-4 rounded-2xl bg-paper p-5 sm:p-6 ${f.wide ? "sm:col-span-2" : ""}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-violet">{f.label}</span>
                  <span className={`rounded-full px-2.5 py-1 font-sans text-[11px] font-semibold ${storeTag[f.store]}`}>{f.store}</span>
                </div>
                {f.chips ? (
                  <ul className="flex flex-wrap gap-2">
                    {f.value.split(",").map((k) => (
                      <li key={k} className="rounded-full border border-hairline bg-cream px-3 py-1.5 font-sans text-sm text-ink">{k}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="font-display text-xl font-semibold leading-snug text-ink">{f.value}</p>
                )}
                <div className="mt-auto"><Meter length={f.value.length} max={f.max} /></div>
              </div>
            ))}

            <div className="grid gap-6 rounded-2xl bg-paper p-5 sm:col-span-2 sm:p-8 lg:grid-cols-[240px_1fr] lg:gap-10">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2 lg:flex-col lg:items-start">
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-violet">Full description</span>
                  <span className={`rounded-full px-2.5 py-1 font-sans text-[11px] font-semibold ${storeTag["Both stores"]}`}>Both stores</span>
                </div>
                <Meter length={STORE.description.length} max={4000} />
                <p className="font-sans text-sm leading-relaxed text-slate">The first lines show before &ldquo;more&rdquo; in both stores, so they say what the app is and who it&apos;s for.</p>
              </div>
              <Description text={STORE.description} />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
