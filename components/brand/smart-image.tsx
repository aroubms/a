import Image from "next/image";
import { MonogramFor } from "./monograms";
import { cn } from "@/lib/utils";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
}

/**
 * Resolves a content image source that may be either a real image path
 * (/projects/*.jpg) or a monogram token (monogram:dda | monogram:moneer).
 */
export function SmartImage({ src, alt, className, sizes, priority, fill = true, width, height }: SmartImageProps) {
  if (src.startsWith("monogram:")) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-[radial-gradient(120%_120%_at_50%_0%,rgba(55,214,195,0.14),transparent_60%)]",
          className
        )}
        aria-label={alt}
      >
        <div className="w-2/5 max-w-[180px] drop-shadow-[0_0_30px_rgba(55,214,195,0.35)]">
          <MonogramFor id={src} />
        </div>
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
        priority={priority}
        className={cn("object-cover", className)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 1200}
      height={height ?? 800}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
