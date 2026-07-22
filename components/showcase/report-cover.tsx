import { MonogramDDA } from "@/components/brand/monograms";
import { cn } from "@/lib/utils";

/**
 * A designed report cover rendered as the first (flippable) page of the book,
 * so every report opens from a branded cover into its content spread.
 */
export function ReportCover({
  title,
  titleEn,
  client,
  year,
  variant = "landscape",
}: {
  title: string;
  titleEn: string;
  client: string;
  year: string;
  variant?: "landscape" | "portrait";
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(150deg,#0d6f66_0%,#0e8f82_38%,#18b6a4_100%)] text-white">
      {/* soft geometry */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/15" />
      <div className="pointer-events-none absolute -right-4 top-10 h-64 w-64 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-2/3 w-2/3 bg-[radial-gradient(circle_at_bottom_left,rgba(61,220,132,0.35),transparent_60%)]" />

      <div className={cn("relative flex h-full flex-col justify-between", variant === "portrait" ? "p-8" : "p-10 md:p-12")}>
        {/* top row */}
        <div className="flex items-start justify-between">
          <span className="rounded-full border border-white/25 px-3 py-1 text-[11px] font-medium tracking-wide text-white/85">
            {client}
          </span>
          <span className="latin text-2xl font-extrabold tracking-tight text-white/90">{year}</span>
        </div>

        {/* title block */}
        <div>
          <div className="mb-5 h-9 w-9 text-white/90">
            <MonogramDDA solid />
          </div>
          <h3 className={cn("font-extrabold leading-tight", variant === "portrait" ? "text-3xl" : "text-4xl md:text-5xl")}>
            {title}
          </h3>
          <p className="latin mt-3 text-xs uppercase tracking-[0.25em] text-white/70">{titleEn}</p>
        </div>

        {/* bottom accent */}
        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-white/25" />
          <span className="text-[11px] tracking-widest text-white/70">اقلب الصفحة ←</span>
        </div>
      </div>
    </div>
  );
}
