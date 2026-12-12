import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ProjectDetailView } from "@/components/sections/project-detail-view";
import { getAllProjects, getProjectBySlug, getProjectSlugs } from "@/lib/mdx";

export async function generateStaticParams() {
  const slugs = getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug, "en");

  if (!project) return { title: "Not Found" };

  return {
    title: `${project.frontmatter.title} — Case Study`,
    description: project.frontmatter.shortDescription,
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      title: `${project.frontmatter.title} — Case Study | Abudan`,
      description: project.frontmatter.shortDescription,
      url: `/projects/${slug}`,
      images: project.frontmatter.thumbnail ? [project.frontmatter.thumbnail] : undefined,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const enProject = getProjectBySlug(slug, "en");
  const idProject = getProjectBySlug(slug, "id");

  if (!enProject || !idProject) {
    notFound();
  }

  const enProjects = getAllProjects("en");
  const idProjects = getAllProjects("id");

  const enIdx = enProjects.findIndex((p) => p.frontmatter.slug === slug);
  const idIdx = idProjects.findIndex((p) => p.frontmatter.slug === slug);

  const nextEn =
    enProjects.length > 1 ? enProjects[(enIdx + 1) % enProjects.length] : null;
  const nextId =
    idProjects.length > 1 ? idProjects[(idIdx + 1) % idProjects.length] : null;

  const cleanedEnMdx = enProject.content.replace(/^\s*#\s+[^\n]+\n+/, "").trim();
  const cleanedIdMdx = idProject.content.replace(/^\s*#\s+[^\n]+\n+/, "").trim();

  const mdxComponents = {
    h1: (props: React.ComponentPropsWithoutRef<"h2">) => <h2 {...props} />,
  };

  const enBody =
    cleanedEnMdx.length > 0 ? (
      <MDXRemote source={cleanedEnMdx} components={mdxComponents} />
    ) : null;

  const idBody =
    cleanedIdMdx.length > 0 ? (
      <MDXRemote source={cleanedIdMdx} components={mdxComponents} />
    ) : null;

  return (
    <ProjectDetailView
      frontmatterByLocale={{
        en: enProject.frontmatter,
        id: idProject.frontmatter,
      }}
      mdxBodyByLocale={{
        en: enBody,
        id: idBody,
      }}
      nextProjectByLocale={{
        en: nextEn
          ? { slug: nextEn.frontmatter.slug, title: nextEn.frontmatter.title }
          : null,
        id: nextId
          ? { slug: nextId.frontmatter.slug, title: nextId.frontmatter.title }
          : null,
      }}
    />
  );
}
