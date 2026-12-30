import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import TombolWa from "@/components/malam/TombolWa";
import h from "@/components/malam/halaman.module.css";
import s from "@/components/malam/malam.module.css";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";
import { BUSINESS } from "@/lib/business";

const CRUMBS = [
  { name: "Beranda", path: "/" },
  { name: "Cara Pesan", path: "/cara-pesan" },
];

const STEPS = [
  {
    title: "Hubungi WhatsApp",
    description:
      "Sampaikan layanan yang Anda butuhkan: buku Yasin, kwitansi, nota, atau cetak lainnya.",
  },
  {
    title: "Kirim spesifikasi",
    description:
      "Sebutkan jumlah, ukuran, bahan, dan tanggal kebutuhan. Lampirkan foto, logo, atau contoh desain bila ada.",
  },
  {
    title: "Konfirmasi desain dan biaya",
    description:
      "Kami kirimkan rancangan serta rincian biaya. Perbaikan dilakukan sebelum produksi dimulai.",
  },
  {
    title: "Produksi",
    description:
      "Setelah disetujui, pesanan masuk proses produksi sesuai antrean dan estimasi yang disepakati.",
  },
  {
    title: "Ambil atau kirim",
    description:
      "Pesanan dapat diambil di toko atau dikirim sesuai kesepakatan. Untuk pengiriman, alamat dan biaya dikonfirmasi lebih dulu.",
  },
];

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "Cara Pesan Cetak di Bekasi | Arieztha.Art",
    description:
      "Panduan memesan cetak Yasin, kwitansi, dan nota di Arieztha.Art Bekasi. Kirim spesifikasi via WhatsApp, cek desain, lalu produksi. Buka 07.00–21.00.",
    path: "/cara-pesan",
  });
}

export default function CaraPesanPage() {
  return (
    <main id="main" className={`${s.malam} ${h.halaman}`}>
      <PageIntro
        title="Cara Pesan Cetak di Arieztha.Art"
        description="Prosesnya sederhana: mulai dari WhatsApp, kirim spesifikasi, lalu konfirmasi desain sebelum produksi. Tidak perlu membuat akun atau mengisi formulir panjang."
        crumbs={CRUMBS}
      >
        <div className={h.aksi}>
          <TombolWa>Mulai via WhatsApp</TombolWa>
        </div>
      </PageIntro>

      <section className={`${h.bagian} ${h.dua}`}>
        <h2>Lima langkah pemesanan</h2>
        <ol className={`${h.langkah} ${h.tegak}`}>
          {STEPS.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${h.bagian} ${h.putih} ${h.dua}`}>
        <h2>Yang sebaiknya disiapkan</h2>
        <ul className={h.daftar}>
          <li>Jumlah pesanan dan perkiraan tanggal dibutuhkan.</li>
          <li>Foto atau logo dengan resolusi terbaik, bukan hasil tangkapan layar.</li>
          <li>Teks yang akan dicetak, sudah diperiksa ejaannya.</li>
          <li>Contoh desain lama bila ingin mempertahankan identitas yang sama.</li>
        </ul>
      </section>

      <section className={`${h.bagian} ${h.gelap} ${h.dua}`}>
        <h2>Belum yakin mulai dari mana?</h2>
        <div className={h.prosa}>
          <p>
            Toko buka {BUSINESS.hoursShort} di {BUSINESS.street},{" "}
            {BUSINESS.kelurahan}, {BUSINESS.kecamatan}, {BUSINESS.city}. Untuk
            pesanan mendesak, sampaikan tanggal acara lebih awal agar antrean
            produksi bisa diperkirakan dengan jujur.
          </p>
          <div className={h.aksi}>
            <TombolWa>Kirim spesifikasi sekarang</TombolWa>
            <a href={`tel:${BUSINESS.phone}`} className={h.tautan}>
              Telepon {BUSINESS.phoneDisplay}
            </a>
            <Link href="/faq" className={h.tautan}>
              Pertanyaan yang sering diajukan
            </Link>
            <Link href="/cetak-yasin" className={h.tautan}>
              Lihat layanan cetak Yasin
            </Link>
          </div>
        </div>
      </section>

      <JsonLd data={localBusinessSchema} />
      <JsonLd data={breadcrumbSchema(CRUMBS)} />
    </main>
  );
}
