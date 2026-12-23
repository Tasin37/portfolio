import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, PlayCircle } from "lucide-react";
import { GitHubIcon } from "@/components/shared/brand-icons";
import { projects } from "@/data/projects";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { ProjectPreviewMedia } from "@/components/projects/project-preview-media";
import { ProjectImageGallery } from "@/components/projects/project-image-gallery";
import { formatProjectStatus, isValidExternalUrl } from "@/lib/utils";

export function generateStaticParams() {
  return projects
    .filter((project) => !project.hidden)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug && !item.hidden);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.shortSummary,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const visibleProjects = projects.filter((item) => !item.hidden);
  const project = visibleProjects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const sameCategory = visibleProjects.filter(
    (item) => item.slug !== project.slug && item.category === project.category
  );
  const fallbackProjects = visibleProjects.filter(
    (item) => item.slug !== project.slug && item.category !== project.category
  );
  const related = [...sameCategory, ...fallbackProjects].slice(0, 2);

  const hasLive = isValidExternalUrl(project.liveUrl);
  const hasRepo = isValidExternalUrl(project.repoUrl);
  const hasVideo = isValidExternalUrl(project.videoUrl);
  const projectImages = [
    ...(project.screenshot?.src ? [project.screenshot] : []),
    ...(project.gallery || []).filter((image) => image.src),
  ];

  return (
    <main id="main-content" className="py-12 sm:py-20">
      <Container>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Projects
        </Link>

        <header className="mt-8 space-y-5 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="accent">{project.category}</Badge>
            <Badge
              variant={
                project.status === "completed"
                  ? "success"
                  : project.status === "in-progress"
                  ? "warning"
                  : "muted"
              }
            >
              {formatProjectStatus(project.status)}
            </Badge>
            {project.statusNote ? (
              <span className="text-xs text-[var(--text-muted)]">
                {project.statusNote}
              </span>
            ) : null}
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {project.title}
          </h1>

          <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.shortSummary}
          </p>

          {(hasRepo || hasLive || hasVideo) ? (
            <div className="flex flex-wrap gap-3 pt-1">
              {hasRepo ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)]/60"
                >
                  <GitHubIcon className="h-4 w-4" />
                  Repository
                </a>
              ) : null}
              {hasLive ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-foreground)] hover:opacity-90"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live Demo
                </a>
              ) : null}
              {hasVideo ? (
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)]"
                >
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                  Video Walkthrough
                </a>
              ) : null}
            </div>
          ) : null}
        </header>

        {projectImages.length > 1 ? (
          <ProjectImageGallery
            key={project.slug}
            images={projectImages}
            title={project.title}
          />
        ) : (
          <div className="mt-10">
            <ProjectPreviewMedia
              screenshot={projectImages[0] || project.screenshot}
              title={project.title}
              category={project.category}
              className="aspect-[16/9] max-h-[480px] w-full"
              sizes="(max-width: 1200px) 100vw, 1100px"
            />
          </div>
        )}

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                Overview
              </h2>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {project.overview}
              </p>
            </section>

            {project.motivation ? (
              <section className="space-y-3">
                <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                  Motivation & Context
                </h2>
                <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                  {project.motivation}
                </p>
              </section>
            ) : null}

            {project.features?.length > 0 ? (
              <section className="space-y-3">
                <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                  Key Features & Scope
                </h2>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {project.challengesAndLearnings?.length > 0 ? (
              <section className="space-y-3">
                <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                  Challenges & Learnings
                </h2>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {project.challengesAndLearnings.map((item, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          {project.technologies.length > 0 || project.role ? (
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5">
                {project.technologies.length > 0 ? (
                  <div>
                    <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                      Technology Stack
                    </h2>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <li key={tech}>
                          <Badge>{tech}</Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {project.role ? (
                  <div className="border-t border-[var(--border-subtle)] pt-5">
                    <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                      Role & Notes
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.role}
                    </p>
                  </div>
                ) : null}
              </div>
            </aside>
          ) : null}
        </div>

        {related.length > 0 ? (
          <section className="mt-16 border-t border-[var(--border-subtle)] pt-12">
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">
              Related Projects
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {item.category}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                    {item.shortSummary}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </main>
  );
}
