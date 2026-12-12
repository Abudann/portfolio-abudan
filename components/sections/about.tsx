"use client";

import Image from "next/image";
import { useLanguage } from "@/components/shared/language-provider";
import { getDictionary } from "@/lib/i18n";

export function About() {
  const { locale } = useLanguage();
  const dict = getDictionary(locale);

  return (
    <section id="about" className="border-border-default bg-subtle border-y py-20 md:py-24">
      <div className="section-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Framed Coding Photo */}
          <figure className="border-border-default bg-surface rounded-[10px] border p-2.5 lg:col-span-5">
            <div className="border-border-default bg-canvas relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border">
              <Image
                src="/images/about-coding.jpg"
                alt={dict.about.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
            <figcaption className="text-ink-muted mt-2.5 px-0.5 font-mono text-[11px] tracking-[0.04em] uppercase">
              {dict.about.imageCaption}
            </figcaption>
          </figure>

          {/* Right: Concise Human Narrative + Hairline Facts Strip */}
          <div className="space-y-5 lg:col-span-7">
            <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
              {dict.about.eyebrow}
            </p>

            <h2 className="text-ink-primary text-3xl leading-[1.16] font-semibold tracking-[-0.02em] md:text-[34px]">
              {dict.about.heading}
            </h2>

            <div className="space-y-4">
              {dict.about.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-ink-secondary max-w-2xl text-sm leading-[1.7] md:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="border-border-default grid gap-5 border-t pt-6 sm:grid-cols-3">
              {dict.about.facts.map((fact) => (
                <div key={fact.label} className="space-y-1">
                  <dt className="text-ink-muted font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
                    {fact.label}
                  </dt>
                  <dd className="text-ink-primary text-[13px] font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
