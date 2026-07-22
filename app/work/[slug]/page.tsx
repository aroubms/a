import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CaseStudy } from "@/components/work/case-study";
import { seedContent } from "@/lib/content";

export function generateStaticParams() {
  return seedContent.projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = seedContent.projects.find((p) => p.slug === slug);
  if (!project) return { title: "المشروع غير موجود" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${project.titleEn}`,
      description: project.summary,
      images: project.cover.startsWith("/") ? [{ url: project.cover }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // Seed project (if any) is the SSR/SEO fallback. CMS-added projects that live
  // only in localStorage are resolved client-side inside <CaseStudy/>.
  const fallback = seedContent.projects.find((p) => p.slug === slug) ?? null;

  return (
    <>
      <Navbar />
      <main id="main">
        <CaseStudy slug={slug} fallback={fallback} />
      </main>
      <Footer />
    </>
  );
}
