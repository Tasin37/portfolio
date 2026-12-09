"use client";

import { useEffect, useRef, useState } from "react";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { profile } from "@/data/profile";
import { buttonClasses } from "@/components/ui/button";

export function CvActionButton({
  variant = "secondary",
  size = "md",
  label = "Download CV",
  showViewLink = false,
  className = "",
}) {
  const [showPendingModal, setShowPendingModal] = useState(false);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!showPendingModal) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowPendingModal(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showPendingModal]);

  if (profile.cv.available && profile.cv.path) {
    return (
      <div className="inline-flex flex-wrap items-center gap-2">
        <a
          href={profile.cv.path}
          download={profile.cv.fileName}
          className={buttonClasses({ variant, size, className })}
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          {label}
        </a>
        {showViewLink ? (
          <a
            href={profile.cv.path}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses({ variant: "ghost", size })}
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            View CV
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowPendingModal(true)}
        className={buttonClasses({ variant, size, className })}
      >
        <FileText className="h-4 w-4" aria-hidden="true" />
        {label}
      </button>

      {showPendingModal ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-placeholder-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setShowPendingModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                  CV Placeholder
                </p>
                <h3
                  id="cv-placeholder-title"
                  className="text-lg font-semibold text-[var(--text-primary)]"
                >
                  CV PDF Not Yet Uploaded
                </h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setShowPendingModal(false)}
                aria-label="Close dialog"
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              A resume PDF has not been added to the public assets folder yet. To enable direct CV
              downloads and viewing:
            </p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-[var(--text-secondary)]">
              <li>
                Add your final PDF at{" "}
                <code className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-xs text-[var(--text-primary)]">
                  public/cv.pdf
                </code>
                .
              </li>
              <li>
                Set{" "}
                <code className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-xs text-[var(--text-primary)]">
                  cv.available: true
                </code>{" "}
                in{" "}
                <code className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-xs text-[var(--text-primary)]">
                  src/data/profile.js
                </code>
                .
              </li>
            </ol>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowPendingModal(false)}
                className={buttonClasses({ variant: "primary", size: "sm" })}
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
