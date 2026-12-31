import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import TombolWa from "@/components/malam/TombolWa";
import { DaftarSampul, GaleriPesanan, GaleriSampul } from "@/components/malam/Bersama";
import DaftarProduk from "@/components/malam/DaftarProduk";
import h from "@/components/malam/halaman.module.css";
import s from "@/components/malam/malam.module.css";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";
import { BUSINESS, MAPS_PLACE_URL } from "@/lib/business";

const CRUMBS = [
  { name: "Beranda", path: "/" },
  { name: "Portofolio", path: "/portofolio" },
];

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "Portofolio Cetak Yasin & Nota Bekasi | Arieztha.Art",
    description:
      "Contoh rancangan dan jenis cetakan Arieztha.Art di Bekasi: buku Yasin, kwitansi, nota, stempel, dan undangan. Minta foto terbaru via WhatsApp.",
    path: "/portofolio",
  });
}

export default function PortofolioPage() {
  return (
    <main id="main" className={`${s.malam} ${h.halaman}`}>
      <PageIntro
        title="Portofolio Percetakan di Bekasi"
        description="Setiap pesanan dikerjakan sesuai spesifikasi pelanggan. Di bawah ini contoh rancangan sampul dan jenis cetakan kami. Foto hasil cetak terbaru bisa diminta lewat WhatsApp."
        crumbs={CRUMBS}
      >
        <div className={h.aksi}>
          <TombolWa pesan="Halo Arieztha.Art, saya mau lihat contoh hasil cetak Yasin/nota/kwitansi.">
            Minta foto contoh terbaru
          </TombolWa>
        </div>
      </PageIntro>

      <section className={h.bagian}>
        <h2>Rancangan sampul Yasin</h2>
        <p className={h.prosa}>
          Ini foto sampul hasil cetak kami. Untuk melihat bahan,
          jilid, dan contoh lain secara langsung, silakan datang ke toko kami
          ({BUSINESS.landmark}).
        </p>
        <DaftarSampul />
        <div className={h.aksi}>
          <Link href="/cetak-yasin" className={h.tautan}>
            Lihat layanan cetak Yasin
          </Link>
        </div>
      </section>

      <section className={`${h.bagian} ${h.putih}`}>
        <h2>Hasil cetak buku Yasin</h2>
        <p className={h.prosa}>
          Sebagian sampul yang sudah kami kerjakan. Warna dan bahannya bisa
          disesuaikan.
        </p>
        <GaleriSampul />
      </section>

      <section className={h.bagian}>
        <h2>Pesanan dan kemasan</h2>
        <GaleriPesanan />
      </section>

      <section className={`${h.bagian} ${h.putih}`}>
        <h2>Jenis pekerjaan yang kami layani</h2>
        <DaftarProduk />
      </section>

      <section className={`${h.bagian} ${h.gelap} ${h.dua}`}>
        <h2>Punya contoh sendiri yang ingin ditiru?</h2>
        <div className={h.prosa}>
          <p>
            Kirimkan fotonya melalui WhatsApp. Kami akan menyampaikan apakah
            bahan dan ukurannya tersedia sebelum Anda memesan.
          </p>
          <div className={h.aksi}>
            <TombolWa>Tanya contoh dan bahan</TombolWa>
            <a
              href={MAPS_PLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={h.tautan}
            >
              Lihat lokasi toko
            </a>
          </div>
        </div>
      </section>

      <JsonLd data={localBusinessSchema} />
      <JsonLd data={breadcrumbSchema(CRUMBS)} />
    </main>
  );
}
