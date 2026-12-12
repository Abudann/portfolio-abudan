"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useLanguage } from "@/components/shared/language-provider";
import { getDictionary } from "@/lib/i18n";
import type { ProjectScreenshotItem } from "@/lib/mdx";

interface ImageGalleryProps {
  images: (string | ProjectScreenshotItem)[];
  title: string;
  layout?: "default" | "mobile";
}

export function ImageGallery({ images, title, layout = "default" }: ImageGalleryProps) {
  const { locale } = useLanguage();
  const dict = getDictionary(locale);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const normalizedImages: ProjectScreenshotItem[] = images.map((item) =>
    typeof item === "string" ? { src: item } : item
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % normalizedImages.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + normalizedImages.length) % normalizedImages.length
        );
      }
    },
    [selectedIndex, normalizedImages.length]
  );

  useEffect(() => {
    if (selectedIndex !== null) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, handleKeyDown]);

  if (!normalizedImages || normalizedImages.length === 0) return null;

  const isMobile = layout === "mobile";
  const selectedItem = selectedIndex !== null ? normalizedImages[selectedIndex] : null;

  return (
    <section className="space-y-5">
      <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
        {isMobile ? dict.gallery.eyebrowMobile : dict.gallery.eyebrow}
      </p>

      <div
        className={
          isMobile
            ? "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
            : "grid gap-6 sm:grid-cols-2"
        }
      >
        {normalizedImages.map((item, i) => (
          <figure
            key={item.src}
            className="border-border-default bg-surface hover:border-border-strong group cursor-pointer overflow-hidden rounded-[10px] border p-2.5 transition-colors duration-200"
            onClick={() => setSelectedIndex(i)}
            role="button"
            tabIndex={0}
            aria-label={dict.gallery.viewFullscreenAria(item.caption ?? title, i + 1)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedIndex(i);
              }
            }}
          >
            <div
              className={`border-border-default bg-subtle relative flex items-center justify-center overflow-hidden rounded-[6px] border ${
                isMobile ? "aspect-[9/16]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={item.src}
                alt={item.caption ?? `${title} Screenshot ${i + 1}`}
                fill
                sizes={
                  isMobile
                    ? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 240px"
                    : "(max-width: 768px) 100vw, 50vw"
                }
                className={`object-contain transition-transform duration-300 group-hover:scale-[1.015] ${
                  isMobile ? "p-1.5" : "p-1"
                }`}
              />
              <span className="bg-surface/90 text-ink-primary border-border-default absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-[4px] border px-2 py-1 font-mono text-[11px] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Expand className="h-3 w-3" />
                {dict.gallery.enlarge}
              </span>
            </div>
            <figcaption className="text-ink-muted mt-2.5 px-0.5 font-mono text-[11px] leading-snug tracking-[0.03em] uppercase">
              FIG {String(i + 2).padStart(2, "0")} — {item.caption ?? title}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Pure-CSS Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          className="animate-lightbox-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs sm:p-8"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={dict.gallery.fullscreenAria(selectedItem.caption ?? title)}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(null);
            }}
            className="bg-surface text-ink-primary border-border-default hover:border-border-strong absolute top-4 right-4 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-[6px] border transition-colors sm:top-6 sm:right-6"
            aria-label={dict.gallery.closeLightbox}
            autoFocus
          >
            <X className="h-5 w-5" />
          </button>

          {normalizedImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex(
                    (selectedIndex - 1 + normalizedImages.length) % normalizedImages.length
                  );
                }}
                className="bg-surface text-ink-primary border-border-default hover:border-border-strong absolute left-3 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-[6px] border transition-colors sm:left-6"
                aria-label={dict.gallery.previousImage}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex((selectedIndex + 1) % normalizedImages.length);
                }}
                className="bg-surface text-ink-primary border-border-default hover:border-border-strong absolute right-3 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-[6px] border transition-colors sm:right-6"
                aria-label={dict.gallery.nextImage}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="animate-lightbox-panel relative flex h-full max-h-[88vh] w-full max-w-5xl flex-col items-center justify-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[10px]">
              <Image
                src={selectedItem.src}
                alt={selectedItem.caption ?? `${title} Fullscreen Screenshot`}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
            {selectedItem.caption && (
              <p className="bg-surface/90 text-ink-primary border-border-default rounded-[4px] border px-3 py-1.5 font-mono text-xs">
                FIG {String(selectedIndex + 2).padStart(2, "0")} — {selectedItem.caption} (
                {selectedIndex + 1}/{normalizedImages.length})
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
