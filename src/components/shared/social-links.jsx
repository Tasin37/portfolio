import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/shared/brand-icons";
import { socials } from "@/data/socials";
import { isValidExternalUrl } from "@/lib/utils";

export function SocialLinks({ compact = false }) {
  const githubVerified = isValidExternalUrl(socials.github.url);
  const linkedinVerified = isValidExternalUrl(socials.linkedin.url);
  const hasEmail = Boolean(socials.email && socials.email.includes("@"));

  const items = [
    {
      key: "github",
      label: socials.github.label,
      handle: socials.github.handle,
      url: githubVerified ? socials.github.url : "",
      Icon: GitHubIcon,
    },
    {
      key: "linkedin",
      label: socials.linkedin.label,
      handle: socials.linkedin.handle,
      url: linkedinVerified ? socials.linkedin.url : "",
      Icon: LinkedInIcon,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {items.map(({ key, label, handle, url, Icon }) => {
        if (url) {
          return (
            <a
              key={key}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--text-primary)]"
            >
              <Icon className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>{label}</span>
              {!compact ? (
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  /{handle}
                </span>
              ) : null}
              <ArrowUpRight className="h-3 w-3 text-[var(--text-muted)]" aria-hidden="true" />
            </a>
          );
        }

        return (
          <span
            key={key}
            title={`${label} handle: ${handle} (configure canonical URL in src/data/socials.js)`}
            className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2 text-xs text-[var(--text-secondary)]"
          >
            <Icon className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
            <span>{label}:</span>
            <code className="font-mono text-[11px] text-[var(--text-primary)]">
              {handle}
            </code>
          </span>
        );
      })}

      {hasEmail ? (
        <a
          href={`mailto:${socials.email}`}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--text-primary)]"
        >
          <Mail className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>{compact ? "Email" : socials.email}</span>
        </a>
      ) : null}
    </div>
  );
}
