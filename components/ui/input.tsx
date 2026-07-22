import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        "flex h-11 w-full rounded-xl border border-line bg-white/[0.03] px-4 text-sm text-fg placeholder:text-muted-soft transition-colors focus-visible:outline-none focus-visible:border-brand/60 focus-visible:bg-white/[0.05] disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-[110px] w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm leading-relaxed text-fg placeholder:text-muted-soft transition-colors focus-visible:outline-none focus-visible:border-brand/60 focus-visible:bg-white/[0.05] disabled:opacity-50 resize-y",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
