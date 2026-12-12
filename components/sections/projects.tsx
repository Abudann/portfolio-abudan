"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { FlagshipProjectCard, ArchiveProjectCard } from "@/components/ui/project-card";
import { useLanguage } from "@/components/shared/language-provider";
import { getDictionary } from "@/lib/i18n";
import { Project } from "@/lib/mdx";
import { type Locale, siteConfig } from "@/lib/utils";

interface ProjectsProps {
  projectsByLocale: Record<Locale, Project[]>;
}

const CATEGORIES = ["All", "Web App", "Mobile App", "CLI & AI Tools", "Marketplace", "Dashboard"];

export function Projects({ projectsByLocale }: ProjectsProps) {
  const { locale } = useLanguage();
  const dict = getDictionary(locale);
  const projects = projectsByLocale[locale] ?? projectsByLocale.en;

  const [activeCategory, setActiveCategory] = useState("All");
  const tabIdPrefix = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const flagshipSlugs = new Set<string>(siteConfig.flagshipOrder);

  const flagshipProjects = siteConfig.flagshipOrder
    .map((slug) => projects.find((p) => p.frontmatter.slug === slug))
    .filter((p): p is Project => Boolean(p));

  const archiveProjects = projects.filter((p) => !flagshipSlugs.has(p.frontmatter.slug));

  const displayedArchive =
    activeCategory === "All"
      ? archiveProjects
      : projects.filter((p) => p.frontmatter.category === activeCategory);

  const activeIndex = CATEGORIES.indexOf(activeCategory);
  const activeTabId = `${tabIdPrefix}-tab-${activeIndex}`;

  const selectCategory = (index: number, shouldFocus = false) => {
    setActiveCategory(CATEGORIES[index]);
    const targetTab = tabRefs.current[index];
    if (targetTab) {
      targetTab.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (shouldFocus) targetTab.focus();
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % CATEGORIES.length;
    else if (e.key === "ArrowLeft") nextIndex = (index - 1 + CATEGORIES.length) % CATEGORIES.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = CATEGORIES.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      selectCategory(nextIndex, true);
    }
  };

  const primaryArchiveCards =
    activeCategory === "All" ? displayedArchive.slice(0, 3) : displayedArchive;
  const compactArchiveItems = activeCategory === "All" ? displayedArchive.slice(3) : [];
  const activeCategoryLabel = dict.projects.categoryLabels[activeCategory] ?? activeCategory;

  return (
    <section id="work" className="bg-canvas py-20 md:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow={dict.projects.eyebrow}
          title={dict.projects.title}
          subtitle={dict.projects.subtitle}
        />

        {/* Tier 1: Flagship Case Studies */}
        <div className="space-y-6">
          {flagshipProjects.map((project, index) => (
            <FlagshipProjectCard key={project.frontmatter.slug} project={project} index={index} />
          ))}
        </div>

        {/* Tier 2: Archive Filter & Compact Grid */}
        <div className="mt-16">
          <div className="border-border-default mb-7 flex flex-col justify-between gap-4 border-b pb-3 sm:flex-row sm:items-end">
            <p className="text-ink-muted font-mono text-xs font-medium tracking-[0.06em] uppercase">
              {activeCategory === "All"
                ? dict.projects.archiveHeadingDefault(archiveProjects.length)
                : dict.projects.archiveHeadingFiltered(activeCategoryLabel, displayedArchive.length)}
            </p>

            <div
              className="tablist-scroller flex items-center gap-5"
              role="tablist"
              aria-label={dict.projects.filterAriaLabel}
            >
              {CATEGORIES.map((category, index) => {
                const isActive = activeCategory === category;
                const catLabel = dict.projects.categoryLabels[category] ?? category;
                const label = category === "All" ? `${catLabel} (${projects.length})` : catLabel;
                return (
                  <button
                    key={category}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    id={`${tabIdPrefix}-tab-${index}`}
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectCategory(index)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`project-tab cursor-pointer pb-2 font-mono text-xs transition-colors ${
                      isActive
                        ? "text-ink-primary font-medium"
                        : "text-ink-muted hover:text-ink-primary"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="project-archive-grid"
            role="tabpanel"
            aria-labelledby={activeTabId}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {primaryArchiveCards.map((project) => (
              <ArchiveProjectCard key={project.frontmatter.slug} project={project} />
            ))}

            {primaryArchiveCards.length === 0 && (
              <p className="text-ink-muted col-span-full py-10 text-center font-mono text-sm">
                {dict.projects.emptyCategory}
              </p>
            )}
          </div>

          {/* Remaining compact archive links when viewing default All */}
          {compactArchiveItems.length > 0 && (
            <div className="border-border-default bg-surface mt-6 flex flex-col justify-between gap-3 rounded-[6px] border px-5 py-4 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs">
                <span className="text-ink-muted uppercase">
                  {dict.projects.moreArchiveLabel(compactArchiveItems.length)}
                </span>
                {compactArchiveItems.map((proj, idx) => (
                  <span key={proj.frontmatter.slug} className="inline-flex items-center gap-3">
                    <Link
                      href={`/projects/${proj.frontmatter.slug}`}
                      className="text-ink-primary hover:text-accent-highlight decoration-border-strong underline underline-offset-4 transition-colors"
                    >
                      {proj.frontmatter.title} ({proj.frontmatter.techStack.slice(0, 2).join(" · ")})
                    </Link>
                    {idx < compactArchiveItems.length - 1 && (
                      <span className="text-ink-muted" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-highlight hover:text-ink-primary inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium transition-colors"
              >
                {dict.projects.viewAllGithub}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
