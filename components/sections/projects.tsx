"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/ui/project-card";
import { Project } from "@/lib/mdx";

interface ProjectsProps {
  projects: Project[];
}

const CATEGORIES = ["All", "Web App", "Mobile App", "CLI & AI Tools", "Dashboard", "Marketplace"];

export function Projects({ projects }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const prefersReducedMotion = useReducedMotion();
  const tabIdPrefix = useId();
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.frontmatter.category === activeCategory);

  const activeIndex = CATEGORIES.indexOf(activeCategory);
  const activeTabId = `${tabIdPrefix}-tab-${activeIndex}`;

  // Fallback edge fade hints when CSS scroll-driven animations are not supported
  useEffect(() => {
    const scroller = tablistRef.current;
    if (!scroller) return;
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll(self inline)")) {
      return;
    }

    const first = scroller.firstElementChild;
    const last = scroller.lastElementChild;
    if (!first || !last) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          scroller.classList.toggle(
            target === first ? "more-start" : "more-end",
            intersectionRatio < 1
          );
        }
      },
      { root: scroller, threshold: 1, rootMargin: "1px" }
    );

    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, []);

  const selectCategory = (index: number, shouldFocus = false) => {
    const category = CATEGORIES[index];
    setActiveCategory(category);
    const targetTab = tabRefs.current[index];
    if (targetTab) {
      targetTab.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (shouldFocus) {
        targetTab.focus();
      }
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % CATEGORIES.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + CATEGORIES.length) % CATEGORIES.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = CATEGORIES.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      selectCategory(nextIndex, true);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <section id="projects" className="py-24">
      <div className="section-container">
        <SectionHeading
          title="Featured Projects"
          subtitle="Studi kasus pilihan dari aplikasi web, mobile, open-source CLI, dan AI workflow yang saya bangun hingga rilis."
        />

        {/* Single-row scrollable filter tabs */}
        <div className="mb-10 flex justify-center">
          <div
            ref={tablistRef}
            className="tablist-scroller max-w-full items-center gap-2 pb-1.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category, index) => {
              const isActive = activeCategory === category;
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
                  className="project-tab focus-visible:outline-accent-400 rounded-full bg-[var(--background-secondary)] px-5 py-2.5 text-sm font-medium text-[var(--foreground-secondary)] transition-colors duration-200 hover:bg-[var(--border-hover)] hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 aria-selected:bg-accent-400/15 aria-selected:text-accent-400"
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div
          id="project-grid"
          role="tabpanel"
          aria-labelledby={activeTabId}
          key={activeCategory}
          variants={prefersReducedMotion ? undefined : containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.frontmatter.slug}
              variants={prefersReducedMotion ? undefined : itemVariants}
              className="relative"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}

          {filteredProjects.length === 0 && (
            <div className="col-span-full py-12 text-center text-[var(--foreground-muted)]">
              Tidak ada project di kategori ini.
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
