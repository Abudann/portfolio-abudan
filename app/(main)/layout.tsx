import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { BackToTop } from "@/components/shared/back-to-top";
import { SkipLink } from "@/components/shared/skip-link";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="main-content" role="main" className="flex-1 pt-16">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
