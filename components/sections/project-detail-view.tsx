"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Folder } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { ImageGallery } from "@/components/ui/image-gallery";
import { VideoShowcase } from "@/components/ui/video-showcase";
import { useLanguage } from "@/components/shared/language-provider";
import { getDictionary } from "@/lib/i18n";
import type { ProjectFrontmatter } from "@/lib/mdx";
import type { Locale } from "@/lib/utils";

interface NextProjectSummary {
  slug: string;
  title: string;
}

interface ProjectDetailViewProps {
  frontmatterByLocale: Record<Locale, ProjectFrontmatter>;
  mdxBodyByLocale: Record<Locale, React.ReactNode>;
  nextProjectByLocale: Record<Locale, NextProjectSummary | null>;
}

export function ProjectDetailView({
  frontmatterByLocale,
  mdxBodyByLocale,
  nextProjectByLocale,
}: ProjectDetailViewProps) {
  const { locale } = useLanguage();
  const dict = getDictionary(locale);

  const frontmatter = frontmatterByLocale[locale] ?? frontmatterByLocale.en;
  const mdxBody = mdxBodyByLocale[locale] ?? mdxBodyByLocale.en;
  const nextProject = nextProjectByLocale[locale] ?? nextProjectByLocale.en;

  const statusLabel = dict.projectDetail.statusLabels[frontmatter.status] ?? frontmatter.status;
  const proofSummary = dict.projects.flagshipProofs[frontmatter.slug] ?? statusLabel;
  const categoryLabel = dict.projects.categoryLabels[frontmatter.category] ?? frontmatter.category;

  return (
    <article className="bg-canvas py-12 md:py-16">
      <div className="mx-auto max-w-[1044px] px-5 sm:px-8">
        {/* Back Link */}
        <Link
          href="/#work"
          className="text-ink-muted hover:text-ink-primary mb-8 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.06em] uppercase transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {dict.projectDetail.backToWork}
        </Link>

        {/* Editorial Header */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="highlight">{categoryLabel.toUpperCase()}</Badge>
            <span className="text-ink-muted font-mono text-xs uppercase">
              {frontmatter.timeline} · {statusLabel}
            </span>
          </div>

          <h1 className="text-ink-primary max-w-4xl text-3xl leading-[1.1] font-semibold tracking-[-0.025em] sm:text-5xl md:text-[52px]">
            {frontmatter.title}
          </h1>

          <p className="text-ink-secondary max-w-3xl text-base leading-[1.65] md:text-[17px]">
            {frontmatter.shortDescription}
          </p>

          {(frontmatter.demoUrl || frontmatter.githubUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {frontmatter.demoUrl && (
                <a
                  href={frontmatter.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses({ variant: "primary", size: "md" })}
                >
                  {dict.projectDetail.liveDemo}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {frontmatter.githubUrl && (
                <a
                  href={frontmatter.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses({
                    variant: frontmatter.demoUrl ? "secondary" : "primary",
                    size: "md",
                  })}
                >
                  {dict.projectDetail.sourceCode}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          )}

          {/* 4-Column Hairline Spec Bar */}
          <dl className="border-border-default grid gap-6 border-y py-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1.5">
              <dt className="text-ink-muted font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
                {dict.projectDetail.specRole}
              </dt>
              <dd className="text-ink-primary text-[13px] font-medium">{frontmatter.role}</dd>
            </div>
            <div className="space-y-1.5">
              <dt className="text-ink-muted font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
                {dict.projectDetail.specTimeline}
              </dt>
              <dd className="text-ink-primary text-[13px] font-medium">{frontmatter.timeline}</dd>
            </div>
            <div className="space-y-1.5">
              <dt className="text-ink-muted font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
                {dict.projectDetail.specQuality}
              </dt>
              <dd className="text-ink-primary text-[13px] font-medium">{proofSummary}</dd>
            </div>
            <div className="space-y-1.5">
              <dt className="text-ink-muted font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
                {dict.projectDetail.specStack}
              </dt>
              <dd className="text-ink-primary text-[13px] font-medium">
                {frontmatter.techStack.slice(0, 4).join(" · ")}
              </dd>
            </div>
          </dl>

          {/* Clean Framed Hero Screenshot (uncropped, zero dark gradient wash) */}
          <figure className="border-border-default bg-surface rounded-[10px] border p-3">
            <div className="border-border-default bg-subtle relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-[6px] border">
              {frontmatter.thumbnail ? (
                <Image
                  src={frontmatter.thumbnail}
                  alt={frontmatter.title}
                  fill
                  sizes="(max-width: 1044px) 100vw, 980px"
                  className="object-contain"
                  priority
                />
              ) : (
                <Folder className="text-ink-muted h-16 w-16 opacity-50" />
              )}
            </div>
            <figcaption className="text-ink-muted mt-3 px-0.5 font-mono text-[11px] tracking-[0.04em] uppercase">
              FIG 01 — {frontmatter.title}
            </figcaption>
          </figure>
        </header>

        {/* Main Editorial Body */}
        <div className="mt-14 space-y-14">
          {/* 01 Problem & 02 Solution */}
          <section className="grid gap-10 md:grid-cols-2 md:gap-12">
            <div className="space-y-3">
              <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
                {dict.projectDetail.problemEyebrow}
              </p>
              <h2 className="text-ink-primary text-xl font-semibold tracking-[-0.015em] md:text-[22px]">
                {dict.projectDetail.problemHeading}
              </h2>
              <p className="text-ink-secondary text-sm leading-[1.7] md:text-[15px]">
                {frontmatter.problem}
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
                {dict.projectDetail.solutionEyebrow}
              </p>
              <h2 className="text-ink-primary text-xl font-semibold tracking-[-0.015em] md:text-[22px]">
                {dict.projectDetail.solutionHeading}
              </h2>
              <p className="text-ink-secondary text-sm leading-[1.7] md:text-[15px]">
                {frontmatter.solution}
              </p>
            </div>
          </section>

          {/* 03 Key Features */}
          <section className="border-border-default space-y-5 border-t pt-10">
            <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
              {dict.projectDetail.featuresEyebrow}
            </p>
            <h2 className="text-ink-primary text-xl font-semibold tracking-[-0.015em] md:text-[22px]">
              {dict.projectDetail.featuresHeading}
            </h2>

            <ol className="border-border-default divide-border-default divide-y border-t border-b">
              {frontmatter.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-5 py-3.5">
                  <span className="text-accent-highlight shrink-0 pt-0.5 font-mono text-xs font-medium">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-ink-secondary text-sm leading-[1.65] md:text-[15px]">
                    {feature}
                  </span>
                </li>
              ))}
            </ol>

            {/* Full Tech Stack Chips */}
            <div className="flex flex-wrap gap-2 pt-2">
              {frontmatter.techStack.map((tech) => (
                <Badge key={tech} variant="default">
                  {tech}
                </Badge>
              ))}
            </div>
          </section>

          {/* 04 Engineering Challenge & Takeaway (Terracotta left pull-border callout) */}
          <section className="space-y-4">
            <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
              {dict.projectDetail.challengeEyebrow}
            </p>

            <div className="border-l-accent-highlight border-border-default bg-surface space-y-3 rounded-r-[10px] border border-l-[3px] p-6 md:p-7">
              <h2 className="text-ink-primary text-[17px] font-semibold tracking-[-0.01em]">
                {dict.projectDetail.challengeHeading}
              </h2>
              <p className="text-ink-secondary text-sm leading-[1.7] md:text-[15px]">
                {frontmatter.challenges}
              </p>

              <div className="border-border-default border-t pt-3.5">
                <p className="text-ink-muted text-[13px] leading-[1.65]">
                  <strong className="text-ink-primary font-medium">
                    {dict.projectDetail.takeawayLabel}
                  </strong>{" "}
                  {frontmatter.lessonsLearned}
                </p>
              </div>
            </div>
          </section>

          {/* 05 Vertical 9:16 Video Showcase (Riso Shorts Studio) */}
          {frontmatter.videos && frontmatter.videos.length > 0 && (
            <VideoShowcase videos={frontmatter.videos} />
          )}

          {/* 05 Screenshots Gallery */}
          {frontmatter.screenshots && frontmatter.screenshots.length > 0 && (
            <ImageGallery
              images={frontmatter.screenshots}
              title={frontmatter.title}
              layout={frontmatter.galleryLayout ?? "default"}
            />
          )}

          {/* MDX Deep Dive */}
          {mdxBody && (
            <section className="border-border-default border-t pt-10">
              <div className="editorial-prose max-w-[72ch]">{mdxBody}</div>
            </section>
          )}

          {/* Next Case Study Navigation */}
          {nextProject && (
            <nav
              aria-label={dict.projectDetail.nextCaseStudyAria}
              className="border-border-default bg-surface hover:border-border-strong group flex flex-col justify-between gap-4 rounded-[10px] border p-6 transition-colors sm:flex-row sm:items-center md:p-7"
            >
              <div className="space-y-1">
                <p className="text-ink-muted font-mono text-xs font-medium tracking-[0.06em] uppercase">
                  {dict.projectDetail.nextCaseStudyLabel}
                </p>
                <p className="text-ink-primary group-hover:text-accent-highlight text-xl font-semibold tracking-[-0.015em] transition-colors">
                  {nextProject.title}
                </p>
              </div>

              <Link
                href={`/projects/${nextProject.slug}`}
                className={buttonClasses({ variant: "secondary", size: "md" })}
              >
                {dict.projectDetail.readNext}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </nav>
          )}
        </div>
      </div>
    </article>
  );
}
