import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Folder } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { ImageGallery } from "@/components/ui/image-gallery";
import { getAllProjects, getProjectBySlug, getProjectSlugs } from "@/lib/mdx";
import { siteConfig } from "@/lib/utils";

export async function generateStaticParams() {
  const slugs = getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return { title: "Not Found" };

  return {
    title: `${project.frontmatter.title} — Case Study`,
    description: project.frontmatter.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = getAllProjects();
  const currentIdx = allProjects.findIndex((p) => p.frontmatter.slug === slug);
  const nextProject =
    allProjects.length > 1 ? allProjects[(currentIdx + 1) % allProjects.length] : null;

  const { frontmatter, content } = project;
  const proofSummary = siteConfig.flagshipProofs[slug] ?? frontmatter.status;
  const cleanedMdxContent = content.replace(/^\s*#\s+[^\n]+\n+/, "");

  return (
    <article className="bg-canvas py-12 md:py-16">
      <div className="mx-auto max-w-[1044px] px-5 sm:px-8">
        {/* Back Link */}
        <Link
          href="/#work"
          className="text-ink-muted hover:text-ink-primary mb-8 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.06em] uppercase transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Selected Work
        </Link>

        {/* Editorial Header */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="highlight">{frontmatter.category.toUpperCase()}</Badge>
            <span className="text-ink-muted font-mono text-xs uppercase">
              {frontmatter.timeline} · {frontmatter.status}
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
                  Live Demo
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
                  Source Code
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          )}

          {/* 4-Column Hairline Spec Bar */}
          <dl className="border-border-default grid gap-6 border-y py-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1.5">
              <dt className="text-ink-muted font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
                Peran
              </dt>
              <dd className="text-ink-primary text-[13px] font-medium">{frontmatter.role}</dd>
            </div>
            <div className="space-y-1.5">
              <dt className="text-ink-muted font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
                Timeline
              </dt>
              <dd className="text-ink-primary text-[13px] font-medium">{frontmatter.timeline}</dd>
            </div>
            <div className="space-y-1.5">
              <dt className="text-ink-muted font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
                Quality / Status
              </dt>
              <dd className="text-ink-primary text-[13px] font-medium">{proofSummary}</dd>
            </div>
            <div className="space-y-1.5">
              <dt className="text-ink-muted font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
                Stack Utama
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
                01 / Latar Belakang &amp; Masalah
              </p>
              <h2 className="text-ink-primary text-xl font-semibold tracking-[-0.015em] md:text-[22px]">
                Konteks Permasalahan
              </h2>
              <p className="text-ink-secondary text-sm leading-[1.7] md:text-[15px]">
                {frontmatter.problem}
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
                02 / Pendekatan &amp; Solusi
              </p>
              <h2 className="text-ink-primary text-xl font-semibold tracking-[-0.015em] md:text-[22px]">
                Arsitektur yang Dibangun
              </h2>
              <p className="text-ink-secondary text-sm leading-[1.7] md:text-[15px]">
                {frontmatter.solution}
              </p>
            </div>
          </section>

          {/* 03 Key Features */}
          <section className="border-border-default space-y-5 border-t pt-10">
            <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
              03 / Fitur &amp; Arsitektur Utama
            </p>
            <h2 className="text-ink-primary text-xl font-semibold tracking-[-0.015em] md:text-[22px]">
              Cakupan Implementasi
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
              04 / Tantangan Teknis &amp; Engineering Takeaway
            </p>

            <div className="border-l-accent-highlight border-border-default bg-surface space-y-3 rounded-r-[10px] border border-l-[3px] p-6 md:p-7">
              <h2 className="text-ink-primary text-[17px] font-semibold tracking-[-0.01em]">
                Tantangan Utama
              </h2>
              <p className="text-ink-secondary text-sm leading-[1.7] md:text-[15px]">
                {frontmatter.challenges}
              </p>

              <div className="border-border-default border-t pt-3.5">
                <p className="text-ink-muted text-[13px] leading-[1.65]">
                  <strong className="text-ink-primary font-medium">Takeaway:</strong>{" "}
                  {frontmatter.lessonsLearned}
                </p>
              </div>
            </div>
          </section>

          {/* 05 Screenshots Gallery */}
          {frontmatter.screenshots && frontmatter.screenshots.length > 0 && (
            <ImageGallery images={frontmatter.screenshots} title={frontmatter.title} />
          )}

          {/* MDX Deep Dive */}
          {cleanedMdxContent.trim().length > 0 && (
            <section className="border-border-default border-t pt-10">
              <div className="editorial-prose max-w-[72ch]">
                <MDXRemote
                  source={cleanedMdxContent}
                  components={{
                    h1: (props) => <h2 {...props} />,
                  }}
                />
              </div>
            </section>
          )}

          {/* Next Case Study Navigation */}
          {nextProject && (
            <nav
              aria-label="Studi kasus berikutnya"
              className="border-border-default bg-surface hover:border-border-strong group flex flex-col justify-between gap-4 rounded-[10px] border p-6 transition-colors sm:flex-row sm:items-center md:p-7"
            >
              <div className="space-y-1">
                <p className="text-ink-muted font-mono text-xs font-medium tracking-[0.06em] uppercase">
                  Studi Kasus Berikutnya
                </p>
                <p className="text-ink-primary group-hover:text-accent-highlight text-xl font-semibold tracking-[-0.015em] transition-colors">
                  {nextProject.frontmatter.title}
                </p>
              </div>

              <Link
                href={`/projects/${nextProject.frontmatter.slug}`}
                className={buttonClasses({ variant: "secondary", size: "md" })}
              >
                Baca Berikutnya
                <ArrowRight className="h-4 w-4" />
              </Link>
            </nav>
          )}
        </div>
      </div>
    </article>
  );
}
