import Link from "next/link";
import { ArrowRight, BookOpenCheck, ExternalLink, FileText } from "lucide-react";
import { publications } from "@/data/publications";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/motion-primitives";
import { isValidExternalUrl } from "@/lib/utils";

export function ResearchSection() {
  return (
    <section
      id="research"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/35 py-20 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="04 / Research & Publications"
            title="Academic research & peer-reviewed work"
            description="Research exploring applied machine learning, generative augmentation under data scarcity, and computer vision. Placeholder slots are reserved for pending publication metadata."
          />
        </Reveal>

        <StaggerGroup className="mt-12 space-y-5">
          {publications.map((pub, index) => {
            const hasDoi = isValidExternalUrl(pub.doiUrl);
            const hasPublisher = isValidExternalUrl(pub.publisherUrl);
            const hasPdf = isValidExternalUrl(pub.pdfUrl);

            return (
              <StaggerItem key={pub.slug}>
                <article
                  className={`rounded-2xl border p-6 sm:p-7 transition-colors ${
                    pub.isPlaceholder
                      ? "border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-sm"
                  }`}
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-3 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          0{index + 1}
                        </span>
                        <Badge variant={pub.isPlaceholder ? "muted" : "research"}>
                          <BookOpenCheck className="h-3 w-3" aria-hidden="true" />
                          {pub.type}
                        </Badge>
                        {pub.shortVenue ? (
                          <Badge variant="default">{pub.shortVenue}</Badge>
                        ) : null}
                        {pub.year ? (
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            {pub.year}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                        {pub.isPlaceholder ? (
                          pub.title
                        ) : (
                          <Link
                            href={`/research/${pub.slug}`}
                            className="hover:text-[var(--research-accent)] transition-colors"
                          >
                            {pub.title}
                          </Link>
                        )}
                      </h3>

                      {pub.authors?.length > 0 ? (
                        <p className="text-sm text-[var(--text-secondary)]">
                          <span className="font-medium text-[var(--text-primary)]">Authors: </span>
                          {pub.authors.join(", ")}
                        </p>
                      ) : null}

                      <p className="text-sm text-[var(--text-muted)]">{pub.venue}</p>

                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {pub.summary}
                      </p>

                      {pub.doi ? (
                        <p className="font-mono text-xs text-[var(--text-muted)]">
                          DOI: <span className="text-[var(--text-primary)]">{pub.doi}</span>
                        </p>
                      ) : null}

                      <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Research topics">
                        {pub.topics.map((topic) => (
                          <li key={topic}>
                            <Badge variant={pub.isPlaceholder ? "muted" : "default"}>
                              {topic}
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0 lg:flex-col lg:items-end">
                      {!pub.isPlaceholder ? (
                        <Link
                          href={`/research/${pub.slug}`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--research-accent)]/60"
                        >
                          <span>Summary</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ) : null}

                      {hasDoi ? (
                        <a
                          href={pub.doiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--research-soft)] px-3.5 text-xs font-medium text-[var(--research-accent)] transition-opacity hover:opacity-85"
                        >
                          <span>View DOI</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}

                      {hasPublisher ? (
                        <a
                          href={pub.publisherUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          <span>Publisher</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}

                      {hasPdf ? (
                        <a
                          href={pub.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>PDF</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
