import DeviceFrame from "@/components/DeviceFrame";
import AppPrototype, { AppIcon } from "@/components/AppPrototype";
import { APP, STORE } from "@/lib/app-demo";

// Mock App Store and Google Play product pages for the client's app, with the
// screenshots rendered live from the prototype. Store chrome is drawn in each store's
// own neutral style (not the client's brand), so it reads as "this is how you will
// look in the store". Ratings show "New": never invent a rating or download count.

function Shots({ platform }: { platform: "ios" | "android" }) {
  return (
    <div className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2">
      {STORE.screenshots.map((id) => (
        <div key={id} className="shrink-0">
          <DeviceFrame platform={platform} scale={0.36}>
            <AppPrototype app={APP} platform={platform} startScreen={id} locked={false} interactive={false} />
          </DeviceFrame>
        </div>
      ))}
    </div>
  );
}

export function AppStoreListing() {
  return (
    <article className="mx-auto w-full max-w-[430px] rounded-[28px] bg-white p-5 font-sans text-[#1d1d1f] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#86868b]">App Store preview</p>
      <div className="flex gap-4">
        <AppIcon app={APP} size={108} />
        <div className="flex min-w-0 flex-col">
          <h3 className="text-[22px] font-semibold leading-tight">{APP.name}</h3>
          <p className="text-[15px] text-[#86868b]">{STORE.subtitle}</p>
          <span className="mt-auto inline-flex w-fit rounded-full bg-[#0071e3] px-5 py-1.5 text-[15px] font-bold text-white">Get</span>
        </div>
      </div>
      <dl className="my-5 grid grid-cols-3 border-y border-[#e5e5ea] py-3 text-center text-[12px] text-[#86868b]">
        <div><dt>Ratings</dt><dd className="text-[17px] font-semibold text-[#1d1d1f]">New</dd></div>
        <div className="border-x border-[#e5e5ea]"><dt>Age</dt><dd className="text-[17px] font-semibold text-[#1d1d1f]">{STORE.ageRating.split(" ")[0]}</dd></div>
        <div><dt>Category</dt><dd className="truncate px-1 text-[13px] font-semibold text-[#1d1d1f]">{STORE.category.split(",")[0]}</dd></div>
      </dl>
      <Shots platform="ios" />
      <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed">{STORE.description}</p>
      <h4 className="mt-6 text-[20px] font-semibold">App Privacy</h4>
      <p className="mt-1 text-[13px] text-[#86868b]">Draft. {STORE.developer} confirms these details before submission.</p>
      <ul className="mt-3 space-y-2">
        {STORE.privacy.map((p) => (
          <li key={p.label} className="rounded-xl bg-[#f5f5f7] px-4 py-3 text-[14px]">
            <span className="font-semibold">{p.label}</span> · {p.use}
            <span className="block text-[12px] text-[#86868b]">{p.linked ? "Linked to you" : "Not linked to you"}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function PlayStoreListing() {
  return (
    <article className="mx-auto w-full max-w-[430px] rounded-[28px] bg-white p-5 font-sans text-[#1f1f1f] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#5f6368]">Google Play preview</p>
      <div className="flex items-center gap-4">
        <AppIcon app={APP} size={72} />
        <div className="min-w-0">
          <h3 className="text-[22px] font-medium leading-tight">{APP.name}</h3>
          <p className="truncate text-[14px] font-medium text-[#01875f]">{STORE.developer}</p>
        </div>
      </div>
      <dl className="my-4 flex justify-around text-center text-[12px] text-[#5f6368]">
        <div><dd className="text-[14px] font-medium text-[#1f1f1f]">New</dd><dt>Reviews</dt></div>
        <div><dd className="text-[14px] font-medium text-[#1f1f1f]">{STORE.ageRating.includes("PEGI") ? `PEGI ${STORE.ageRating.split("PEGI ")[1].split(" ")[0]}` : "Rated"}</dd><dt>Content rating</dt></div>
      </dl>
      <span className="mb-5 block rounded-full bg-[#01875f] py-2.5 text-center text-[14px] font-medium text-white">Install</span>
      <Shots platform="android" />
      <h4 className="mt-5 text-[18px] font-medium">About this app</h4>
      <p className="mt-1 text-[14px] leading-relaxed text-[#444746]">{STORE.shortDescription}</p>
      <h4 className="mt-6 text-[18px] font-medium">Data safety</h4>
      <p className="mt-1 text-[13px] text-[#5f6368]">Draft. Confirmed by the developer in the Play Console before release.</p>
      <ul className="mt-3 space-y-2">
        {STORE.privacy.map((p) => (
          <li key={p.label} className="rounded-2xl border border-[#e0e0e0] px-4 py-3 text-[14px]">
            <span className="font-medium">{p.label}</span> · {p.use}
          </li>
        ))}
      </ul>
    </article>
  );
}
