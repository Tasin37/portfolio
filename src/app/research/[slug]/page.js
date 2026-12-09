import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpenCheck, ExternalLink, FileText } from "lucide-react";
import { publications } from "@/data/publications";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { isValidExternalUrl } from "@/lib/utils";

export function generateStaticParams() {
  return publications
    .filter((pub) => !pub.isPlaceholder)
    .map((pub) => ({ slug: pub.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pub = publications.find((item) => item.slug === slug && !item.isPlaceholder);

  if (!pub) {
    return { title: "Publication Not Found" };
  }

  return {
    title: pub.title,
    description: pub.summary,
  };
}

export default async function PublicationDetailPage({ params }) {
  const { slug } = await params;
  const pub = publications.find((item) => item.slug === slug && !item.isPlaceholder);

  if (!pub) {
    notFound();
  }

  const hasDoi = isValidExternalUrl(pub.doiUrl);
  const hasPublisher = isValidExternalUrl(pub.publisherUrl);
  const hasPdf = isValidExternalUrl(pub.pdfUrl);

  return (
    <main id="main-content" className="py-12 sm:py-20">
      <Container>
        <Link
          href="/#research"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--research-accent)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Research & Publications
        </Link>

        <article className="mt-8 max-w-3xl space-y-8">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="research">
                <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {pub.type}
              </Badge>
              {pub.shortVenue ? <Badge>{pub.shortVenue}</Badge> : null}
              {pub.year ? (
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {pub.year}
                </span>
              ) : null}
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {pub.title}
            </h1>

            <p className="text-base text-[var(--text-secondary)]">{pub.venue}</p>

            {pub.authors?.length > 0 ? (
              <p className="text-sm text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-primary)]">
                  Authors:{" "}
                </span>
                {pub.authors.join(", ")}
              </p>
            ) : null}

            {pub.doi ? (
              <p className="font-mono text-xs text-[var(--text-muted)]">
                DOI: <span className="text-[var(--text-primary)]">{pub.doi}</span>
              </p>
            ) : null}
          </header>

          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
              Summary
            </h2>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              {pub.summary}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
              Research Topics
            </h2>
            <ul className="flex flex-wrap gap-2">
              {pub.topics.map((topic) => (
                <li key={topic}>
                  <Badge>{topic}</Badge>
                </li>
              ))}
            </ul>
          </section>

          {(hasDoi || hasPublisher || hasPdf) ? (
            <div className="flex flex-wrap gap-3 pt-2">
              {hasDoi ? (
                <a
                  href={pub.doiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition-colors"
                >
                  Open DOI Record
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
              {hasPublisher ? (
                <a
                  href={pub.publisherUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                >
                  Publisher Page
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
              {hasPdf ? (
                <a
                  href={pub.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Read PDF
                </a>
              ) : null}
            </div>
          ) : null}
        </article>
      </Container>
    </main>
  );
}
