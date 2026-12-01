import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/lib/utils";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Abudan's Portfolio website.",
};

export default function PrivacyPolicy() {
  const currentYear = new Date().getFullYear();

  return (
    <article className="bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link
          href="/"
          className="text-ink-muted hover:text-ink-primary mb-8 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.06em] uppercase transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Beranda
        </Link>

        <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
          Legal · Last updated {currentYear}
        </p>
        <h1 className="text-ink-primary mt-2.5 mb-10 text-3xl font-semibold tracking-[-0.025em] md:text-4xl">
          Privacy Policy
        </h1>

        <div className="editorial-prose">
          <h2>1. Introduction</h2>
          <p>
            Welcome to my personal portfolio website ({siteConfig.name}). I respect your privacy and
            am committed to protecting any personal data you may provide while visiting this site.
          </p>

          <h2>2. Data Collection</h2>
          <p>
            This website does not use cookies for tracking or advertising purposes. However, when
            you use the Contact Form, the following information is collected solely for the purpose
            of communicating with you:
          </p>
          <ul>
            <li>Your Name</li>
            <li>Your Email Address</li>
            <li>The content of your message</li>
          </ul>

          <h2>3. Third-Party Services</h2>
          <p>
            To prevent spam and abuse on the contact form, this website uses{" "}
            <strong>Cloudflare Turnstile</strong>. Cloudflare may collect standard web log
            information and data about your interaction with the Turnstile widget to determine
            whether you are a human or a bot. Please refer to Cloudflare&apos;s privacy policy for
            more information.
          </p>
          <p>
            This website is hosted on Vercel, which may collect basic server logs and analytics data
            to monitor the health and performance of the infrastructure.
          </p>

          <h2>4. Data Usage and Retention</h2>
          <p>
            Any information submitted through the contact form is sent directly to my personal email
            address ({siteConfig.email}). The data is not stored in any database on this server. I
            will only use this information to reply to your inquiry.
          </p>

          <h2>5. Contact Me</h2>
          <p>
            If you have any questions or concerns about this Privacy Policy, please contact me via
            email at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </div>
      </div>
    </article>
  );
}
