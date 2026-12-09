import { profile } from "@/data/profile";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/shared/motion-primitives";

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <SectionHeader
              eyebrow="01 / About"
              title={profile.about.title}
            />
          </Reveal>

          <Reveal delay={0.08} className="space-y-8 lg:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {profile.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {profile.about.focusAreas.map((area) => (
                <div
                  key={area.label}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                >
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {area.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
