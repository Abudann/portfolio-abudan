import type { Metadata } from "next";
import { PrivacyContent } from "@/components/sections/privacy-content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Abudan's Portfolio website (www.abudan.my.id).",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPolicy() {
  const currentYear = new Date().getFullYear();

  return <PrivacyContent currentYear={currentYear} />;
}
