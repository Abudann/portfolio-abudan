"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";
import { Cpu, Database, Layout, Server, ShieldCheck, Smartphone } from "lucide-react";

const skillsData = [
  {
    category: "Frontend & UI",
    icon: Layout,
    items: [
      { name: "React.js & Next.js", level: 90, levelText: "Advanced" },
      { name: "TypeScript & JavaScript (ES6+)", level: 88, levelText: "Advanced" },
      { name: "Tailwind CSS & Alpine.js", level: 88, levelText: "Advanced" },
      { name: "Redux Toolkit & Storybook", level: 82, levelText: "Proficient" },
    ],
  },
  {
    category: "Backend & API",
    icon: Server,
    items: [
      { name: "Node.js & Express.js", level: 85, levelText: "Advanced" },
      { name: "Laravel 11 & PHP 8.2", level: 85, levelText: "Advanced" },
      { name: "RESTful API & Auth Design", level: 85, levelText: "Advanced" },
      { name: "Python (Automation & QA)", level: 78, levelText: "Proficient" },
    ],
  },
  {
    category: "Mobile & Cross-Platform",
    icon: Smartphone,
    items: [
      { name: "Flutter 3 & Dart", level: 85, levelText: "Advanced" },
      { name: "Riverpod 2 & GoRouter", level: 82, levelText: "Proficient" },
      { name: "Clean Architecture (Offline-First)", level: 82, levelText: "Proficient" },
      { name: "Figma Design System", level: 80, levelText: "Proficient" },
    ],
  },
  {
    category: "Testing, CI/CD & DevOps",
    icon: ShieldCheck,
    items: [
      { name: "Vitest & React Testing Library", level: 85, levelText: "Advanced" },
      { name: "Cypress E2E, PHPUnit & Flutter Test", level: 84, levelText: "Advanced" },
      { name: "GitHub Actions & Branch Protection", level: 85, levelText: "Advanced" },
      { name: "Docker, Vercel & Git Workflow", level: 82, levelText: "Proficient" },
    ],
  },
  {
    category: "AI-Assisted Engineering",
    icon: Cpu,
    items: [
      { name: "Prompt Engineering for SDLC", level: 90, levelText: "Advanced" },
      { name: "Custom AI Agent Skills & Pipelines", level: 86, levelText: "Advanced" },
      { name: "Code Review & Automated QA Gates", level: 85, levelText: "Advanced" },
      { name: "LLM API & Assistant Integration", level: 82, levelText: "Proficient" },
    ],
  },
  {
    category: "Databases & Infrastructure",
    icon: Database,
    items: [
      { name: "MySQL / MariaDB & Drift SQLite", level: 86, levelText: "Advanced" },
      { name: "MongoDB & Redis", level: 75, levelText: "Intermediate" },
      { name: "Linux (Fedora) Daily Driver", level: 90, levelText: "Advanced" },
      { name: "Computer Networking (BNSP Lv. II)", level: 85, levelText: "Certified" },
    ],
  },
];

export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  };

  return (
    <section id="skills" className="bg-[var(--background-secondary)] py-24">
      <div className="section-container">
        <SectionHeading
          title="Skills & Expertise"
          subtitle="Stack teknologi, testing, CI/CD, dan AI-assisted workflow yang saya gunakan di proyek nyata."
        />

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={prefersReducedMotion ? undefined : containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillsData.map((category) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.category}
                variants={prefersReducedMotion ? undefined : itemVariants}
              >
                <Card className="h-full bg-[var(--background)]">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="bg-accent-400/10 flex h-10 w-10 items-center justify-center rounded-xl">
                      <Icon className="text-accent-400 h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-[var(--foreground)]">
                      {category.category}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {category.items.map((skill) => (
                      <div key={skill.name}>
                        <div className="mb-1.5 flex justify-between gap-2 text-sm">
                          <span className="font-medium text-[var(--foreground)]">{skill.name}</span>
                          <span className="shrink-0 text-xs text-[var(--foreground-muted)]">
                            {skill.levelText}
                          </span>
                        </div>
                        {/* Progress Bar Container */}
                        <div
                          className="h-2 w-full overflow-hidden rounded-full bg-[var(--border)]"
                          role="progressbar"
                          aria-valuenow={skill.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${skill.name} skill level`}
                        >
                          {/* Progress Bar Fill */}
                          <motion.div
                            className="bg-accent-400 h-full rounded-full"
                            initial={
                              prefersReducedMotion ? { width: `${skill.level}%` } : { width: 0 }
                            }
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
