import { Suspense } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Expertise } from "@/components/sections/expertise";
import { Explore } from "@/components/sections/explore";
import { WorkBrowser } from "@/components/work/work-browser";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <Explore />
        <Suspense fallback={<div className="py-32" />}>
          <WorkBrowser />
        </Suspense>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
