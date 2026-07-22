import type { Metadata } from "next";
import Link from "next/link";
import { AdminApp } from "@/components/admin/admin-app";

export const metadata: Metadata = {
  title: "لوحة الإدارة",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-ink-950">
      <div className="border-b border-line bg-ink-900/60">
        <div className="container flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-gradient text-xs font-extrabold text-ink-950">
              عم
            </span>
            لوحة الإدارة
          </Link>
          <span className="text-xs text-muted-soft">CMS · إدارة المحتوى</span>
        </div>
      </div>
      <AdminApp />
    </div>
  );
}
