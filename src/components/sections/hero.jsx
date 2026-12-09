"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, GraduationCap, UserRound } from "lucide-react";
import { profile } from "@/data/profile";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { CvActionButton } from "@/components/shared/cv-action-button";
import { SocialLinks } from "@/components/shared/social-links";

const EASE_OUT = [0.22, 1, 0.36, 1];

export function Hero() {
  const hasPortrait = Boolean(profile.portrait?.src);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.28]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[440px] w-[440px] rounded-full bg-[var(--accent)]/10 blur-[110px]"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="space-y-7 lg:col-span-7"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
                <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>BSc in CSE · International Islamic University Chittagong (2026)</span>
              </div>

              {profile.availabilityNote ? (
                <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
                  {profile.availabilityNote}
                </p>
              ) : null}

              <h1 className="text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                {profile.displayName}
              </h1>

              <p className="font-mono text-sm font-medium tracking-wide text-[var(--accent)] sm:text-base">
                {profile.headline}
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {profile.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button href="#projects" variant="primary" size="lg">
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <CvActionButton
                variant="secondary"
                size="lg"
                label="Download CV"
                showViewLink={profile.cv.available}
              />
            </div>

            <div className="pt-1">
              <SocialLinks />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-sm lg:ml-auto lg:mr-0">
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 shadow-xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]">
                  {hasPortrait ? (
                    <Image
                      src={profile.portrait.src}
                      alt={profile.portrait.alt}
                      fill
                      preload
                      sizes="(max-width: 1024px) 384px, 420px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-muted)]">
                        <UserRound className="h-9 w-9" aria-hidden="true" />
                      </div>
                      <p className="mt-5 font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                        Portrait Placeholder
                      </p>
                      <p className="mt-2 max-w-[240px] text-sm font-medium text-[var(--text-primary)]">
                        {profile.fullName}
                      </p>
                      <p className="mt-1.5 max-w-[250px] text-xs leading-relaxed text-[var(--text-muted)]">
                        {profile.portrait.placeholderNote}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between px-1 pb-0.5 text-xs text-[var(--text-muted)]">
                  <span className="font-mono">{profile.fullName}</span>
                  <span>{profile.locationLabel}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
