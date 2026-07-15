"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { MouseEvent, ReactNode } from "react";

export default function MagneticLink({ className, href, children, target, rel }: {
  className: string;
  href: string;
  children: ReactNode;
  target?: string;
  rel?: string;
}) {
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 280, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 280, damping: 20 });

  const move = (event: MouseEvent<HTMLAnchorElement>) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.14);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
  };

  return <motion.a
    className={className}
    href={href}
    target={target}
    rel={rel}
    style={{ x, y }}
    onMouseMove={move}
    onMouseLeave={() => { x.set(0); y.set(0); }}
  >{children}</motion.a>;
}
