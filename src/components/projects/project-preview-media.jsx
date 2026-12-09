import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProjectPreviewMedia({
  screenshot,
  title,
  category,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
}) {
  const hasImage = Boolean(screenshot?.src);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]",
        className
      )}
    >
      {hasImage ? (
        <Image
          src={screenshot.src}
          alt={screenshot.alt || `${title} screenshot`}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-muted)]">
            <ImageIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
            {category} · Screenshot Pending
          </p>
          <p className="mt-1 max-w-xs text-xs text-[var(--text-secondary)]">
            {screenshot?.placeholderLabel || "Project screenshot placeholder"}
          </p>
        </div>
      )}
    </div>
  );
}
