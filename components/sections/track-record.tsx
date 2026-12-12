"use client";

import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLanguage } from "@/components/shared/language-provider";
import { getDictionary } from "@/lib/i18n";

export function TrackRecord() {
  const { locale } = useLanguage();
  const dict = getDictionary(locale);

  return (
    <section id="track-record" className="bg-canvas py-20 md:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow={dict.trackRecord.eyebrow}
          title={dict.trackRecord.title}
          subtitle={dict.trackRecord.subtitle}
        />

        {/* Chronological Experience List (left-aligned CV index) */}
        <div className="border-border-default divide-border-default divide-y border-t">
          {dict.trackRecord.experience.map((exp) => {
            const period =
              exp.startDate === exp.endDate ? exp.startDate : `${exp.startDate} — ${exp.endDate}`;

            return (
              <article
                key={`${exp.company}-${exp.startDate}`}
                className="grid gap-3 py-7 md:grid-cols-12 md:gap-10"
              >
                <div className="space-y-1 md:col-span-3">
                  <p className="text-ink-muted font-mono text-xs">{period}</p>
                  <p className="text-accent-highlight font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
                    {exp.type}
                  </p>
                </div>

                <div className="space-y-2.5 md:col-span-9">
                  <div>
                    <h3 className="text-ink-primary text-lg leading-[1.3] font-semibold tracking-[-0.015em] md:text-xl">
                      {exp.position}
                    </h3>
                    <p className="text-ink-muted mt-0.5 text-[13px]">
                      {exp.company} · {exp.location}
                    </p>
                  </div>

                  <p className="text-ink-secondary max-w-3xl text-sm leading-[1.65] md:text-[15px]">
                    {exp.description}
                  </p>

                  <p className="text-ink-muted pt-0.5 font-mono text-xs">
                    {exp.techStack.join(" · ")}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Education & Selected Certifications 2-Column Editorial Block */}
        <div className="border-border-default mt-12 grid gap-12 border-t pt-12 lg:grid-cols-12 lg:gap-12">
          {/* Formal Education */}
          <div className="space-y-5 lg:col-span-6">
            <h3 className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
              {dict.trackRecord.educationHeading}
            </h3>

            <div className="space-y-4">
              {dict.trackRecord.education.map((edu) => (
                <div
                  key={edu.institution}
                  className="border-border-default bg-surface rounded-[10px] border p-5"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-ink-muted font-mono text-xs">
                      {edu.startYear} — {edu.endYear}
                    </span>
                    <span className="text-accent-highlight font-mono text-xs font-medium tracking-[0.04em] uppercase">
                      {edu.highlight}
                    </span>
                  </div>

                  <h4 className="text-ink-primary text-[17px] font-semibold tracking-[-0.01em]">
                    {edu.institution}
                  </h4>
                  <p className="text-ink-secondary mt-0.5 text-[13px] font-medium">{edu.degree}</p>
                  <p className="text-ink-muted mt-2 text-[13px] leading-[1.6]">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Certifications (Compact hairline rows) */}
          <div className="space-y-5 lg:col-span-6">
            <h3 className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
              {dict.trackRecord.certificationsHeading(dict.trackRecord.certificates.length)}
            </h3>

            <div className="border-border-default divide-border-default divide-y border-t border-b">
              {dict.trackRecord.certificates.map((cert) => (
                <div
                  key={`${cert.title}-${cert.date}`}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div className="min-w-0">
                    <p className="text-ink-primary text-sm leading-snug font-medium">
                      {cert.title}
                    </p>
                    <p className="text-ink-muted mt-0.5 font-mono text-xs">
                      {cert.issuer} · {cert.date}
                      {cert.credentialId ? ` · ${cert.credentialId}` : ""}
                    </p>
                  </div>

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-highlight hover:text-ink-primary inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium transition-colors"
                    >
                      {dict.trackRecord.verify}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-ink-muted shrink-0 font-mono text-xs">
                      {dict.trackRecord.certified}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
