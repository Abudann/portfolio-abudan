"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Expand } from "lucide-react";

interface ImageGalleryProps {
  images: string[];
  title: string;
}

export function ImageGallery({ images, title }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedImage) {
        setSelectedImage(null);
      }
    },
    [selectedImage]
  );

  useEffect(() => {
    if (selectedImage) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage, handleKeyDown]);

  if (!images || images.length === 0) return null;

  return (
    <section className="space-y-5">
      <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
        05 / Galeri Tampilan &amp; Detail Antarmuka
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        {images.map((imgSrc, i) => (
          <figure
            key={imgSrc}
            className="border-border-default bg-surface hover:border-border-strong group cursor-pointer overflow-hidden rounded-[10px] border p-2.5 transition-colors duration-200"
            onClick={() => setSelectedImage(imgSrc)}
            role="button"
            tabIndex={0}
            aria-label={`Lihat ${title} Screenshot ${i + 1} dalam ukuran penuh`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedImage(imgSrc);
              }
            }}
          >
            <div className="border-border-default bg-subtle relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[6px] border">
              <Image
                src={imgSrc}
                alt={`${title} Screenshot ${i + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-1 transition-transform duration-300 group-hover:scale-[1.015]"
              />
              <span className="bg-surface/90 text-ink-primary border-border-default absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-[4px] border px-2 py-1 font-mono text-[11px] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Expand className="h-3 w-3" />
                Perbesar
              </span>
            </div>
            <figcaption className="text-ink-muted mt-2.5 px-0.5 font-mono text-[11px] tracking-[0.04em] uppercase">
              FIG {String(i + 2).padStart(2, "0")} — {title}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs sm:p-8"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} — Tampilan gambar penuh`}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
              className="bg-surface text-ink-primary border-border-default hover:border-border-strong absolute top-4 right-4 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-[6px] border transition-colors sm:top-6 sm:right-6"
              aria-label="Tutup galeri gambar"
              autoFocus
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative h-full max-h-[88vh] w-full max-w-6xl overflow-hidden rounded-[10px]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt={`${title} Fullscreen Screenshot`}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
