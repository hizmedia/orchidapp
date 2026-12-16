"use client";

import { useState } from "react";
import DeviceFrame from "@/components/DeviceFrame";
import AppPrototype from "@/components/AppPrototype";
import { APP } from "@/lib/app-demo";

// iPhone and Android side by side, running the same app, with demo controls that
// act on both: send a push notification, go offline. Each phone keeps its own
// navigation, so the client can tap through both at once.
export default function AppShowcase() {
  const [push, setPush] = useState(0);
  const [offline, setOffline] = useState(false);

  const btn = "border border-border bg-background px-4 py-2 font-sans text-xs font-bold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-gold";

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
        <button type="button" className={btn} onClick={() => setPush((n) => n + 1)}>
          Send a test notification
        </button>
        <button type="button" className={btn} aria-pressed={offline} onClick={() => setOffline((o) => !o)}>
          {offline ? "Back online" : "Go offline"}
        </button>
      </div>
      <div className="flex flex-wrap items-start justify-center gap-10">
        <DeviceFrame platform="ios" label="iPhone">
          <AppPrototype app={APP} platform="ios" pushSignal={push} offline={offline} />
        </DeviceFrame>
        <DeviceFrame platform="android" label="Android">
          <AppPrototype app={APP} platform="android" pushSignal={push} offline={offline} />
        </DeviceFrame>
      </div>
      <p className="mx-auto mt-6 max-w-xl text-center font-sans text-xs text-muted">
        A clickable demo with sample data. Unlock, tap through, send a notification. The real app is built once and released to both stores.
      </p>
    </div>
  );
}
