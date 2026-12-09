import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main id="main-content" className="py-24 sm:py-32">
      <Container>
        <div className="max-w-lg space-y-5">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
            404 · Not Found
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            This page could not be found.
          </h1>
          <p className="text-base text-[var(--text-secondary)]">
            The project or publication entry you requested may have been moved or hidden.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[var(--accent-foreground)] hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return home
          </Link>
        </div>
      </Container>
    </main>
  );
}
