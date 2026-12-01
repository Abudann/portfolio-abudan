import Link from "next/link";
import { siteConfig } from "@/lib/utils";

const footerLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#capabilities", label: "Capabilities" },
  { href: "/#track-record", label: "Track Record" },
  { href: "/#about", label: "About" },
  { href: "/privacy", label: "Privacy Policy" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-border-default bg-canvas border-t">
      <div className="section-container flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
        <p className="text-ink-muted font-mono text-xs">
          © {currentYear} {siteConfig.name} · {siteConfig.location}
        </p>

        <nav aria-label="Footer" className="sm:pr-14">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-ink-secondary hover:text-ink-primary font-mono text-xs transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
