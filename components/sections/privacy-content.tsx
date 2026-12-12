"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/lib/utils";
import { useLanguage } from "@/components/shared/language-provider";
import { getDictionary } from "@/lib/i18n";

export function PrivacyContent({ currentYear }: { currentYear: number }) {
  const { locale } = useLanguage();
  const dict = getDictionary(locale);
  const { sections } = dict.privacy;

  return (
    <article className="bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link
          href="/"
          className="text-ink-muted hover:text-ink-primary mb-8 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.06em] uppercase transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {dict.privacy.backHome}
        </Link>

        <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
          {dict.privacy.eyebrow(currentYear)}
        </p>
        <h1 className="text-ink-primary mt-2.5 mb-10 text-3xl font-semibold tracking-[-0.025em] md:text-4xl">
          {dict.privacy.title}
        </h1>

        <div className="editorial-prose">
          <h2>{sections.introTitle}</h2>
          <p>{sections.introBody}</p>

          <h2>{sections.collectionTitle}</h2>
          <p>{sections.collectionBody}</p>
          <ul>
            {sections.collectionItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>{sections.thirdPartyTitle}</h2>
          <p>
            {sections.thirdPartyTurnstilePrefix}
            <strong>{sections.thirdPartyTurnstileName}</strong>
            {sections.thirdPartyTurnstileSuffix}
          </p>
          <p>{sections.thirdPartyVercel}</p>

          <h2>{sections.retentionTitle}</h2>
          <p>{sections.retentionBody}</p>

          <h2>{sections.contactTitle}</h2>
          <p>
            {sections.contactPrefix}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            {sections.contactSuffix}
          </p>
        </div>
      </div>
    </article>
  );
}
