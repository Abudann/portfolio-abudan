"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Folder, Play } from "lucide-react";
import { Project } from "@/lib/mdx";
import { useLanguage } from "@/components/shared/language-provider";
import { getDictionary } from "@/lib/i18n";

interface FlagshipProjectCardProps {
  project: Project;
  index: number;
}

export function FlagshipProjectCard({ project, index }: FlagshipProjectCardProps) {
  const { locale } = useLanguage();
  const dict = getDictionary(locale);
  const { title, slug, category, timeline, shortDescription, techStack, role, thumbnail, videos } =
    project.frontmatter;

  const proofText = dict.projects.flagshipProofs[slug];
  const indexLabel = String(index + 1).padStart(2, "0");
  const hasVideos = Boolean(videos && videos.length > 0);
  const previewVideos = videos?.slice(0, 3) ?? [];

  return (
    <article className="border-border-default bg-surface hover:border-border-strong group relative overflow-hidden rounded-[10px] border p-5 transition-colors duration-200 md:p-6">
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Clean 16:9 Media Frame (uncropped, zero dark gradient wash) */}
        <div className="flex flex-col gap-2.5 lg:col-span-6">
          <div className="border-border-default bg-subtle relative aspect-video w-full overflow-hidden rounded-[6px] border">
            {thumbnail ? (
              <Image
                src={thumbnail}
                alt={title}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-contain transition-transform duration-300 group-hover:scale-[1.015]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Folder className="text-ink-muted h-10 w-10 opacity-60" />
              </div>
            )}
          </div>

          {/* Lightweight Video Showcase Strip below frame (zero overlap on thumbnail) */}
          {hasVideos && videos && (
            <div className="border-border-default bg-canvas flex items-center justify-between gap-3 rounded-[6px] border px-3 py-2">
              <span className="text-ink-primary inline-flex items-center gap-1.5 font-mono text-[11px] font-medium">
                <Play className="text-accent-highlight h-3 w-3 shrink-0 fill-current" />
                {dict.projects.videoPreviewBadge(videos.length)}
              </span>

              <div className="flex items-center gap-1.5" aria-hidden="true">
                {previewVideos.map((vid) => (
                  <div
                    key={vid.id}
                    className="border-border-default bg-subtle relative h-9 w-[20px] overflow-hidden rounded-[3px] border"
                  >
                    <Image
                      src={vid.poster}
                      alt=""
                      fill
                      sizes="20px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Editorial Details */}
        <div className="flex flex-col gap-4 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
              {indexLabel} · {dict.projects.categoryLabels[category] ?? category}
            </span>
            <span className="text-ink-muted font-mono text-xs">{timeline}</span>
          </div>

          <h3 className="text-ink-primary group-hover:text-accent-highlight text-xl leading-[1.25] font-semibold tracking-[-0.015em] transition-colors md:text-[22px]">
            <Link href={`/projects/${slug}`}>
              <span className="absolute inset-0" aria-hidden="true" />
              {title}
            </Link>
          </h3>

          <p className="text-ink-secondary text-sm leading-[1.65] md:text-[15px]">
            {shortDescription}
          </p>

          {proofText && (
            <div className="border-accent-highlight/35 bg-accent-highlight-soft text-accent-highlight rounded-[4px] border px-3 py-2 font-mono text-xs leading-relaxed">
              <span className="font-semibold">{dict.projects.proofPrefix}</span> {proofText}
            </div>
          )}

          <p className="text-ink-muted font-mono text-xs leading-relaxed">
            {techStack.join(" · ")}
          </p>

          <div className="border-border-default mt-1 flex items-center justify-between gap-4 border-t pt-3.5">
            <span className="text-ink-muted text-xs">{role}</span>
            <span className="text-ink-primary inline-flex items-center gap-1.5 text-sm font-medium">
              {dict.projects.readCaseStudy}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

interface ArchiveProjectCardProps {
  project: Project;
}

export function ArchiveProjectCard({ project }: ArchiveProjectCardProps) {
  const { locale } = useLanguage();
  const dict = getDictionary(locale);
  const { title, slug, category, timeline, shortDescription, techStack, thumbnail } =
    project.frontmatter;

  return (
    <article className="border-border-default bg-surface hover:border-border-strong group relative flex h-full flex-col overflow-hidden rounded-[10px] border p-5 transition-colors duration-200">
      <div className="border-border-default bg-subtle relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-[6px] border">
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 384px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Folder className="text-ink-muted h-8 w-8 opacity-60" />
          </div>
        )}
      </div>

      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-accent-highlight font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
          {dict.projects.categoryLabels[category] ?? category}
        </span>
        <span className="text-ink-muted font-mono text-[11px]">{timeline}</span>
      </div>

      <h3 className="text-ink-primary group-hover:text-accent-highlight mb-2 text-[17px] leading-[1.3] font-semibold tracking-[-0.01em] transition-colors">
        <Link href={`/projects/${slug}`}>
          <span className="absolute inset-0" aria-hidden="true" />
          {title}
        </Link>
      </h3>

      <p className="text-ink-secondary mb-5 line-clamp-3 flex-1 text-[13px] leading-[1.6]">
        {shortDescription}
      </p>

      <div className="border-border-default mt-auto flex items-center justify-between gap-3 border-t pt-3">
        <span className="text-ink-muted truncate font-mono text-[11px]">
          {techStack.slice(0, 3).join(" · ")}
        </span>
        <span className="text-ink-primary shrink-0 font-mono text-xs font-medium">
          {dict.projects.detailsShort}
        </span>
      </div>
    </article>
  );
}
