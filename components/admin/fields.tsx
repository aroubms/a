"use client";

import { useRef } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { Input, Textarea } from "@/components/ui/input";
import { SmartImage } from "@/components/brand/smart-image";
import { Button } from "@/components/ui/button";

export function Field({
  label,
  value,
  onChange,
  placeholder,
  latin,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  latin?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted">{label}</span>
      <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={latin ? "latin" : ""} />
    </label>
  );
}

export function AreaField({
  label,
  value,
  onChange,
  rows,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted">{label}</span>
      <Textarea value={value} onChange={(e) => onChange(e.target.value)} rows={rows} />
    </label>
  );
}

/** Image field: preview + upload (dataURL) OR manual path/monogram token. */
export function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);

  const onFile = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange(String(reader.result));
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <span className="mb-1.5 block text-xs font-medium text-muted">{label}</span>
      <div className="flex items-start gap-4">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-line bg-ink-850">
          {value ? (
            <SmartImage src={value} alt="معاينة" width={200} height={200} fill={value.startsWith("monogram:")} className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full place-items-center text-muted-soft">
              <ImagePlus size={20} />
            </div>
          )}
        </div>
        <div className="flex-1 space-y-2">
          <input
            ref={ref}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
          <div className="flex flex-wrap gap-2">
            <Button type="button" size="sm" variant="subtle" onClick={() => ref.current?.click()}>
              <ImagePlus size={14} /> رفع صورة
            </Button>
            {value && (
              <Button type="button" size="sm" variant="ghost" onClick={() => onChange("")}>
                <Trash2 size={14} /> إزالة
              </Button>
            )}
          </div>
          <Input
            value={value.startsWith("data:") ? "" : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="أو مسار صورة: /projects/…jpg أو monogram:dda"
            className="latin text-xs"
          />
        </div>
      </div>
    </div>
  );
}
