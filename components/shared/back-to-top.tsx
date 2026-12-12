"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "./language-provider";
import { getDictionary } from "@/lib/i18n";

export function BackToTop() {
  const { locale } = useLanguage();
  const dict = getDictionary(locale);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={`border-border-strong bg-surface text-ink-primary hover:border-ink-primary fixed right-6 bottom-6 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-[6px] border transition-all duration-200 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
      aria-label={dict.common.backToTop}
      title={dict.common.backToTop}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
