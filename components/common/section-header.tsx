import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  className?: string;
}

export function SectionHeader({ eyebrow, title, description, align = "start", className }: SectionHeaderProps) {
  return (
    <Reveal className={cn(align === "center" && "mx-auto text-center", "max-w-2xl", className)}>
      <span className="eyebrow">
        <span className="h-px w-6 bg-brand/60" />
        {eyebrow}
      </span>
      <h2 className="heading-lg mt-4">{title}</h2>
      {description && <p className="text-lead mt-4">{description}</p>}
    </Reveal>
  );
}
