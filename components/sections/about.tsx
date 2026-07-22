"use client";

import { motion } from "framer-motion";
import { Compass, Layers, Target, ShieldCheck } from "lucide-react";
import { useContentStore } from "@/lib/store";
import { Reveal } from "@/components/motion/reveal";
import { staggerParent, fadeUp } from "@/lib/motion";
import { SectionHeader } from "@/components/common/section-header";

const ICONS = [Compass, Layers, Target, ShieldCheck];

export function About() {
  const { about, skills } = useContentStore((s) => s.content);

  return (
    <section id="about" className="section scroll-mt-24">
      <div className="container">
        <SectionHeader eyebrow="من أنا" title={about.heading} description={about.lead} />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* narrative */}
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08} as="div">
                <p className="text-[17px] leading-loose text-muted">{p}</p>
              </Reveal>
            ))}
          </div>

          {/* principles */}
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {about.principles.map((pr, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <motion.div
                  key={pr.title}
                  variants={fadeUp}
                  className="group card-surface p-6 transition-all duration-500 ease-premium hover:-translate-y-1 hover:border-brand/30"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-ink-950">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 text-base font-bold">{pr.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{pr.body}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* skills */}
        <div className="mt-16">
          <Reveal>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted-soft">المهارات والأدوات</h3>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {skills.map((group, gi) => (
              <Reveal key={group.title} delay={gi * 0.08}>
                <div className="glass h-full rounded-3xl p-6">
                  <h4 className="text-base font-bold text-brand-200">{group.title}</h4>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-xs text-muted transition-colors hover:border-brand/40 hover:text-fg"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
