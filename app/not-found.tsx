import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="bg-canvas flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.08em] uppercase">
        Error 404 · Not Found
      </p>
      <h1 className="text-ink-primary mt-3 text-4xl font-semibold tracking-[-0.025em] sm:text-5xl">
        Halaman Tidak Ditemukan
      </h1>
      <p className="text-ink-secondary mt-4 max-w-md text-sm leading-relaxed sm:text-base">
        Maaf, halaman yang Anda cari mungkin sudah dipindahkan, dihapus, atau alamat URL-nya tidak
        tersedia.
      </p>

      <Link href="/" className={`${buttonClasses({ variant: "primary", size: "md" })} mt-8`}>
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Beranda
      </Link>
    </div>
  );
}
