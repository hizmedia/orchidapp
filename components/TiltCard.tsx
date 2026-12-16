"use client";

import { useRef } from "react";

export default function TiltCard({
  className = "",
  glowColor = "rgba(209,172,91,0.28)",
  children,
}: {
  className?: string;
  glowColor?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--tilt-rx", `${py * -7}deg`);
    el.style.setProperty("--tilt-ry", `${px * 7}deg`);
    el.style.setProperty("--tilt-gx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty("--tilt-gy", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-rx", "0deg");
    el.style.setProperty("--tilt-ry", "0deg");
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`tilt-card ${className}`}
    >
      {children}
      <span className="tilt-glow" style={{ background: `radial-gradient(280px circle at var(--tilt-gx,50%) var(--tilt-gy,50%), ${glowColor}, transparent 65%)` }} aria-hidden />
    </div>
  );
}
