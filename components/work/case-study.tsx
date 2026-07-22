"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Calendar, Layers, UserCircle2, Wrench } from "lucide-react";
import { useContentStore } from "@/lib/store";
import type { Project } from "@/lib/content";
import { CATEGORY_LABELS } from "@/lib/content";
import { SmartImage } from "@/components/brand/smart-image";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { Gallery } from "./gallery";
import { Flipbook } from "@/components/showcase/flipbook";
import { ReportCover } from "@/components/showcase/report-cover";
import { LogoShowcase } from "@/components/showcase/logo-showcase";
import { TiltFloat } from "@/components/showcase/tilt-float";

const NARRATIVE: { key: keyof Project; label: string }[] = [
  { key: "summary", label: "نبذة عن المشروع" },
  { key: "background", label: "خلفية المشروع" },
  { key: "challenge", label: "التحدي" },
  { key: "thinking", label: "التفكير التصميمي" },
  { key: "execution", label: "آلية تنفيذ التصميم" },
  { key: "impact", label: "النتائج والأثر" },
];

export function CaseStudy({ slug, fallback }: { slug: string; fallback: Project | null }) {
  const storeProject = useContentStore((s) => s.content.projects.find((p) => p.slug === slug));
  const projects = useContentStore((s) => s.content.projects);
  const project = storeProject ?? fallback;

  if (!project) return notFound();

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];

  const meta = [
    { icon: Building2, label: "الجهة", value: project.client },
    { icon: Calendar, label: "سنة التنفيذ", value: project.year, latin: true },
    { icon: Layers, label: "نوع المشروع", value: project.projectType },
    { icon: UserCircle2, label: "دوري في المشروع", value: project.role },
  ];

  return (
    <article>
      {/* ---- hero ---- */}
      <header className="relative overflow-hidden pt-28 pb-10">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-60" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-radial-glow" />
        <div className="container">
          <Reveal>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-brand"
            >
              <ArrowRight size={16} />
              كل المشاريع
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Badge variant="brand">{CATEGORY_LABELS[project.category]}</Badge>
              <Badge>
                <span className="latin">{project.year}</span>
              </Badge>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="heading-lg mt-5 max-w-4xl">{project.title}</h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="latin mt-3 text-sm uppercase tracking-widest text-muted-soft">{project.titleEn}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-2xl text-lead">{project.summary}</p>
          </Reveal>
        </div>
      </header>

      {/* ---- key visual (presentation adapts to the project type) ---- */}
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <KeyVisual project={project} />
        </motion.div>
      </div>

      {/* ---- body ---- */}
      <div className="container py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[300px_1fr]">
          {/* sticky meta */}
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="glass rounded-3xl p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-soft">معلومات المشروع</h2>
              <dl className="mt-5 space-y-5">
                {meta.map((m) => (
                  <div key={m.label} className="flex gap-3">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                      <m.icon size={16} />
                    </span>
                    <div>
                      <dt className="text-xs text-muted-soft">{m.label}</dt>
                      <dd className={`mt-0.5 text-sm font-medium leading-snug ${m.latin ? "latin" : ""}`}>
                        {m.value}
                      </dd>
                    </div>
                  </div>
                ))}
                <div className="flex gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                    <Wrench size={16} />
                  </span>
                  <div>
                    <dt className="text-xs text-muted-soft">الأدوات المستخدمة</dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {project.tools.map((t) => (
                        <span key={t} className="latin rounded-full border border-line px-2.5 py-1 text-xs text-muted">
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </aside>

          {/* narrative */}
          <div className="max-w-2xl space-y-10">
            {NARRATIVE.slice(1).map((n, i) => (
              <Reveal key={n.key} delay={i * 0.04}>
                <section>
                  <div className="flex items-center gap-3">
                    <span className="latin text-sm font-bold text-brand">{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px flex-1 bg-line" />
                    <h2 className="text-lg font-bold">{n.label}</h2>
                  </div>
                  <p className="mt-4 text-[17px] leading-loose text-muted">{project[n.key] as string}</p>
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ---- gallery ---- */}
      {project.category !== "logos" && project.gallery.filter((g) => !g.src.startsWith("monogram:")).length > 0 && (
        <section className="border-t border-line bg-ink-900 py-16 md:py-24">
          <div className="container">
            <Reveal>
              <span className="eyebrow">
                <span className="h-px w-6 bg-brand/60" />
                معرض المشروع
              </span>
              <h2 className="heading-lg mt-4">لقطات من التنفيذ</h2>
              <p className="text-lead mt-3 max-w-xl">اضغط أي صورة لعرضها بالحجم الكامل والتنقّل بينها.</p>
            </Reveal>
            <div className="mt-12">
              <Gallery items={project.gallery.filter((g) => !g.src.startsWith("monogram:"))} />
            </div>
          </div>
        </section>
      )}

      {/* ---- next ---- */}
      {next && next.slug !== project.slug && (
        <section className="border-t border-line py-16">
          <div className="container">
            <Link
              href={`/work/${next.slug}`}
              className="group flex flex-col items-start justify-between gap-4 rounded-4xl border border-line bg-ink-850 p-8 transition-all duration-500 hover:border-brand/40 md:flex-row md:items-center md:p-10"
            >
              <div>
                <span className="text-xs text-muted-soft">المشروع التالي</span>
                <h3 className="mt-2 text-2xl font-bold transition-colors group-hover:text-brand-200">{next.title}</h3>
              </div>
              <span className="grid h-12 w-12 place-items-center rounded-full border border-line-strong text-fg transition-all duration-500 group-hover:bg-brand group-hover:text-ink-950">
                <ArrowRight size={20} className="rotate-180" />
              </span>
            </Link>
          </div>
        </section>
      )}
    </article>
  );
}

// --------------------------------------------------------------------------
//  Key visual — the presentation adapts to the kind of work being shown.
// --------------------------------------------------------------------------
function KeyVisual({ project }: { project: Project }) {
  // Logos → mockup scene
  if (project.category === "logos" && project.cover.startsWith("monogram:")) {
    return (
      <div className="rounded-4xl border border-line bg-ink-900 p-6 shadow-card md:p-10">
        <LogoShowcase monogram={project.cover} title={project.title} titleEn={project.titleEn} />
      </div>
    );
  }

  // Print / reports → page-flipping book
  if (project.category === "print") {
    const seen = new Set<string>();
    const pages = [{ src: project.cover, alt: project.title }, ...project.gallery]
      .filter((p) => !p.src.startsWith("monogram:"))
      .filter((p) => (seen.has(p.src) ? false : (seen.add(p.src), true)));
    const portrait = project.slug === "monthly-newsletter";
    const variant = portrait ? "portrait" : "landscape";
    return (
      <div className="rounded-4xl border border-line bg-gradient-to-b from-ink-800/60 to-ink-900 p-6 shadow-card md:p-12">
        <Flipbook
          pages={pages}
          label={project.projectType}
          variant={variant}
          coverNode={
            <ReportCover
              title={project.title}
              titleEn={project.titleEn}
              client={project.client.split("—")[0].trim()}
              year={project.year}
              variant={variant}
            />
          }
        />
      </div>
    );
  }

  // UI → floating device-style frame
  if (project.category === "ui") {
    return (
      <TiltFloat intensity={7} className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-line-strong bg-ink-850 p-3 shadow-card">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
            <SmartImage src={project.cover} alt={project.title} priority sizes="100vw" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-transparent via-transparent to-white/5" />
          </div>
        </div>
      </TiltFloat>
    );
  }

  // Everything else (infographics, campaigns, environments) → tilt/parallax visual
  return (
    <TiltFloat intensity={6}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-4xl border border-line bg-ink-850 shadow-card md:aspect-[16/8]">
        <SmartImage src={project.cover} alt={project.title} priority sizes="100vw" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/20 to-transparent" />
      </div>
    </TiltFloat>
  );
}
