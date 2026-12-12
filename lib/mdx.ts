import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Locale } from "@/lib/utils";

const PROJECTS_DIR = path.join(process.cwd(), "content/projects");
const PROJECTS_EN_DIR = path.join(PROJECTS_DIR, "en");

export interface ProjectScreenshotItem {
  src: string;
  caption?: string;
}

export interface ProjectVideoItem {
  id: string;
  episode: string;
  mode: "2D Explainer" | "2.5D Diorama";
  duration: string;
  title: string;
  description: string;
  src: string;
  poster: string;
}

export interface ProjectFrontmatter {
  title: string;
  slug: string;
  category: string;
  role: string;
  techStack: string[];
  timeline: string;
  status: "Completed" | "In Progress" | "Maintained";
  shortDescription: string;
  problem: string;
  solution: string;
  features: string[];
  challenges: string;
  lessonsLearned: string;
  demoUrl?: string;
  githubUrl?: string;
  thumbnail?: string;
  screenshots?: (string | ProjectScreenshotItem)[];
  galleryLayout?: "default" | "mobile";
  videos?: ProjectVideoItem[];
  featured?: boolean;
  order: number;
}

export interface Project {
  frontmatter: ProjectFrontmatter;
  content: string;
}

/**
 * Get all project slugs for generateStaticParams
 */
export function getProjectSlugs(): string[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

/**
 * Get a single project by slug and locale (defaults to English "en", falls back to base ID file)
 */
export function getProjectBySlug(slug: string, locale: Locale = "en"): Project | null {
  const baseFilePath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  const enFilePath = path.join(PROJECTS_EN_DIR, `${slug}.mdx`);

  const targetPath =
    locale === "en" && fs.existsSync(enFilePath) ? enFilePath : baseFilePath;

  if (!fs.existsSync(targetPath)) return null;

  const fileContent = fs.readFileSync(targetPath, "utf-8");
  const { data, content } = matter(fileContent);

  return {
    frontmatter: data as ProjectFrontmatter,
    content,
  };
}

/**
 * Get all projects for a given locale, sorted by order field
 */
export function getAllProjects(locale: Locale = "en"): Project[] {
  const slugs = getProjectSlugs();
  const projects = slugs
    .map((slug) => getProjectBySlug(slug, locale))
    .filter((p): p is Project => p !== null)
    .sort((a, b) => a.frontmatter.order - b.frontmatter.order);

  return projects;
}

/**
 * Get all projects for both locales in a single object for static client switching
 */
export function getAllProjectsByLocale(): Record<Locale, Project[]> {
  return {
    en: getAllProjects("en"),
    id: getAllProjects("id"),
  };
}
