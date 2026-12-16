"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { useRef, useState } from "react";

type Variant = "gold" | "primary" | "outline" | "outlineLight";
type Size = "md" | "sm";

const VARIANT_CLASSES: Record<Variant, string> = {
  gold: "bg-gold text-primary hover:shadow-[0_14px_30px_-10px_rgba(209,172,91,0.65)]",
  primary: "bg-primary text-on-dark hover:shadow-[0_14px_30px_-10px_rgba(11,24,55,0.5)]",
  outline:
    "border border-primary/30 text-primary hover:border-primary hover:bg-primary hover:text-on-dark",
  outlineLight:
    "border border-on-dark/30 text-on-dark hover:border-on-dark hover:bg-on-dark hover:text-primary",
};

const SOLID_VARIANTS: Variant[] = ["gold", "primary"];

const SIZE_CLASSES: Record<Size, string> = {
  md: "px-6 py-3 text-sm",
  sm: "px-4 py-2 text-xs",
};

let rippleId = 0;

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const isSolid = SOLID_VARIANTS.includes(variant);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number; size: number }[]>([]);

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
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

  const onClickRipple = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      const id = rippleId++;
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      setRipples((r) => [...r, { id, x, y, size }]);
      setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 650);
    }
    onClick?.(e);
  };

  return (
    <a
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClickRipple}
      {...props}
      className={`btn-magnetic group relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full font-sans font-semibold transition-[color,background-color,border-color,box-shadow] duration-300 ease-out active:shadow-none ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-2 transition-transform duration-300 ease-out group-hover:translate-x-0.5">
        {children}
      </span>
      {isSolid && (
        <>
          <span className="pointer-events-none absolute inset-0 -translate-x-[130%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[130%]" />
          <span className="btn-glow" aria-hidden />
        </>
      )}
      {ripples.map((r) => (
        <span
          key={r.id}
          className={`ripple ${isSolid ? "ripple-light" : "ripple-dark"}`}
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
          aria-hidden
        />
      ))}
    </a>
  );
}
