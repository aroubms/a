"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import type { GalleryItem } from "@/lib/content";
import { SmartImage } from "@/components/brand/smart-image";

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);

  const show = useCallback(
    (i: number) => {
      setIndex((i + items.length) % items.length);
      setZoom(false);
    },
    [items.length]
  );

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowLeft") show(index + 1);
      if (e.key === "ArrowRight") show(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, index, show]);

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {items.map((item, i) => (
          <button
            key={item.src + i}
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-line bg-ink-850"
            aria-label={`تكبير: ${item.alt}`}
          >
            <div className="relative w-full">
              <SmartImage
                src={item.src}
                alt={item.alt}
                fill={false}
                width={800}
                height={1000}
                sizes="(max-width:768px) 100vw, 33vw"
                className="h-auto w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
              />
            </div>
            <span className="absolute inset-0 flex items-center justify-center bg-ink-950/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-brand text-ink-950">
                <ZoomIn size={20} />
              </span>
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/95 backdrop-blur-md"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="absolute right-5 top-5 z-20 grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-white/[0.04] text-fg transition-colors hover:bg-white/10"
              onClick={() => setOpen(false)}
              aria-label="إغلاق"
            >
              <X size={20} />
            </button>

            {items.length > 1 && (
              <>
                <button
                  className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 place-items-center rounded-full border border-line-strong bg-white/[0.04] p-3 text-fg transition-colors hover:bg-white/10 sm:grid"
                  onClick={(e) => {
                    e.stopPropagation();
                    show(index + 1);
                  }}
                  aria-label="السابق"
                >
                  <ChevronRight size={22} />
                </button>
                <button
                  className="absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 place-items-center rounded-full border border-line-strong bg-white/[0.04] p-3 text-fg transition-colors hover:bg-white/10 sm:grid"
                  onClick={(e) => {
                    e.stopPropagation();
                    show(index - 1);
                  }}
                  aria-label="التالي"
                >
                  <ChevronLeft size={22} />
                </button>
              </>
            )}

            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-[86vh] max-w-[92vw] flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`overflow-hidden rounded-2xl border border-line-strong transition-transform duration-300 ${
                  zoom ? "scale-125 cursor-zoom-out" : "cursor-zoom-in"
                }`}
                onClick={() => setZoom((z) => !z)}
              >
                <SmartImage
                  src={items[index].src}
                  alt={items[index].alt}
                  fill={false}
                  width={1400}
                  height={1800}
                  className="max-h-[80vh] w-auto object-contain"
                  priority
                />
              </div>
              <p className="mt-4 text-center text-sm text-muted">
                {items[index].alt}
                {items.length > 1 && (
                  <span className="latin mr-2 text-muted-soft">
                    {" "}
                    · {index + 1}/{items.length}
                  </span>
                )}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
