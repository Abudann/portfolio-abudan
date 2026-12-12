import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/mdx";
import { SITE_URL, siteConfig } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const flagshipSet = new Set<string>(siteConfig.flagshipOrder);
  const projects = getAllProjects();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.frontmatter.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: flagshipSet.has(project.frontmatter.slug) ? 0.85 : 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
