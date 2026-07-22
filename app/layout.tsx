import type { Metadata, Viewport } from "next";
import { Tajawal, Montserrat } from "next/font/google";
import { ContentProvider } from "@/components/providers/content-provider";
import { seedContent } from "@/lib/content";
import "./globals.css";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const { hero, contact } = seedContent;

export const metadata: Metadata = {
  metadataBase: new URL("https://aroub-almohaiza.example"),
  title: {
    default: `${hero.name} — ${hero.role}`,
    template: `%s — ${hero.name}`,
  },
  description: hero.tagline + ". " + hero.intro.slice(0, 120),
  keywords: [
    "عروب المهيزع",
    "مصمم جرافيك",
    "اتصال بصري",
    "تصميم حكومي",
    "إنفوجرافيك",
    "عروض تنفيذية",
    "هوية بصرية",
    "portfolio",
    "graphic designer",
  ],
  authors: [{ name: hero.name }],
  openGraph: {
    type: "website",
    locale: "ar_SA",
    title: `${hero.name} — ${hero.role}`,
    description: hero.tagline,
    siteName: hero.name,
    images: [{ url: "/og/og.png", width: 1200, height: 630, alt: `${hero.name} — ${hero.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${hero.name} — ${hero.role}`,
    description: hero.tagline,
    images: ["/og/og.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: hero.name,
    jobTitle: hero.role,
    email: `mailto:${contact.email}`,
    url: "https://aroub-almohaiza.example",
    sameAs: [contact.linkedin],
    address: { "@type": "PostalAddress", addressLocality: "Riyadh", addressCountry: "SA" },
    knowsAbout: ["Graphic Design", "Visual Communication", "Infographics", "UI Design", "Brand Identity"],
  };

  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-ink-950"
        >
          تخطَّ إلى المحتوى
        </a>
        <ContentProvider>{children}</ContentProvider>
      </body>
    </html>
  );
}
