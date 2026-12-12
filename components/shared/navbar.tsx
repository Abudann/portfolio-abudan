"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { LanguageToggle } from "./language-toggle";
import { useLanguage } from "./language-provider";
import { getDictionary } from "@/lib/i18n";
import { getCvFilename, getCvUrl, siteConfig } from "@/lib/utils";

const NAV_SECTION_IDS = ["work", "capabilities", "track-record", "about", "contact"] as const;

export function Navbar() {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const dict = getDictionary(locale);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const navLinks = [
    { href: "/#work", id: "work", label: dict.nav.work },
    { href: "/#capabilities", id: "capabilities", label: dict.nav.capabilities },
    { href: "/#track-record", id: "track-record", label: dict.nav.trackRecord },
    { href: "/#about", id: "about", label: dict.nav.about },
    { href: "/#contact", id: "contact", label: dict.nav.contact },
  ];

  const cvHref = getCvUrl(locale);
  const cvFilename = getCvFilename(locale);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (window.scrollY < 180) {
        setActiveSection("");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const observers: IntersectionObserver[] = [];
    NAV_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [pathname]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    },
    [isOpen]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMobileMenu = () => setIsOpen(false);

  return (
    <>
      <header
        className={`border-border-default fixed top-0 right-0 left-0 z-40 border-b transition-colors duration-200 ${
          scrolled ? "bg-navbar-bg backdrop-blur-md" : "bg-canvas"
        }`}
      >
        <nav
          className="section-container flex h-16 items-center justify-between"
          aria-label="Primary"
        >
          {/* Wordmark + Location */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-ink-primary hover:text-accent-highlight text-lg font-bold tracking-[-0.025em] transition-colors"
            >
              {siteConfig.name}
            </Link>
            <span className="text-ink-muted hidden font-mono text-xs sm:inline">
              / {siteConfig.shortLocation}
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === "/" && activeSection === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? "text-ink-primary decoration-accent-highlight underline decoration-2 underline-offset-[6px]"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <a
              href={cvHref}
              download={cvFilename}
              className="text-accent-highlight hover:text-ink-primary inline-flex items-center gap-1 font-mono text-xs font-medium tracking-[0.06em] uppercase transition-colors"
            >
              {dict.common.cvNavLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <div className="flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <LanguageToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="border-border-default bg-surface text-ink-primary hover:border-border-strong flex h-9 w-9 cursor-pointer items-center justify-center rounded-[6px] border transition-colors"
              aria-label={isOpen ? dict.common.closeMenu : dict.common.openMenu}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Backdrop */}
      <div
        className={`fixed inset-0 top-16 z-40 bg-black/45 transition-opacity duration-200 md:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <div
        className={`border-border-default bg-canvas fixed top-16 right-0 bottom-0 z-50 w-72 border-l p-6 transition-transform duration-200 ease-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label={dict.common.navMenuLabel}
      >
        <div className="flex flex-col gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === "/" && activeSection === link.id;
            return (
              <Link
                key={link.id}
                href={link.href}
                onClick={closeMobileMenu}
                className={`rounded-[6px] px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-subtle text-ink-primary"
                    : "text-ink-secondary hover:bg-subtle/60 hover:text-ink-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="border-border-default mt-6 border-t pt-6">
          <a
            href={cvHref}
            download={cvFilename}
            onClick={closeMobileMenu}
            className="bg-accent-primary text-accent-primary-fg hover:bg-accent-primary-hover flex h-10 w-full items-center justify-center gap-2 rounded-[6px] px-4 text-sm font-medium transition-colors"
          >
            {dict.common.downloadCv}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  );
}
