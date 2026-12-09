import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { Container } from "@/components/ui/container";
import { SocialLinks } from "@/components/shared/social-links";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 py-10">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] font-mono text-xs font-semibold text-[var(--accent)]">
                {profile.wordmark}
              </span>
              <span className="text-sm font-semibold text-[var(--text-primary)]">
                {profile.fullName}
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              {profile.shortHeadline} · {year}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <SocialLinks compact />
            <Link
              href="#top"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Back to top
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
