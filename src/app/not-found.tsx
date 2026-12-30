import Link from "next/link";
import TombolWa from "@/components/malam/TombolWa";
import h from "@/components/malam/halaman.module.css";
import s from "@/components/malam/malam.module.css";
import { notFoundMetadata } from "@/lib/seo";

export const metadata = notFoundMetadata;

const LINKS = [
  { label: "Cetak Buku Yasin", href: "/cetak-yasin" },
  { label: "Cetak Kwitansi", href: "/cetak-kwitansi" },
  { label: "Cetak Nota NCR", href: "/cetak-nota" },
  { label: "Kontak dan Lokasi", href: "/kontak" },
];

export default function NotFound() {
  return (
    <main id="main" className={`${s.malam} ${h.halaman}`}>
      <section className={h.bagian}>
        <h1>Halaman tidak ditemukan</h1>
        <p className={h.catatan}>
          Alamat yang Anda buka tidak tersedia. Mungkin halaman sudah dipindah
          atau tautannya berubah. Silakan pilih layanan di bawah ini.
        </p>
        <ul className={h.terkait}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
        <div className={h.aksi}>
          <TombolWa>Tanya via WhatsApp</TombolWa>
        </div>
      </section>
    </main>
  );
}
