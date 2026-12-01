"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { siteConfig } from "@/lib/utils";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: "easeOut" as const },
      };

  return (
    <section id="hero" className="border-border-default bg-canvas border-b">
      <div className="section-container py-12 md:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Positioning, Actions & Proof Strip */}
          <motion.div {...fadeProps} className="lg:col-span-7">
            {/* Calm static status eyebrow */}
            {siteConfig.availableForWork && (
              <div className="mb-6 inline-flex items-center gap-2.5">
                <span
                  className="bg-status-available h-2 w-2 shrink-0 rounded-full"
                  aria-hidden="true"
                />
                <span className="text-ink-secondary font-mono text-xs font-medium tracking-[0.06em] uppercase">
                  Open for Full-Time &amp; Freelance · Jakarta / Remote
                </span>
              </div>
            )}

            {/* Editorial Mixed-Type Headline */}
            <h1 className="text-ink-primary max-w-[19ch] text-[38px] leading-[1.1] font-semibold tracking-[-0.025em] sm:text-5xl lg:text-[54px]">
              Membangun produk web &amp; mobile yang{" "}
              <span className="text-accent-highlight font-serif text-[1.18em] font-normal italic">
                teruji
              </span>{" "}
              hingga produksi.
            </h1>

            {/* Hybrid Value Prop */}
            <p className="text-ink-secondary mt-6 max-w-xl text-base leading-[1.65] md:text-[17px]">
              {siteConfig.tagline}
            </p>

            {/* Swiss 6px CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/#work" className={buttonClasses({ variant: "primary", size: "md" })}>
                Lihat Karya Pilihan
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="/cv/Abudan_CV.pdf"
                download
                className={buttonClasses({ variant: "secondary", size: "md" })}
              >
                <Download className="h-4 w-4" />
                Unduh CV (PDF)
              </a>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "ghost", size: "md" })}
              >
                GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Proof Strip (replaces generic glass counter) */}
            <dl className="border-border-default mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t pt-6 sm:grid-cols-4">
              {siteConfig.proofHighlights.map((item) => (
                <div key={item.value} className="space-y-1">
                  <dt className="text-ink-primary text-base font-semibold tracking-[-0.015em] md:text-[17px]">
                    {item.value}
                  </dt>
                  <dd className="text-ink-muted font-mono text-[11px] leading-snug">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right Column: Framed 4:5 Editorial Portrait */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 18 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.5, delay: 0.08, ease: "easeOut" as const },
                })}
            className="mx-auto w-full max-w-[400px] lg:col-span-5 lg:ml-auto lg:max-w-[416px]"
          >
            <figure className="border-border-default bg-surface rounded-[10px] border p-3">
              <div className="border-border-default bg-subtle relative aspect-[4/4.65] w-full overflow-hidden rounded-[6px] border">
                <Image
                  src="/images/abudan-formal.png"
                  alt="Abudan — Full-Stack Web & Mobile Engineer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover object-[center_18%]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-0.5 font-mono text-[11px] tracking-[0.04em] uppercase">
                <span className="text-ink-secondary">Abudan · Full-Stack &amp; Mobile</span>
                <span className="text-accent-highlight font-medium">JKT · ID</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
