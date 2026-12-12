"use client";

import { useState, useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/shared/language-provider";
import { getDictionary } from "@/lib/i18n";
import { getCvFilename, getCvUrl, siteConfig } from "@/lib/utils";

const DynamicTurnstile = dynamic(
  () => import("@marsidev/react-turnstile").then((mod) => mod.Turnstile),
  { ssr: false }
);

export function Contact() {
  const { locale } = useLanguage();
  const dict = getDictionary(locale);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
  const cvHref = getCvUrl(locale);
  const cvFilename = getCvFilename(locale);

  const directChannels = [
    {
      label: "EMAIL",
      value: siteConfig.email,
      href: siteConfig.social.email,
      external: false,
    },
    {
      label: "WHATSAPP",
      value: `${siteConfig.phoneDisplay} · ${dict.contact.whatsappSuffix}`,
      href: siteConfig.social.whatsappByLocale[locale],
      external: true,
    },
    {
      label: "GITHUB",
      value: "github.com/Abudann",
      href: siteConfig.social.github,
      external: true,
    },
    {
      label: "LINKEDIN",
      value: "linkedin.com/in/abudan",
      href: siteConfig.social.linkedin,
      external: true,
    },
    {
      label: dict.contact.resumeLabel,
      value: dict.contact.resumeValue,
      href: cvHref,
      external: false,
      download: cvFilename,
    },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!token) {
      setErrorMessage(dict.contact.turnstileRequiredError);
      return;
    }

    setStatus("loading");
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      token,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to send message");

      setStatus("success");
      setToken(null);
      formRef.current?.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage(dict.contact.submitError);
    }
  };

  return (
    <section id="contact" className="bg-canvas py-20 md:py-24">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Hybrid Pitch + Direct Contact Rows */}
          <div className="lg:col-span-5">
            <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
              {dict.contact.eyebrow}
            </p>
            <h2 className="text-ink-primary mt-2.5 text-3xl leading-[1.16] font-semibold tracking-[-0.02em] md:text-[34px]">
              {dict.contact.heading}
            </h2>
            <p className="text-ink-secondary mt-4 text-sm leading-[1.7] md:text-[15px]">
              {dict.contact.pitch}
            </p>

            <div className="border-border-default divide-border-default mt-8 divide-y border-t border-b">
              {directChannels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  download={channel.download}
                  className="group flex items-center justify-between gap-4 py-3.5 transition-colors"
                >
                  <span className="text-ink-muted font-mono text-[11px] font-medium tracking-[0.06em] uppercase">
                    {channel.label}
                  </span>
                  <span className="text-ink-primary group-hover:text-accent-highlight inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors">
                    {channel.value}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Clean Paper Contact Form (Swiss 6px controls, zero glassmorphism) */}
          <div className="border-border-default bg-surface rounded-[10px] border p-6 md:p-8 lg:col-span-7">
            {status === "success" ? (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
                <div className="border-border-default bg-subtle mb-4 flex h-12 w-12 items-center justify-center rounded-[6px] border">
                  <CheckCircle2 className="text-status-available h-6 w-6" />
                </div>
                <h3 className="text-ink-primary text-xl font-semibold tracking-[-0.015em]">
                  {dict.contact.successTitle}
                </h3>
                <p className="text-ink-secondary mt-2 mb-6 max-w-sm text-sm leading-relaxed">
                  {dict.contact.successBody}
                </p>
                <Button variant="secondary" size="sm" onClick={() => setStatus("idle")}>
                  {dict.contact.sendAnother}
                </Button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-ink-primary block text-[13px] font-medium">
                      {dict.contact.nameLabel} <span className="text-accent-highlight">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete="name"
                      required
                      placeholder={dict.contact.namePlaceholder}
                      className="border-border-default bg-canvas text-ink-primary placeholder:text-ink-muted focus:border-accent-primary h-11 w-full rounded-[6px] border px-3.5 text-sm transition-colors focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="text-ink-primary block text-[13px] font-medium"
                    >
                      {dict.contact.emailLabel} <span className="text-accent-highlight">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder={dict.contact.emailPlaceholder}
                      className="border-border-default bg-canvas text-ink-primary placeholder:text-ink-muted focus:border-accent-primary h-11 w-full rounded-[6px] border px-3.5 text-sm transition-colors focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="subject"
                    className="text-ink-primary block text-[13px] font-medium"
                  >
                    {dict.contact.subjectLabel} <span className="text-accent-highlight">*</span>
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    placeholder={dict.contact.subjectPlaceholder}
                    className="border-border-default bg-canvas text-ink-primary placeholder:text-ink-muted focus:border-accent-primary h-11 w-full rounded-[6px] border px-3.5 text-sm transition-colors focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="text-ink-primary block text-[13px] font-medium"
                  >
                    {dict.contact.messageLabel} <span className="text-accent-highlight">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder={dict.contact.messagePlaceholder}
                    className="border-border-default bg-canvas text-ink-primary placeholder:text-ink-muted focus:border-accent-primary w-full resize-y rounded-[6px] border px-3.5 py-3 text-sm transition-colors focus:outline-none"
                  />
                </div>

                {turnstileSiteKey ? (
                  <div className="pt-1">
                    <DynamicTurnstile
                      siteKey={turnstileSiteKey}
                      onSuccess={(t) => {
                        setToken(t);
                        setErrorMessage(null);
                      }}
                      options={{ theme: "auto" }}
                    />
                  </div>
                ) : null}

                {errorMessage && (
                  <p role="alert" className="text-error text-xs font-medium">
                    {errorMessage}
                  </p>
                )}

                <div className="border-border-default flex flex-col justify-between gap-4 border-t pt-4 sm:flex-row sm:items-center">
                  <span className="text-ink-muted font-mono text-xs">
                    {dict.contact.turnstileNotice}
                  </span>
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={status === "loading" || !token}
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        {dict.contact.sending}
                      </>
                    ) : (
                      <>
                        {dict.contact.sendMessage}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
