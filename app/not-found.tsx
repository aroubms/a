import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-60" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-radial-glow" />
      <p className="latin text-7xl font-extrabold text-gradient">404</p>
      <h1 className="mt-4 text-2xl font-bold">الصفحة غير موجودة</h1>
      <p className="mt-3 max-w-sm text-muted">يبدو أن هذه الصفحة قد نُقلت أو لم تعد متاحة.</p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/">العودة للرئيسية</Link>
      </Button>
    </main>
  );
}
