import { Brain, Code2, Database, Layers, Wrench } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/motion-primitives";

const GROUP_ICONS = {
  frontend: Layers,
  "backend-data": Database,
  foundations: Code2,
  "ai-ml-research": Brain,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="02 / Skills & Stack"
            title="Technologies I build and experiment with"
            description="Organized by domain—reflecting practical web development experience, core computer science foundations, and current learning."
          />
        </Reveal>

        <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = GROUP_ICONS[group.id] || Code2;
            return (
              <StaggerItem key={group.id}>
                <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--border-strong)]">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--accent)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={group.title}>
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <Badge
                          variant={item.note ? "accent" : "default"}
                          className="px-3 py-1 text-xs"
                        >
                          <span>{item.name}</span>
                          {item.note ? (
                            <span className="text-[11px] opacity-80">
                              · {item.note}
                            </span>
                          ) : null}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
