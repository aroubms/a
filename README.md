# عروب المهيزع — Portfolio

موقع Portfolio احترافي لمصممة الجرافيك والاتصال البصري **عروب المهيزع**، مبني بأحدث التقنيات
وبتجربة مستخدم راقية (Dark Premium)، مع لوحة إدارة محتوى (CMS) مدمجة.

## التقنيات

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** — نظام تصميم كامل (ألوان، خطوط، مسافات، ظلال، حركات)
- **Framer Motion** — Fade / Scroll Reveal / Parallax / Hover / Micro-interactions
- **shadcn/ui-style** مكوّنات مبنية يدويًا + **Lucide Icons**
- خطوط **Tajawal** + **Montserrat** (نفس خطوط ملف الأعمال) عبر `next/font`
- **Zustand** (persist) — تخزين محتوى الـCMS محليًا

## التشغيل

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # بناء الإنتاج
npm run start    # تشغيل نسخة الإنتاج
```

## البنية

```
app/
  page.tsx              الصفحة الرئيسية (كل الأقسام)
  work/page.tsx         متصفّح المشاريع (فلترة + بحث)
  work/[slug]/page.tsx  صفحة دراسة الحالة (Case Study) لكل مشروع
  admin/page.tsx        لوحة إدارة المحتوى (CMS)
  sitemap.ts robots.ts manifest.ts  (SEO)
components/
  sections/   Hero, About, Expertise, Explore, Contact
  work/       ProjectCard, WorkBrowser, CaseStudy, Gallery(+Lightbox)
  showcase/   Flipbook (تقلّب صفحات), LogoShowcase (موكب شعار), TiltFloat (parallax)
  brand/      Monograms (شعارات SVG), SmartImage
  ui/         Button, Badge, Input, Slot …
lib/
  content.ts  نموذج المحتوى + البيانات الأولية (كل المشاريع)
  store.ts    مخزن الحالة للـCMS
```

## لوحة الإدارة (CMS) — `/admin`

تتيح دون كتابة أي كود:
- تعديل بيانات الصفحة الرئيسية (الاسم، المسمى، العبارة، الإحصائيات).
- تحرير «نبذة عني»، المهارات، ومعلومات التواصل.
- **المشاريع:** إضافة / تعديل / حذف / إعادة ترتيب، مع رفع صور جديدة للغلاف والمعرض.
- **النسخ الاحتياطي:** تصدير/استيراد كامل المحتوى بصيغة JSON، والاستعادة للافتراضي.

> يُحفظ كل تغيير تلقائيًا في متصفّحك (localStorage). **للنشر للجميع:** صدّر ملف JSON من
> تبويب «النسخ الاحتياطي» واستبدل به قيمة `seedContent` في `lib/content.ts`، ثم أعد البناء والنشر.

### عرض ديناميكي حسب نوع المشروع
- **التقارير/المطبوعات:** تُعرض ككتاب تتقلّب صفحاته (Flipbook). أضف صور صفحات المشروع من
  المعرض في الـCMS ليتفعّل التقليب تلقائيًا.
- **الشعارات:** تُعرض على موكب (App-icon + بطاقة عمل + خاتم).
- **واجهات المستخدم:** داخل إطار جهاز عائم مع Parallax.
- **البقية:** بصريّات بتأثير Tilt/Parallax عند تحريك المؤشر.

## ملاحظات
- رابط LinkedIn الحالي مبدئي — يمكن تحديثه من `/admin` ← «التواصل».
- ملف السيرة الذاتية في `public/Aroub-Almohaiza-CV.pdf`.
- يدعم الوصول (ARIA, تخطّي للمحتوى) و `prefers-reduced-motion` و RTL كاملًا.
