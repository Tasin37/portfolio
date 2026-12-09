import { cn } from "@/lib/utils";

const VARIANTS = {
  default:
    "border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]",
  accent:
    "border-[var(--accent)]/25 bg-[var(--accent-soft)] text-[var(--accent)]",
  research:
    "border-[var(--research-accent)]/30 bg-[var(--research-soft)] text-[var(--research-accent)]",
  success:
    "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  warning:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  muted:
    "border-[var(--border-subtle)] bg-transparent text-[var(--text-muted)]",
};

export function Badge({ children, variant = "default", className = "" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium leading-5",
        VARIANTS[variant] || VARIANTS.default,
        className
      )}
    >
      {children}
    </span>
  );
}
