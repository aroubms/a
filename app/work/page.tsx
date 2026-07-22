import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WorkBrowser } from "@/components/work/work-browser";
import { Contact } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "المشاريع",
  description: "دراسات حالة كاملة لمشاريع التصميم: إنفوجرافيك، تقارير، واجهات، هويات، حملات، وأجنحة.",
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="pt-24">
        <Suspense fallback={<div className="py-32" />}>
          <WorkBrowser />
        </Suspense>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
