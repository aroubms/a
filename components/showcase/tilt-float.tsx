"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Mouse-parallax tilt + idle float wrapper. Gives any visual a subtle,
 * premium 3D feeling that responds to the pointer. Falls back to a static
 * container when reduced-motion is preferred.
 */
export function TiltFloat({
  children,
  className,
  intensity = 8,
  float = true,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  float?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [intensity, -intensity]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-intensity, intensity]), { stiffness: 120, damping: 14 });

  if (reduce) return <div className={className}>{children}</div>;

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={cn("[perspective:1600px]", className)}>
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        animate={float ? { y: [0, -10, 0] } : undefined}
        transition={float ? { duration: 8, repeat: Infinity, ease: "easeInOut" } : undefined}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
