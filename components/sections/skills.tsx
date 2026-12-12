"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { useLanguage } from "@/components/shared/language-provider";
import { getDictionary } from "@/lib/i18n";

export function Skills() {
  const { locale } = useLanguage();
  const dict = getDictionary(locale);

  return (
    <section
      id="capabilities"
      className="border-border-default bg-subtle border-y py-20 md:py-24"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow={dict.skills.eyebrow}
          title={dict.skills.title}
          subtitle={dict.skills.subtitle}
        />

        <div className="border-border-default divide-border-default divide-y border-t border-b">
          {dict.skills.items.map((cap) => (
            <div
              key={cap.index}
              className="grid gap-4 py-7 md:grid-cols-12 md:items-start md:gap-8"
            >
              {/* Index */}
              <div className="md:col-span-1">
                <span className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em]">
                  {cap.index}
                </span>
              </div>

              {/* Domain Title & Focus */}
              <div className="md:col-span-3">
                <h3 className="text-ink-primary text-[17px] leading-[1.35] font-semibold tracking-[-0.01em]">
                  {cap.title}
                </h3>
                <p className="text-ink-muted mt-1 text-[13px] leading-snug">{cap.focus}</p>
              </div>

              {/* Stack */}
              <div className="md:col-span-5">
                <p className="text-ink-secondary text-sm leading-[1.7] md:text-[15px]">
                  {cap.stack.join(" · ")}
                </p>
              </div>

              {/* Concrete Proof Links */}
              <div className="md:col-span-3">
                <p className="text-ink-muted font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
                  {dict.skills.provenIn}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1 text-[13px]">
                  {cap.proofLinks.map((proof, idx) => (
                    <span key={proof.label} className="inline-flex items-center gap-2">
                      <Link
                        href={proof.href}
                        className="text-ink-primary hover:text-accent-highlight decoration-border-strong underline underline-offset-4 transition-colors"
                      >
                        {proof.label}
                      </Link>
                      {idx < cap.proofLinks.length - 1 && (
                        <span className="text-ink-muted" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
