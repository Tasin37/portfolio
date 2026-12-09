import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import { certificates } from "@/data/certificates";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/motion-primitives";
import { isValidExternalUrl } from "@/lib/utils";

export function EducationSection() {
  return (
    <section id="education" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="05 / Education & Credentials"
            title="Academic background & certifications"
            description="Computer Science & Engineering studies at IIUC alongside verified conference and course credentials."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Education Timeline */}
          <Reveal className="space-y-5 lg:col-span-6">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--text-primary)]">
              <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <h3>Education & Academic Direction</h3>
            </div>

            <div className="space-y-4">
              {education.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant={item.status === "Current Degree" ? "accent" : "default"}>
                      {item.status}
                    </Badge>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {item.period}
                    </span>
                  </div>

                  <h4 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
                    {item.degree}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {item.institution}
                  </p>

                  {item.highlights?.length > 0 ? (
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.highlights.map((point, idx) => (
                        <li key={idx} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </Reveal>

          {/* Certificates Subsection */}
          <Reveal delay={0.08} className="space-y-5 lg:col-span-6">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--text-primary)]">
              <Award className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <h3>Certificates</h3>
            </div>

            <div className="space-y-4">
              {certificates.map((cert) => {
                const hasUrl = isValidExternalUrl(cert.credentialUrl);
                return (
                  <div
                    key={cert.id}
                    className={`rounded-2xl border p-5 ${
                      cert.isPlaceholder
                        ? "border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                          {cert.title}
                        </h4>
                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          {cert.issuer} · {cert.date}
                        </p>
                      </div>

                      {cert.isPlaceholder ? (
                        <Badge variant="muted">Pending Details</Badge>
                      ) : null}
                    </div>

                    {cert.note ? (
                      <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                        {cert.note}
                      </p>
                    ) : null}

                    {hasUrl ? (
                      <div className="mt-3">
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
                        >
                          <span>View credential</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
