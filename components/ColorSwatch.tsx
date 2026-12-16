"use client";

import { useState } from "react";

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

export default function ColorSwatch({
  role,
  name,
  hex,
  desc,
  border,
}: {
  role: string;
  name: string;
  hex: string;
  desc: string;
  border?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`Copy ${hex} to clipboard`}
      className="group block w-full cursor-pointer appearance-none border-0 bg-transparent p-0 text-left"
    >
      <div
        className={`relative h-32 ${border ? "border-b border-border" : ""}`}
        style={{ backgroundColor: hex }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-2 right-2.5 text-[10px] font-bold uppercase tracking-[0.08em] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-85"
          style={{ textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}
        >
          Click to copy
        </span>
        <span className={`copy-check ${copied ? "is-visible" : ""}`}>
          <CheckIcon className="h-3.5 w-3.5" />
          Copied
        </span>
      </div>
      <div className="p-4">
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
          {role}
        </p>
        <p className="mt-1 font-display text-lg font-semibold text-foreground">
          {name}
        </p>
        <p className="mt-1 font-sans text-xs tracking-[0.04em] text-accent">
          {hex}
        </p>
        <p className="mt-2 font-sans text-sm leading-relaxed text-foreground">
          {desc}
        </p>
      </div>
    </button>
  );
}
