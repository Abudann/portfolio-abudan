"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Play, Volume2 } from "lucide-react";
import { useLanguage } from "@/components/shared/language-provider";
import { getDictionary } from "@/lib/i18n";
import type { ProjectVideoItem } from "@/lib/mdx";

interface VideoShowcaseProps {
  videos: ProjectVideoItem[];
}

type ModeFilter = "All" | "2D Explainer" | "2.5D Diorama";

export function VideoShowcase({ videos }: VideoShowcaseProps) {
  const { locale } = useLanguage();
  const dict = getDictionary(locale);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [modeFilter, setModeFilter] = useState<ModeFilter>("All");
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  if (!videos || videos.length === 0) return null;

  const modes: ModeFilter[] = ["All", "2D Explainer", "2.5D Diorama"];
  const visibleVideos =
    modeFilter === "All" ? videos : videos.filter((v) => v.mode === modeFilter);

  const handleActivate = (id: string) => {
    Object.entries(videoRefs.current).forEach(([key, el]) => {
      if (key !== id && el && !el.paused) {
        el.pause();
      }
    });
    setActiveId(id);
  };

  return (
    <section className="border-border-default space-y-6 border-t pt-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
            {dict.videoShowcase.eyebrow}
          </p>
          <h2 className="text-ink-primary text-xl font-semibold tracking-[-0.015em] md:text-[22px]">
            {dict.videoShowcase.heading}
          </h2>
          <p className="text-ink-secondary max-w-2xl text-sm leading-[1.65] md:text-[15px]">
            {dict.videoShowcase.subtitle}
          </p>
        </div>

        {/* Mode Filter Tabs */}
        <div
          className="border-border-default bg-surface inline-flex self-start rounded-[6px] border p-0.5 font-mono text-[11px] sm:self-end"
          role="group"
          aria-label="Filter episodes by render engine"
        >
          {modes.map((mode) => {
            const isSelected = modeFilter === mode;
            const label =
              mode === "All" ? `${dict.videoShowcase.allModeLabel} (${videos.length})` : mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setModeFilter(mode)}
                aria-pressed={isSelected}
                className={`cursor-pointer rounded-[4px] px-2.5 py-1.5 transition-colors ${
                  isSelected
                    ? "bg-accent-primary text-accent-primary-fg font-medium"
                    : "text-ink-muted hover:text-ink-primary"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Vertical 9:16 Showcase Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleVideos.map((video) => {
          const isPlaying = activeId === video.id;
          return (
            <article
              key={video.id}
              className="border-border-default bg-surface flex flex-col overflow-hidden rounded-[10px] border p-3 transition-colors duration-200 hover:border-border-strong"
            >
              {/* 9:16 Vertical Stage */}
              <div className="border-border-default bg-subtle relative aspect-[9/16] w-full overflow-hidden rounded-[6px] border">
                {isPlaying ? (
                  <video
                    ref={(el) => {
                      videoRefs.current[video.id] = el;
                    }}
                    src={video.src}
                    poster={video.poster}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                    onPlay={() => {
                      Object.entries(videoRefs.current).forEach(([key, el]) => {
                        if (key !== video.id && el && !el.paused) {
                          el.pause();
                        }
                      });
                    }}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => handleActivate(video.id)}
                    aria-label={dict.videoShowcase.playEpisode(video.episode, video.title)}
                    className="group relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden text-left"
                  >
                    <Image
                      src={video.poster}
                      alt={`${video.episode} — ${video.title}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/20 transition-opacity duration-200 group-hover:opacity-90"
                      aria-hidden="true"
                    />

                    {/* Top Metadata Pills */}
                    <div className="absolute top-2.5 right-2.5 left-2.5 flex items-center justify-between gap-2">
                      <span className="bg-surface/92 text-ink-primary border-border-default rounded-[4px] border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.05em] uppercase backdrop-blur-xs">
                        {video.episode}
                      </span>
                      <span className="bg-black/65 rounded-[4px] px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-xs">
                        {video.duration}
                      </span>
                    </div>

                    {/* Center Swiss Play Control */}
                    <span className="bg-accent-primary text-accent-primary-fg border-surface/80 flex h-12 w-12 items-center justify-center rounded-[6px] border shadow-md transition-transform duration-200 group-hover:scale-105">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>

                    {/* Bottom Engine Pill */}
                    <span className="bg-surface/92 text-accent-highlight border-border-default absolute bottom-2.5 left-2.5 rounded-[4px] border px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.04em] uppercase backdrop-blur-xs">
                      {video.mode}
                    </span>
                  </button>
                )}
              </div>

              {/* Episode Meta & Narrative */}
              <div className="mt-3 flex flex-1 flex-col gap-1.5 px-0.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-accent-highlight font-mono text-[11px] font-medium tracking-[0.05em] uppercase">
                    {video.episode} · {video.mode}
                  </span>
                  {isPlaying ? (
                    <span className="text-status-available inline-flex items-center gap-1 font-mono text-[10px] font-medium uppercase">
                      <Volume2 className="h-3 w-3" />
                      {dict.videoShowcase.playingBadge}
                    </span>
                  ) : (
                    <span className="text-ink-muted font-mono text-[11px]">{video.duration}</span>
                  )}
                </div>

                <h3 className="text-ink-primary text-[15px] leading-snug font-semibold tracking-[-0.01em]">
                  {video.title}
                </h3>

                <p className="text-ink-secondary text-xs leading-[1.6]">{video.description}</p>
              </div>
            </article>
          );
        })}
      </div>

      <p className="text-ink-muted font-mono text-[11px] tracking-[0.04em] uppercase">
        {dict.videoShowcase.formatNote}
      </p>
    </section>
  );
}
