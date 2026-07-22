"use client";

import { motion } from "framer-motion";
import { BarChart3, FileText, LayoutTemplate, PenTool, Megaphone } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";
import { staggerParent, fadeUp } from "@/lib/motion";

const items = [
  {
    icon: BarChart3,
    title: "الإنفوجرافيك",
    body: "تحويل البيانات والسياسات المعقّدة إلى قصص بصرية واضحة تدعم الفهم واتخاذ القرار.",
  },
  {
    icon: FileText,
    title: "المواد المطبوعة",
    body: "تقارير ونشرات وأدلة مؤسسية بهيكل بصري منظّم وتجربة قراءة سلسة.",
  },
  {
    icon: LayoutTemplate,
    title: "واجهات المستخدم",
    body: "تصميم واجهات تطبيقات وأنظمة مؤسسية واضحة وسهلة الاستخدام.",
  },
  {
    icon: PenTool,
    title: "الشعارات",
    body: "هويات وشعارات مبنية على مفاهيم دقيقة تعكس جوهر المشروع ببساطة.",
  },
  {
    icon: Megaphone,
    title: "تصميم الحملات",
    body: "منظومات بصرية متكاملة لحملات التوعية والمبادرات وإدارة التغيير.",
  },
];

export function Expertise() {
  return (
    <section id="expertise" className="section scroll-mt-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px glow-divider" />
      <div className="container">
        <SectionHeader
          eyebrow="المحتويات"
          title="خمسة مجالات، لغة تصميم واحدة"
          description="أعمل عبر مجالات متعددة تجمعها فلسفة واحدة: تحويل المحتوى المعقّد إلى تجربة بصرية واضحة."
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((it, i) => {
            const Icon = it.icon;
            const wide = i === 0;
            return (
              <motion.article
                key={it.title}
                variants={fadeUp}
                className={`group relative overflow-hidden card-surface p-7 transition-all duration-500 ease-premium hover:-translate-y-1 hover:border-brand/30 hover:shadow-card-hover ${
                  wide ? "lg:col-span-1" : ""
                }`}
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.05] text-brand transition-all duration-500 group-hover:bg-brand-gradient group-hover:text-ink-950">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-bold">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{it.body}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
