"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpLeft } from "lucide-react";
import { useContentStore } from "@/lib/store";
import { SmartImage } from "@/components/brand/smart-image";
import { SectionHeader } from "@/components/common/section-header";
import { staggerParent, fadeUp } from "@/lib/motion";

// Fixed display order requested by the brief.
const ORDER = ["infographics", "print", "ui", "logos", "campaigns", "environments"] as const;

export function Explore() {
  const { categories, projects } = useContentStore((s) => s.content);
  const ordered = ORDER.map((id) => categories.find((c) => c.id === id)).filter(Boolean) as typeof categories;

  const countFor = (id: string) => projects.filter((p) => p.category === id).length;

  return (
    <section id="explore" className="section scroll-mt-24">
      <div className="container">
        <SectionHeader
          eyebrow="استكشف أعمالي"
          title="ست بوابات إلى أعمالي"
          description="اختر المجال الذي يهمّك، وادخل إلى مشاريعه كدراسات حالة كاملة — لا مجرد صور."
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 grid gap-5 md:grid-cols-2"
        >
          {ordered.map((cat, i) => (
            <motion.div key={cat.id} variants={fadeUp}>
              <Link
                href={`/work?cat=${cat.id}#work`}
                className="group relative block overflow-hidden rounded-4xl border border-line bg-ink-850 shadow-card transition-all duration-500 ease-premium hover:border-brand/40 hover:shadow-card-hover"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
                  <div className="h-full w-full transition-transform [transition-duration:900ms] ease-premium group-hover:scale-105">
                    <SmartImage
                      src={cat.cover}
                      alt={cat.title}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="brightness-[0.92] transition group-hover:brightness-100"
                    />
                  </div>
                  <span className="absolute right-5 top-5 z-20 rounded-full bg-ink-950/70 px-3 py-1 text-[11px] font-medium text-muted backdrop-blur">
                    <span className="latin">{countFor(cat.id)}</span> مشاريع
                  </span>
                </div>

                <div className="relative z-20 -mt-16 p-6 md:p-7">
                  <p className="latin text-xs font-medium uppercase tracking-widest text-brand-200">{cat.titleEn}</p>
                  <div className="mt-1 flex items-center justify-between gap-4">
                    <h3 className="text-2xl font-bold">{cat.title}</h3>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong bg-white/[0.04] text-fg transition-all duration-500 group-hover:bg-brand group-hover:text-ink-950">
                      <ArrowUpLeft size={18} />
                    </span>
                  </div>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{cat.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
