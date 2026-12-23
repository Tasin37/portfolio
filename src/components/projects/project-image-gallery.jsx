"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProjectImageGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];

  function showPrevious() {
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % images.length);
  }

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-labelledby="project-image-gallery-heading"
      className="mt-10"
    >
      <h2
        id="project-image-gallery-heading"
        className="mb-4 text-xl font-semibold text-[var(--text-primary)]"
      >
        Project screenshots
      </h2>
      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)]">
        <div className="relative aspect-video sm:aspect-[5/2]">
          <div
            role="group"
            aria-roledescription="slide"
            aria-label={`Screenshot ${activeIndex + 1} of ${images.length}`}
            className="absolute inset-0"
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt || `${title} screenshot ${activeIndex + 1}`}
              fill
              sizes="(max-width: 1200px) 100vw, 1100px"
              className="object-contain"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={showPrevious}
          aria-label="Show previous screenshot"
          className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white shadow-lg backdrop-blur transition-colors hover:bg-black/80 focus-visible:outline-white"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={showNext}
          aria-label="Show next screenshot"
          className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white shadow-lg backdrop-blur transition-colors hover:bg-black/80 focus-visible:outline-white"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        <p
          aria-live="polite"
          aria-atomic="true"
          className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-xs text-white backdrop-blur"
        >
          {activeIndex + 1} / {images.length}
        </p>
      </div>

      <div
        role="group"
        aria-label="Choose a screenshot"
        className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-7"
      >
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Show screenshot ${index + 1}`}
            aria-pressed={activeIndex === index}
            className={cn(
              "relative aspect-[5/2] w-full overflow-hidden rounded-lg border bg-[var(--bg-surface-elevated)] transition-colors",
              activeIndex === index
                ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/30"
                : "border-[var(--border-subtle)] opacity-70 hover:border-[var(--border-strong)] hover:opacity-100"
            )}
          >
            <Image
              src={image.src}
              alt=""
              fill
              sizes="(max-width: 640px) 112px, 144px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
