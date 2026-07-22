"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpLeft } from "lucide-react";
import type { Project } from "@/lib/content";
import { CATEGORY_LABELS } from "@/lib/content";
import { SmartImage } from "@/components/brand/smart-image";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="group h-full"
    >
      <Link
        href={`/work/${project.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink-850 shadow-card transition-all duration-500 ease-premium hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-card-hover"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-ink-800">
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="h-full w-full transition-transform [transition-duration:900ms] ease-premium group-hover:scale-[1.06]">
            <SmartImage src={project.cover} alt={project.title} sizes="(max-width:768px) 100vw, 33vw" />
          </div>
          <span className="absolute right-4 top-4 z-20 rounded-full bg-ink-950/70 px-3 py-1 text-[11px] font-medium text-brand-200 backdrop-blur">
            {CATEGORY_LABELS[project.category]}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="latin text-[11px] font-medium uppercase tracking-widest text-muted-soft">{project.titleEn}</p>
          <h3 className="mt-1.5 text-lg font-bold leading-snug transition-colors group-hover:text-brand-200">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>

          <div className="mt-5 flex items-center justify-between">
            <span className="text-xs text-muted-soft">
              {project.client.split("—")[0].trim()} · <span className="latin">{project.year}</span>
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-fg transition-all duration-500 group-hover:bg-brand group-hover:text-ink-950">
              <ArrowUpLeft size={16} />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
