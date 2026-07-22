"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import type { GalleryItem } from "@/lib/content";
import { SmartImage } from "@/components/brand/smart-image";
import { TiltFloat } from "./tilt-float";
import { cn } from "@/lib/utils";

type Slide = { kind: "node"; node: ReactNode } | { kind: "img"; src: string; alt: string };

/**
 * A 3D page-turning book. Turning a page rotates it around the spine (right
 * side, RTL) and reveals the next page beneath. An optional designed cover is
 * rendered as the first page, so even single-image documents become a real,
 * flippable book (designed cover → content spread).
 */
export function Flipbook({
  pages,
  label,
  variant = "landscape",
  coverNode,
}: {
  pages: GalleryItem[];
  label?: string;
  variant?: "landscape" | "portrait";
  coverNode?: ReactNode;
}) {
  const reduce = useReducedMotion();
  const [page, setPage] = useState(0); // number of pages turned

  const slides: Slide[] = [
    ...(coverNode ? [{ kind: "node", node: coverNode } as Slide] : []),
    ...pages.map((p) => ({ kind: "img", src: p.src, alt: p.alt } as Slide)),
  ];
  const total = slides.length;
  const canFlip = total > 1;

  // gentle first-load hint (peek the cover open)
  useEffect(() => {
    if (!canFlip || reduce) return;
    const t = setTimeout(() => setPage((p) => (p === 0 ? 1 : p)), 1000);
    const t2 = setTimeout(() => setPage((p) => (p === 1 ? 0 : p)), 1900);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, [canFlip, reduce]);

  const next = () => setPage((p) => Math.min(p + 1, total - 1));
  const prev = () => setPage((p) => Math.max(p - 1, 0));

  return (
    <div className="flex flex-col items-center">
      <TiltFloat intensity={6} float={!canFlip} className={cn("w-full", variant === "portrait" ? "max-w-md" : "max-w-3xl")}>
        <div
          className={cn(
            "relative mx-auto w-full [transform-style:preserve-3d]",
            variant === "portrait" ? "aspect-[3/4]" : "aspect-[16/11]"
          )}
        >
          {/* base shadow */}
          <div className="absolute inset-x-8 bottom-[-24px] h-10 rounded-[50%] bg-black/60 blur-2xl" />

          {slides.map((sl, i) => {
            const turned = i < page;
            return (
              <motion.div
                key={i}
                className="absolute inset-0 origin-right overflow-hidden rounded-l-xl rounded-r-2xl border border-line shadow-card [backface-visibility:hidden]"
                style={{ zIndex: turned ? i : total - i, transformOrigin: "right center" }}
                initial={false}
                animate={{ rotateY: turned ? -178 : 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative h-full w-full bg-[#f6f7fb]">
                  {sl.kind === "node" ? (
                    sl.node
                  ) : (
                    <SmartImage src={sl.src} alt={sl.alt} fill sizes="(max-width: 768px) 100vw, 720px" className="object-contain" />
                  )}
                  {/* spine shading */}
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/12 to-transparent" />
                  {/* page sheen */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tl from-transparent via-white/0 to-white/25" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </TiltFloat>

      {canFlip && (
        <div className="mt-8 flex items-center gap-4">
          <button
            onClick={next}
            disabled={page >= total - 1}
            aria-label="الصفحة التالية"
            className="grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-white/[0.04] text-fg transition-all hover:bg-brand hover:text-ink-950 disabled:opacity-30 disabled:hover:bg-white/[0.04] disabled:hover:text-fg"
          >
            <ChevronRight size={20} />
          </button>

          <div className="flex items-center gap-2 text-sm text-muted">
            <BookOpen size={15} className="text-brand" />
            <span className="latin tabular-nums">
              {page + 1} / {total}
            </span>
          </div>

          <button
            onClick={prev}
            disabled={page <= 0}
            aria-label="الصفحة السابقة"
            className="grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-white/[0.04] text-fg transition-all hover:bg-brand hover:text-ink-950 disabled:opacity-30 disabled:hover:bg-white/[0.04] disabled:hover:text-fg"
          >
            <ChevronLeft size={20} />
          </button>
        </div>
      )}
      {canFlip && <p className="mt-3 text-xs text-muted-soft">اقلب الصفحات باستخدام الأسهم لتصفّح {label ?? "المستند"}</p>}
    </div>
  );
}
