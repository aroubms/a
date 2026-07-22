"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MonogramFor } from "@/components/brand/monograms";
import { TiltFloat } from "./tilt-float";

/**
 * Presents a logo (monogram token) across a composed scene of mockups —
 * an app-icon tile, a business card, and an embossed badge — instead of a
 * flat crop, so the mark is shown "in the wild".
 */
export function LogoShowcase({
  monogram,
  title,
  titleEn,
}: {
  monogram: string;
  title: string;
  titleEn: string;
}) {
  const reduce = useReducedMotion();
  const floatA = reduce ? {} : { y: [0, -14, 0] };
  const floatB = reduce ? {} : { y: [0, 12, 0] };

  return (
    <div className="relative mx-auto aspect-[16/11] w-full max-w-3xl">
      {/* ambient glows */}
      <div className="pointer-events-none absolute left-1/4 top-1/3 h-56 w-56 -translate-x-1/2 rounded-full bg-brand/25 blur-[90px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-1/4 h-56 w-56 translate-x-1/2 rounded-full bg-royal/20 blur-[90px]" />

      {/* business card (behind) */}
      <motion.div
        animate={floatB}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="absolute left-[6%] top-[16%] w-[46%] -rotate-6"
      >
        <TiltFloat intensity={10} float={false}>
          <div className="aspect-[16/9] rounded-2xl border border-line-strong bg-gradient-to-br from-ink-700 to-ink-850 p-5 shadow-card">
            <div className="flex h-full flex-col justify-between">
              <div className="h-9 w-9 opacity-90">
                <MonogramFor id={monogram} />
              </div>
              <div>
                <p className="text-[11px] font-bold text-fg">{title}</p>
                <p className="latin text-[8px] uppercase tracking-widest text-muted-soft">{titleEn}</p>
              </div>
            </div>
          </div>
        </TiltFloat>
      </motion.div>

      {/* embossed badge */}
      <motion.div
        animate={floatB}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[12%] right-[10%] w-[22%]"
      >
        <div className="grid aspect-square place-items-center rounded-full border border-line-strong bg-ink-800/80 p-6 shadow-card backdrop-blur">
          <div className="w-3/5 opacity-90">
            <MonogramFor id={monogram} />
          </div>
        </div>
      </motion.div>

      {/* hero app-icon tile (front) */}
      <motion.div
        animate={floatA}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-1/2 w-[40%] -translate-x-1/2 -translate-y-1/2"
      >
        <TiltFloat intensity={12} float={false}>
          <div className="relative aspect-square rounded-[28%] bg-brand-gradient p-8 shadow-[0_30px_80px_-20px_rgba(55,214,195,0.5)]">
            <div className="absolute inset-0 rounded-[28%] bg-ink-950/10" />
            <div className="relative h-full w-full text-ink-950 [filter:drop-shadow(0_4px_8px_rgba(5,6,10,0.25))]">
              <MonogramFor id={monogram} solid />
            </div>
          </div>
        </TiltFloat>
      </motion.div>
    </div>
  );
}
