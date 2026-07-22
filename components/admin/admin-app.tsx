"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  User,
  Sparkles,
  FolderKanban,
  Mail,
  DatabaseBackup,
  Plus,
  ArrowUp,
  ArrowDown,
  Pencil,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  X,
  Home,
  Save,
} from "lucide-react";
import { useContentStore } from "@/lib/store";
import { seedContent, type Project, type CategoryId, type ProjectType, CATEGORY_LABELS, TYPE_LABELS } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Field, AreaField, ImageField } from "./fields";
import { slugify, cn } from "@/lib/utils";

type Tab = "home" | "about" | "skills" | "projects" | "contact" | "backup";

const TABS: { id: Tab; label: string; icon: typeof User }[] = [
  { id: "home", label: "الصفحة الرئيسية", icon: LayoutDashboard },
  { id: "about", label: "نبذة عني", icon: User },
  { id: "skills", label: "المهارات", icon: Sparkles },
  { id: "projects", label: "المشاريع", icon: FolderKanban },
  { id: "contact", label: "التواصل", icon: Mail },
  { id: "backup", label: "النسخ الاحتياطي", icon: DatabaseBackup },
];

export function AdminApp() {
  const hydrated = useContentStore((s) => s.hydrated);
  const [tab, setTab] = useState<Tab>("home");

  if (!hydrated) {
    return (
      <div className="grid min-h-[60vh] place-items-center text-muted">
        <div className="animate-pulse-glow">جارِ تحميل لوحة الإدارة…</div>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">لوحة إدارة المحتوى</h1>
          <p className="mt-1 text-sm text-muted">
            كل تغيير يُحفظ تلقائيًا في متصفحك. استخدم «النسخ الاحتياطي» لتصدير المحتوى ونشره.
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/">
            <Home size={15} /> معاينة الموقع
          </Link>
        </Button>
      </header>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <nav className="flex flex-row flex-wrap gap-2 lg:flex-col">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm transition-colors",
                tab === t.id ? "bg-brand text-ink-950 font-semibold" : "text-muted hover:bg-white/5 hover:text-fg"
              )}
            >
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </nav>

        <div className="min-w-0">
          {tab === "home" && <HomeEditor />}
          {tab === "about" && <AboutEditor />}
          {tab === "skills" && <SkillsEditor />}
          {tab === "projects" && <ProjectsEditor />}
          {tab === "contact" && <ContactEditor />}
          {tab === "backup" && <BackupEditor />}
        </div>
      </div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="glass rounded-3xl p-6 md:p-8">
      <h2 className="mb-6 text-lg font-bold">{title}</h2>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

// ---------------------------------------------------------------- HOME
function HomeEditor() {
  const hero = useContentStore((s) => s.content.hero);
  const setHero = useContentStore((s) => s.setHero);

  return (
    <Panel title="القسم الافتتاحي (Hero)">
      <Field label="الاسم" value={hero.name} onChange={(v) => setHero({ name: v })} />
      <Field label="المسمى الوظيفي" value={hero.role} onChange={(v) => setHero({ role: v })} />
      <Field label="العبارة الرئيسية" value={hero.tagline} onChange={(v) => setHero({ tagline: v })} />
      <AreaField label="النبذة التعريفية" value={hero.intro} onChange={(v) => setHero({ intro: v })} />

      <div>
        <span className="mb-2 block text-xs font-medium text-muted">الإحصائيات المتحركة</span>
        <div className="grid gap-3 sm:grid-cols-2">
          {hero.stats.map((s, i) => (
            <div key={i} className="rounded-2xl border border-line p-4">
              <div className="flex gap-2">
                <label className="flex-1">
                  <span className="mb-1 block text-[11px] text-muted-soft">الرقم</span>
                  <input
                    type="number"
                    value={s.value}
                    onChange={(e) => {
                      const stats = [...hero.stats];
                      stats[i] = { ...s, value: Number(e.target.value) };
                      setHero({ stats });
                    }}
                    className="latin h-10 w-full rounded-lg border border-line bg-white/[0.03] px-3 text-sm"
                  />
                </label>
                <label className="w-20">
                  <span className="mb-1 block text-[11px] text-muted-soft">اللاحقة</span>
                  <input
                    value={s.suffix}
                    onChange={(e) => {
                      const stats = [...hero.stats];
                      stats[i] = { ...s, suffix: e.target.value };
                      setHero({ stats });
                    }}
                    className="latin h-10 w-full rounded-lg border border-line bg-white/[0.03] px-3 text-sm"
                  />
                </label>
              </div>
              <label className="mt-2 block">
                <span className="mb-1 block text-[11px] text-muted-soft">الوصف</span>
                <input
                  value={s.label}
                  onChange={(e) => {
                    const stats = [...hero.stats];
                    stats[i] = { ...s, label: e.target.value };
                    setHero({ stats });
                  }}
                  className="h-10 w-full rounded-lg border border-line bg-white/[0.03] px-3 text-sm"
                />
              </label>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

// ---------------------------------------------------------------- ABOUT
function AboutEditor() {
  const about = useContentStore((s) => s.content.about);
  const setAbout = useContentStore((s) => s.setAbout);

  return (
    <Panel title="نبذة عني">
      <Field label="العنوان" value={about.heading} onChange={(v) => setAbout({ heading: v })} />
      <AreaField label="الجملة التمهيدية" value={about.lead} onChange={(v) => setAbout({ lead: v })} />

      <ListEditor
        label="الفقرات"
        items={about.paragraphs}
        onChange={(paragraphs) => setAbout({ paragraphs })}
        render={(val, set) => <AreaField label="" value={val} onChange={set} />}
        empty=""
      />

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-muted">مبادئ التصميم</span>
          <Button
            size="sm"
            variant="subtle"
            onClick={() => setAbout({ principles: [...about.principles, { title: "مبدأ جديد", body: "" }] })}
          >
            <Plus size={14} /> إضافة
          </Button>
        </div>
        <div className="space-y-3">
          {about.principles.map((p, i) => (
            <div key={i} className="rounded-2xl border border-line p-4">
              <div className="mb-2 flex justify-end">
                <button
                  onClick={() => setAbout({ principles: about.principles.filter((_, j) => j !== i) })}
                  className="text-muted-soft hover:text-red-400"
                  aria-label="حذف"
                >
                  <Trash2 size={15} />
                </button>
              </div>
              <Field
                label="العنوان"
                value={p.title}
                onChange={(v) => {
                  const principles = [...about.principles];
                  principles[i] = { ...p, title: v };
                  setAbout({ principles });
                }}
              />
              <div className="mt-2">
                <AreaField
                  label="الوصف"
                  value={p.body}
                  onChange={(v) => {
                    const principles = [...about.principles];
                    principles[i] = { ...p, body: v };
                    setAbout({ principles });
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

// ---------------------------------------------------------------- SKILLS
function SkillsEditor() {
  const skills = useContentStore((s) => s.content.skills);
  const setSkills = useContentStore((s) => s.setSkills);

  return (
    <Panel title="المهارات والأدوات">
      {skills.map((group, gi) => (
        <div key={gi} className="rounded-2xl border border-line p-4">
          <Field
            label="عنوان المجموعة"
            value={group.title}
            onChange={(v) => {
              const next = [...skills];
              next[gi] = { ...group, title: v };
              setSkills(next);
            }}
          />
          <div className="mt-3">
            <span className="mb-1.5 block text-xs font-medium text-muted">العناصر (سطر لكل عنصر)</span>
            <textarea
              value={group.items.join("\n")}
              onChange={(e) => {
                const next = [...skills];
                next[gi] = { ...group, items: e.target.value.split("\n").filter(Boolean) };
                setSkills(next);
              }}
              rows={6}
              className="w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm"
            />
          </div>
        </div>
      ))}
    </Panel>
  );
}

// ---------------------------------------------------------------- CONTACT
function ContactEditor() {
  const contact = useContentStore((s) => s.content.contact);
  const setContact = useContentStore((s) => s.setContact);
  return (
    <Panel title="معلومات التواصل">
      <Field label="البريد الإلكتروني" value={contact.email} onChange={(v) => setContact({ email: v })} latin />
      <Field label="رابط LinkedIn" value={contact.linkedin} onChange={(v) => setContact({ linkedin: v })} latin />
      <Field label="الموقع" value={contact.location} onChange={(v) => setContact({ location: v })} />
      <Field label="رابط السيرة الذاتية" value={contact.cvUrl} onChange={(v) => setContact({ cvUrl: v })} latin />
      <AreaField label="نص الدعوة للتواصل" value={contact.invitation} onChange={(v) => setContact({ invitation: v })} />
    </Panel>
  );
}

// ---------------------------------------------------------------- BACKUP
function BackupEditor() {
  const content = useContentStore((s) => s.content);
  const importContent = useContentStore((s) => s.importContent);
  const resetAll = useContentStore((s) => s.resetAll);
  const [msg, setMsg] = useState("");

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-content.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJSON = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importContent(JSON.parse(String(reader.result)));
        setMsg("تم استيراد المحتوى بنجاح ✓");
      } catch {
        setMsg("ملف غير صالح ✗");
      }
    };
    reader.readAsText(file);
  };

  return (
    <Panel title="النسخ الاحتياطي والنشر">
      <p className="text-sm leading-relaxed text-muted">
        محتوى الموقع يُحفظ في متصفحك تلقائيًا. لنشر تعديلاتك للجميع، صدّر ملف JSON واستبدل به محتوى الملف{" "}
        <code className="latin rounded bg-white/10 px-1.5 py-0.5 text-xs">lib/content.ts</code>، أو احتفظ به كنسخة احتياطية.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button onClick={exportJSON}>
          <Download size={16} /> تصدير المحتوى (JSON)
        </Button>
        <label>
          <input type="file" accept="application/json" className="hidden" onChange={(e) => importJSON(e.target.files?.[0])} />
          <Button asChild variant="outline">
            <span>
              <Upload size={16} /> استيراد محتوى
            </span>
          </Button>
        </label>
        <Button
          variant="ghost"
          onClick={() => {
            if (confirm("سيتم استرجاع المحتوى الأصلي وحذف تعديلاتك. متابعة؟")) {
              resetAll();
              setMsg("تمت الاستعادة للمحتوى الأصلي");
            }
          }}
        >
          <RotateCcw size={16} /> استعادة الافتراضي
        </Button>
      </div>
      {msg && <p className="text-sm text-brand">{msg}</p>}
    </Panel>
  );
}

// ---------------------------------------------------------------- PROJECTS
function ProjectsEditor() {
  const projects = useContentStore((s) => s.content.projects);
  const moveProject = useContentStore((s) => s.moveProject);
  const deleteProject = useContentStore((s) => s.deleteProject);
  const [editing, setEditing] = useState<Project | null>(null);

  const startNew = () => {
    setEditing({
      slug: "",
      title: "",
      titleEn: "",
      category: "infographics",
      types: ["infographics"],
      client: "",
      year: String(new Date().getFullYear()),
      projectType: "",
      role: "",
      tools: [],
      cover: "",
      summary: "",
      background: "",
      challenge: "",
      thinking: "",
      execution: "",
      impact: "",
      gallery: [],
    });
  };

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold">المشاريع ({projects.length})</h2>
        <Button size="sm" onClick={startNew}>
          <Plus size={15} /> مشروع جديد
        </Button>
      </div>

      <div className="space-y-2">
        {projects.map((p, i) => (
          <div key={p.slug} className="flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] p-3">
            <div className="flex flex-col">
              <button
                onClick={() => moveProject(p.slug, -1)}
                disabled={i === 0}
                className="text-muted-soft hover:text-fg disabled:opacity-30"
                aria-label="تحريك لأعلى"
              >
                <ArrowUp size={15} />
              </button>
              <button
                onClick={() => moveProject(p.slug, 1)}
                disabled={i === projects.length - 1}
                className="text-muted-soft hover:text-fg disabled:opacity-30"
                aria-label="تحريك لأسفل"
              >
                <ArrowDown size={15} />
              </button>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{p.title || "بدون عنوان"}</p>
              <p className="truncate text-xs text-muted-soft">
                {CATEGORY_LABELS[p.category]} · <span className="latin">{p.year}</span>
              </p>
            </div>
            <button onClick={() => setEditing(p)} className="rounded-lg p-2 text-muted hover:bg-white/5 hover:text-fg" aria-label="تعديل">
              <Pencil size={15} />
            </button>
            <button
              onClick={() => confirm(`حذف «${p.title}»؟`) && deleteProject(p.slug)}
              className="rounded-lg p-2 text-muted hover:bg-red-500/10 hover:text-red-400"
              aria-label="حذف"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      {editing && <ProjectEditor initial={editing} onClose={() => setEditing(null)} />}
    </>
  );
}

const ALL_TYPES = Object.keys(TYPE_LABELS) as ProjectType[];
const ALL_CATS = Object.keys(CATEGORY_LABELS) as CategoryId[];

function ProjectEditor({ initial, onClose }: { initial: Project; onClose: () => void }) {
  const upsert = useContentStore((s) => s.upsertProject);
  const existing = useContentStore((s) => s.content.projects);
  const [p, setP] = useState<Project>(initial);
  const set = <K extends keyof Project>(k: K, v: Project[K]) => setP((prev) => ({ ...prev, [k]: v }));

  const save = () => {
    let slug = p.slug || slugify(p.titleEn || p.title);
    if (!slug) slug = "project-" + Date.now();
    // ensure unique when creating new
    if (!initial.slug && existing.some((x) => x.slug === slug)) slug = `${slug}-${Date.now().toString().slice(-4)}`;
    upsert({ ...p, slug });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-center overflow-y-auto bg-ink-950/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className="my-8 h-fit w-full max-w-2xl rounded-3xl border border-line bg-ink-900 p-6 shadow-card md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-lg font-bold">{initial.slug ? "تعديل المشروع" : "مشروع جديد"}</h3>
          <button onClick={onClose} className="rounded-lg p-2 text-muted hover:bg-white/5" aria-label="إغلاق">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="العنوان (عربي)" value={p.title} onChange={(v) => set("title", v)} />
            <Field label="العنوان (إنجليزي)" value={p.titleEn} onChange={(v) => set("titleEn", v)} latin />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-muted">الفئة</span>
              <select
                value={p.category}
                onChange={(e) => set("category", e.target.value as CategoryId)}
                className="h-11 w-full rounded-xl border border-line bg-ink-850 px-3 text-sm"
              >
                {ALL_CATS.map((c) => (
                  <option key={c} value={c}>
                    {CATEGORY_LABELS[c]}
                  </option>
                ))}
              </select>
            </label>
            <Field label="سنة التنفيذ" value={p.year} onChange={(v) => set("year", v)} latin />
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-medium text-muted">أنواع التصفية</span>
            <div className="flex flex-wrap gap-2">
              {ALL_TYPES.map((t) => {
                const on = p.types.includes(t);
                return (
                  <button
                    key={t}
                    onClick={() => set("types", on ? p.types.filter((x) => x !== t) : [...p.types, t])}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs transition-colors",
                      on ? "border-brand bg-brand text-ink-950 font-semibold" : "border-line text-muted hover:text-fg"
                    )}
                  >
                    {TYPE_LABELS[t]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="الجهة" value={p.client} onChange={(v) => set("client", v)} />
            <Field label="نوع المشروع" value={p.projectType} onChange={(v) => set("projectType", v)} />
          </div>

          <Field label="دوري في المشروع" value={p.role} onChange={(v) => set("role", v)} />
          <Field
            label="الأدوات (افصل بينها بفاصلة)"
            value={p.tools.join("، ")}
            onChange={(v) => set("tools", v.split(/[،,]/).map((x) => x.trim()).filter(Boolean))}
            latin
          />

          <ImageField label="الصورة الرئيسية (Cover)" value={p.cover} onChange={(v) => set("cover", v)} />

          <AreaField label="نبذة عن المشروع" value={p.summary} onChange={(v) => set("summary", v)} />
          <AreaField label="خلفية المشروع" value={p.background} onChange={(v) => set("background", v)} />
          <AreaField label="التحدي" value={p.challenge} onChange={(v) => set("challenge", v)} />
          <AreaField label="التفكير التصميمي" value={p.thinking} onChange={(v) => set("thinking", v)} />
          <AreaField label="آلية التنفيذ" value={p.execution} onChange={(v) => set("execution", v)} />
          <AreaField label="النتائج والأثر" value={p.impact} onChange={(v) => set("impact", v)} />

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-muted">معرض الصور</span>
              <Button size="sm" variant="subtle" onClick={() => set("gallery", [...p.gallery, { src: "", alt: "" }])}>
                <Plus size={14} /> صورة
              </Button>
            </div>
            <div className="space-y-3">
              {p.gallery.map((g, i) => (
                <div key={i} className="rounded-2xl border border-line p-3">
                  <div className="mb-2 flex justify-end">
                    <button
                      onClick={() => set("gallery", p.gallery.filter((_, j) => j !== i))}
                      className="text-muted-soft hover:text-red-400"
                      aria-label="حذف صورة"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <ImageField
                    label="الصورة"
                    value={g.src}
                    onChange={(v) => {
                      const gallery = [...p.gallery];
                      gallery[i] = { ...g, src: v };
                      set("gallery", gallery);
                    }}
                  />
                  <div className="mt-2">
                    <Field
                      label="الوصف البديل (Alt)"
                      value={g.alt}
                      onChange={(v) => {
                        const gallery = [...p.gallery];
                        gallery[i] = { ...g, alt: v };
                        set("gallery", gallery);
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose}>
            إلغاء
          </Button>
          <Button onClick={save}>
            <Save size={16} /> حفظ المشروع
          </Button>
        </div>
      </div>
    </div>
  );
}

// ---- small generic list editor (used for paragraphs) ----
function ListEditor({
  label,
  items,
  onChange,
  render,
  empty,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  render: (value: string, set: (v: string) => void) => React.ReactNode;
  empty: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-medium text-muted">{label}</span>
        <Button size="sm" variant="subtle" onClick={() => onChange([...items, empty])}>
          <Plus size={14} /> إضافة
        </Button>
      </div>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="rounded-2xl border border-line p-3">
            <div className="mb-2 flex justify-end">
              <button
                onClick={() => onChange(items.filter((_, j) => j !== i))}
                className="text-muted-soft hover:text-red-400"
                aria-label="حذف"
              >
                <Trash2 size={14} />
              </button>
            </div>
            {render(item, (v) => {
              const next = [...items];
              next[i] = v;
              onChange(next);
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
