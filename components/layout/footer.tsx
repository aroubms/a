"use client";

import Link from "next/link";
import { Mail, Linkedin, ArrowUpRight } from "lucide-react";
import { useContentStore } from "@/lib/store";

export function Footer() {
  const { hero, contact, categories } = useContentStore((s) => s.content);
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-900">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px glow-divider" />
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient text-sm font-extrabold text-ink-950">
                عم
              </span>
              <span className="text-base font-bold">{hero.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{hero.tagline}</p>
            <p className="mt-3 text-xs text-muted-soft">{contact.location}</p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-soft">التنقّل</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <Link href={`/#work`} className="text-muted transition-colors hover:text-fg">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-soft">تواصل</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-center gap-2 text-muted transition-colors hover:text-fg"
                >
                  <Mail size={15} className="text-brand" />
                  <span className="latin">{contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-muted transition-colors hover:text-fg"
                >
                  <Linkedin size={15} className="text-brand" />
                  LinkedIn
                  <ArrowUpRight size={13} className="opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
              <li>
                <a
                  href={contact.cvUrl}
                  download
                  className="group flex items-center gap-2 text-muted transition-colors hover:text-fg"
                >
                  <ArrowUpRight size={15} className="text-brand" />
                  تحميل السيرة الذاتية
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-xs text-muted-soft sm:flex-row">
          <p>
            © <span className="latin">{year}</span> {hero.name}. جميع الحقوق محفوظة.
          </p>
          <p>صُمّم وطُوّر بعناية · الرياض</p>
        </div>
      </div>
    </footer>
  );
}
