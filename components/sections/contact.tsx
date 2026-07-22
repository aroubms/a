"use client";

import { useState } from "react";
import { Mail, Linkedin, Download, Send, MapPin, CheckCircle2 } from "lucide-react";
import { useContentStore } from "@/lib/store";
import { SectionHeader } from "@/components/common/section-header";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";

export function Contact() {
  const { contact, hero } = useContentStore((s) => s.content);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`تواصل من الموقع — ${form.name || "زائر"}`);
    const body = encodeURIComponent(`الاسم: ${form.name}\nالبريد: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section scroll-mt-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px glow-divider" />
      <div className="container">
        <div className="relative overflow-hidden card-surface p-8 md:p-12 lg:p-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand/15 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-royal/15 blur-[110px]" />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            {/* left: invitation + links */}
            <div>
              <SectionHeader eyebrow="تواصل" title="لنصنع أثرًا بصريًا معًا" description={contact.invitation} />

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-white/[0.02] p-4 transition-all hover:border-brand/40 hover:bg-white/[0.05]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-ink-950">
                    <Mail size={19} />
                  </span>
                  <span>
                    <span className="block text-xs text-muted-soft">البريد الإلكتروني</span>
                    <span className="latin text-sm font-medium">{contact.email}</span>
                  </span>
                </a>

                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-white/[0.02] p-4 transition-all hover:border-brand/40 hover:bg-white/[0.05]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-ink-950">
                    <Linkedin size={19} />
                  </span>
                  <span>
                    <span className="block text-xs text-muted-soft">LinkedIn</span>
                    <span className="text-sm font-medium">حساب لينكدإن المهني</span>
                  </span>
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-line bg-white/[0.02] p-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand">
                    <MapPin size={19} />
                  </span>
                  <span>
                    <span className="block text-xs text-muted-soft">الموقع</span>
                    <span className="text-sm font-medium">{contact.location}</span>
                  </span>
                </div>
              </div>

              <Button asChild variant="outline" size="lg" className="mt-6">
                <a href={contact.cvUrl} download>
                  <Download size={17} />
                  تحميل السيرة الذاتية
                </a>
              </Button>
            </div>

            {/* right: form */}
            <div className="glass rounded-3xl p-6 md:p-8">
              {sent ? (
                <Reveal className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                  <CheckCircle2 size={48} className="text-brand" />
                  <h3 className="mt-4 text-xl font-bold">تم فتح بريدك الإلكتروني</h3>
                  <p className="mt-2 max-w-xs text-sm text-muted">
                    أكمل إرسال الرسالة من تطبيق البريد. شكرًا لتواصلك مع {hero.name.split(" ")[0]}.
                  </p>
                  <Button className="mt-6" variant="subtle" onClick={() => setSent(false)}>
                    إرسال رسالة أخرى
                  </Button>
                </Reveal>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm text-muted">
                      الاسم
                    </label>
                    <Input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="اسمك الكريم"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm text-muted">
                      البريد الإلكتروني
                    </label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="latin"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm text-muted">
                      رسالتك
                    </label>
                    <Textarea
                      id="message"
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="أخبرني عن مشروعك أو مبادرتك…"
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full">
                    <Send size={17} />
                    إرسال الرسالة
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
