import type { ReactNode } from "react";

// A phone drawn in CSS: iPhone (Dynamic Island, home indicator) or Android (punch-hole
// camera, gesture bar). Device frames are physical objects, so they keep their rounded
// corners even when the client's brand uses square corners.
// The screen is 390 x 844 CSS px (iPhone 15/16 logical size); scale the whole frame
// with the `scale` prop rather than changing the inner size, so layouts stay true.

export type Platform = "ios" | "android";

export default function DeviceFrame({
  platform,
  children,
  scale = 0.78,
  label,
  dark = false,
}: {
  platform: Platform;
  children: ReactNode;
  scale?: number;
  label?: string;
  /** Force white status bar icons. By default they invert against whatever is behind them. */
  dark?: boolean;
}) {
  const ios = platform === "ios";
  const W = 390;
  const H = 844;
  const bezel = ios ? 14 : 11;
  // White + mix-blend "difference" reads dark on light screens and light on dark ones.
  const ink = "#ffffff";
  const blend = dark ? undefined : ("difference" as const);

  return (
    <figure className="flex flex-col items-center gap-3" aria-label={label ?? (ios ? "iPhone preview" : "Android preview")}>
      <div style={{ width: (W + bezel * 2) * scale, height: (H + bezel * 2) * scale }}>
        <div
          className="relative origin-top-left bg-[#0b0b0c] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55),inset_0_0_0_2px_#2a2a2e]"
          style={{
            width: W + bezel * 2,
            height: H + bezel * 2,
            padding: bezel,
            borderRadius: ios ? 62 : 46,
            transform: `scale(${scale})`,
          }}
        >
          {/* side buttons */}
          <span aria-hidden className="absolute -left-[3px] top-[170px] h-[64px] w-[3px] rounded-l bg-[#2a2a2e]" />
          <span aria-hidden className="absolute -right-[3px] top-[220px] h-[96px] w-[3px] rounded-r bg-[#2a2a2e]" />

          <div
            className="relative h-full w-full overflow-hidden bg-background"
            style={{ borderRadius: ios ? 48 : 36, width: W, height: H }}
          >
            {/* status bar */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-center justify-between font-sans text-[15px] font-semibold"
              style={{ height: ios ? 54 : 36, padding: ios ? "16px 34px 0 42px" : "6px 22px 0", color: ink, mixBlendMode: blend }}
            >
              <span>{ios ? "9:41" : "09:41"}</span>
              <StatusIcons color={ink} />
            </div>

            {ios ? (
              <span aria-hidden className="absolute left-1/2 top-[11px] z-50 h-[34px] w-[120px] -translate-x-1/2 rounded-full bg-black" />
            ) : (
              <span aria-hidden className="absolute left-1/2 top-[10px] z-50 h-[14px] w-[14px] -translate-x-1/2 rounded-full bg-black" />
            )}

            <div className="absolute inset-0">{children}</div>

            {/* home indicator / gesture bar */}
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-[8px] left-1/2 z-50 h-[5px] -translate-x-1/2 rounded-full"
              style={{ width: ios ? 134 : 108, background: ink, opacity: 0.85, mixBlendMode: blend }}
            />
          </div>
        </div>
      </div>
      {label && <figcaption className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-muted">{label}</figcaption>}
    </figure>
  );
}

function StatusIcons({ color }: { color: string }) {
  return (
    <span className="flex items-center gap-[6px]" style={{ color }}>
      <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor" aria-hidden>
        <rect x="0" y="8" width="3" height="4" rx="1" />
        <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
        <rect x="10" y="3" width="3" height="9" rx="1" />
        <rect x="15" y="0" width="3" height="12" rx="1" />
      </svg>
      <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor" aria-hidden>
        <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .4 10.4 10.4 0 0 0 .8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4Zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.2-1.3A6.6 6.6 0 0 0 8 4a6.6 6.6 0 0 0-4.6 1.8l1.2 1.3c.9-.8 2.1-1.3 3.4-1.3Zm0 3.6c-.5 0-1 .2-1.3.5L8 11.6l1.3-1.7c-.3-.3-.8-.5-1.3-.5Z" />
      </svg>
      <svg width="27" height="13" viewBox="0 0 27 13" fill="none" aria-hidden>
        <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="currentColor" opacity="0.4" />
        <rect x="2" y="2" width="19" height="9" rx="2" fill="currentColor" />
        <path d="M24.5 4.5v4c.8-.3 1.5-1.1 1.5-2s-.7-1.7-1.5-2Z" fill="currentColor" opacity="0.5" />
      </svg>
    </span>
  );
}
