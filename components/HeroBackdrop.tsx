"use client";

import { useRef } from "react";
import { m, useScroll, useSpring, useTransform } from "framer-motion";

export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const gridRaw = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const glowRaw = useTransform(scrollYProgress, [0, 1], [0, 92]);
  const gridY = useSpring(gridRaw, { stiffness: 90, damping: 24, mass: 0.5 });
  const glowY = useSpring(glowRaw, { stiffness: 80, damping: 24, mass: 0.5 });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <m.div
        className="hero-parallax grid-backdrop absolute inset-0 opacity-70"
        style={{ y: gridY }}
      />
      <m.div
        className="hero-parallax glow-accent absolute -right-36 -top-56 h-[620px] w-[620px] rounded-full opacity-80"
        style={{ y: glowY }}
      />
    </div>
  );
}
