"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useContentStore } from "@/lib/store";
import { TYPE_LABELS, type ProjectType, type CategoryId } from "@/lib/content";
import { ProjectCard } from "./project-card";
import { SectionHeader } from "@/components/common/section-header";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const TYPE_ORDER: ProjectType[] = [
  "reports",
  "infographics",
  "identity",
  "ui",
  "campaigns",
  "print",
  "environments",
];

// Explore cards pass ?cat=<category>; map it to a starting type filter.
const CAT_TO_TYPE: Record<CategoryId, ProjectType> = {
  infographics: "infographics",
  print: "print",
  ui: "ui",
  logos: "identity",
  campaigns: "campaigns",
  environments: "environments",
};

export function WorkBrowser() {
  const projects = useContentStore((s) => s.content.projects);
  const params = useSearchParams();
  const [active, setActive] = useState<ProjectType | "all">("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const cat = params.get("cat") as CategoryId | null;
    if (cat && CAT_TO_TYPE[cat]) setActive(CAT_TO_TYPE[cat]);
  }, [params]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const typeOk = active === "all" || p.types.includes(active);
      if (!typeOk) return false;
      if (!q) return true;
      const haystack = [p.title, p.titleEn, p.client, p.summary, p.projectType, ...p.tools]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [projects, active, query]);

  return (
    <section id="work" className="section scroll-mt-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px glow-divider" />
      <div className="container">
        <SectionHeader
          eyebrow="المشاريع"
          title="أعمالي كدراسات حالة"
          description="كل مشروع هنا قصة كاملة — من الفكرة والتحدي إلى التفكير التصميمي والأثر. رشّح حسب النوع أو ابحث مباشرة."
        />

        {/* controls */}
        <div className="mt-10 flex flex-col gap-4">
          <div className="relative max-w-md">
            <Search size={17} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-soft" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث في المشاريع…"
              className="pr-11"
              aria-label="ابحث في المشاريع"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="مسح البحث"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-soft hover:text-fg"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 flex items-center gap-1.5 text-xs text-muted-soft">
              <SlidersHorizontal size={13} /> تصفية
            </span>
            <FilterChip label="الكل" activeState={active === "all"} onClick={() => setActive("all")} />
            {TYPE_ORDER.map((t) => (
              <FilterChip
                key={t}
                label={TYPE_LABELS[t]}
                activeState={active === t}
                onClick={() => setActive(t)}
              />
            ))}
          </div>
        </div>

        {/* results */}
        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-16 text-center text-muted">
            لا توجد مشاريع مطابقة. جرّب كلمة بحث أخرى أو أزل التصفية.
          </div>
        )}
      </div>
    </section>
  );
}

function FilterChip({
  label,
  activeState,
  onClick,
}: {
  label: string;
  activeState: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={activeState}
      className={cn(
        "relative rounded-full border px-4 py-2 text-sm transition-all duration-300",
        activeState
          ? "border-brand bg-brand text-ink-950 font-semibold shadow-glow"
          : "border-line bg-white/[0.03] text-muted hover:border-brand/40 hover:text-fg"
      )}
    >
      {label}
    </button>
  );
}
