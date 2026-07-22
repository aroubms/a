"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { useContentStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/motion/counter";
import { staggerParent, fadeUp } from "@/lib/motion";

export function Hero() {
  const { hero } = useContentStore((s) => s.content);
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
      {/* ---- animated backdrop ---- */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute inset-0 bg-radial-glow" />
        {/* floating geometric glows */}
        {!reduce && (
          <>
            <motion.div
              className="absolute right-[8%] top-[18%] h-72 w-72 rounded-full bg-brand/20 blur-[110px]"
              animate={{ y: [0, -30, 0], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute left-[6%] bottom-[14%] h-80 w-80 rounded-full bg-royal/20 blur-[120px]"
              animate={{ y: [0, 26, 0], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />
          </>
        )}
        {/* thin geometric ring */}
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line [mask-image:radial-gradient(circle,transparent_60%,#000)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
      </div>

      <div className="container">
        <motion.div
          variants={reduce ? undefined : staggerParent}
          initial={reduce ? undefined : "hidden"}
          animate={reduce ? undefined : "show"}
          className="mx-auto max-w-4xl text-center"
        >
          {/* stats first, as requested */}
          <motion.div
            variants={fadeUp}
            className="mx-auto mb-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {hero.stats.map((s) => (
              <div
                key={s.label}
                className="glass rounded-2xl px-3 py-4 text-center transition-colors hover:border-brand/40"
              >
                <div className="text-2xl font-extrabold text-gradient sm:text-3xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1.5 text-[11px] leading-tight text-muted sm:text-xs">{s.label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="mb-6 flex justify-center">
            <span className="eyebrow glass rounded-full px-4 py-1.5">
              <Sparkles size={13} className="text-brand" />
              {hero.role}
            </span>
          </motion.div>

          <motion.h1 variants={fadeUp} className="heading-xl">
            {hero.name}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-balance text-xl font-medium leading-snug text-fg sm:text-2xl md:text-3xl"
          >
            {hero.tagline}
          </motion.p>

          <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted">
            {hero.intro}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="#explore">استكشف أعمالي</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#contact">تواصل معي</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <Link
        href="#about"
        aria-label="انتقل للأسفل"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-soft transition-colors hover:text-brand md:flex"
      >
        <span className="text-[11px]">مرّر للأسفل</span>
        <ArrowDown size={16} className="animate-float" />
      </Link>
    </section>
  );
}
