"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/#about", label: "نبذة عني" },
  { href: "/#expertise", label: "المحتويات" },
  { href: "/#explore", label: "استكشف أعمالي" },
  { href: "/#work", label: "المشاريع" },
  { href: "/#contact", label: "تواصل" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-premium",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="container">
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-4 transition-all duration-500 ease-premium sm:px-5",
            scrolled ? "h-14 glass shadow-card" : "h-16 bg-transparent"
          )}
        >
          <Link href="/" className="group flex items-center gap-2.5" aria-label="عروب المهيزع — الرئيسية">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient text-sm font-extrabold text-ink-950 shadow-glow">
              عم
            </span>
            <span className="text-sm font-bold tracking-tight">عروب المهيزع</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="التنقّل الرئيسي">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-fg"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button asChild size="sm">
              <Link href="/#contact">لنعمل معًا</Link>
            </Button>
          </div>

          <button
            className="grid h-10 w-10 place-items-center rounded-xl text-fg md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="container mt-2 md:hidden"
          >
            <nav className="glass flex flex-col gap-1 rounded-3xl p-3" aria-label="التنقّل للجوال">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm text-muted transition-colors hover:bg-white/5 hover:text-fg"
                >
                  {l.label}
                </Link>
              ))}
              <Button asChild size="sm" className="mt-1">
                <Link href="/#contact" onClick={() => setOpen(false)}>
                  لنعمل معًا
                </Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
