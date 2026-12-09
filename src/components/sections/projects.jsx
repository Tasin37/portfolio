"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ExternalLink, PlayCircle } from "lucide-react";
import { GitHubIcon } from "@/components/shared/brand-icons";
import { projectCategories, projects } from "@/data/projects";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/motion-primitives";
import { ProjectPreviewMedia } from "@/components/projects/project-preview-media";
import { cn, formatProjectStatus, isValidExternalUrl } from "@/lib/utils";

function getStatusVariant(status) {
  if (status === "completed") return "success";
  if (status === "in-progress") return "warning";
  return "muted";
}

function ProjectCard({ project, featuredLayout = false }) {
  const hasLive = isValidExternalUrl(project.liveUrl);
  const hasRepo = isValidExternalUrl(project.repoUrl);
  const hasVideo = isValidExternalUrl(project.videoUrl);

  return (
    <article
      className={cn(
        "group flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)]",
        featuredLayout ? "lg:p-6" : ""
      )}
    >
      <div>
        <ProjectPreviewMedia
          screenshot={project.screenshot}
          title={project.title}
          category={project.category}
          className={featuredLayout ? "aspect-[16/10]" : "aspect-[16/9]"}
          sizes={
            featuredLayout
              ? "(max-width: 1024px) 100vw, 50vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
        />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-[var(--accent)]">
            {project.category}
          </span>
          <Badge variant={getStatusVariant(project.status)}>
            {formatProjectStatus(project.status)}
          </Badge>
        </div>

        <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          <Link
            href={`/projects/${project.slug}`}
            className="hover:text-[var(--accent)] transition-colors"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.shortSummary}
        </p>

        {project.statusNote ? (
          <p className="mt-2.5 text-xs text-[var(--text-muted)]">
            {project.statusNote}
          </p>
        ) : null}

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
          {project.technologies.map((tech) => (
            <li key={tech}>
              <Badge className="text-[11px]">{tech}</Badge>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
        >
          <span>Project details</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>

        <div className="flex items-center gap-2">
          {hasRepo ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code`}
              className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>Code</span>
            </a>
          ) : null}
          {hasLive ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live</span>
            </a>
          ) : null}
          {hasVideo ? (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} video demo`}
              className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border-subtle)] px-2.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Demo</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const tabRefs = useRef([]);

  const visibleProjects = projects.filter((project) => !project.hidden);
  const filteredProjects =
    selectedCategory === "All"
      ? visibleProjects
      : visibleProjects.filter((project) => project.category === selectedCategory);

  const isAll = selectedCategory === "All";
  const featuredProjects = isAll
    ? filteredProjects.filter((project) => project.featured)
    : [];
  const supportingProjects = isAll
    ? filteredProjects.filter((project) => !project.featured)
    : filteredProjects;

  const displayedSupporting =
    showAll || !isAll
      ? supportingProjects
      : supportingProjects.slice(0, 3);

  function handleTabKeyDown(event, index) {
    const count = projectCategories.length;
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % count;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + count) % count;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = count - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedCategory(projectCategories[nextIndex]);
      setShowAll(false);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <section id="projects" className="border-b border-[var(--border-subtle)] py-20 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeader
              eyebrow="03 / Projects"
              title="Selected software & AI projects"
              description="Full-stack web builds, machine learning workflows, and computer science tools. External links and screenshots appear as verified assets are added."
            />
          </Reveal>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 self-start lg:self-auto"
          >
            {projectCategories.map((category, index) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="projects-panel"
                  tabIndex={active ? 0 : -1}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  onClick={() => {
                    setSelectedCategory(category);
                    setShowAll(false);
                  }}
                  className={cn(
                    "relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    active
                      ? "text-[var(--accent-foreground)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div id="projects-panel" role="tabpanel">
          {featuredProjects.length > 0 ? (
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} featuredLayout />
              ))}
            </div>
          ) : null}

          {displayedSupporting.length > 0 ? (
            <div
              className={cn(
                "grid gap-6 md:grid-cols-2 lg:grid-cols-3",
                featuredProjects.length > 0 ? "mt-6" : "mt-10"
              )}
            >
              {displayedSupporting.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : null}

          {isAll && supportingProjects.length > 3 ? (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface-elevated)] cursor-pointer"
              >
                {showAll
                  ? "Show fewer supporting projects"
                  : `View all ${visibleProjects.length} projects`}
              </button>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
