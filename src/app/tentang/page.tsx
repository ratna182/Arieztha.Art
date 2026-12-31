import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import TombolWa from "@/components/malam/TombolWa";
import DaftarProduk from "@/components/malam/DaftarProduk";
import h from "@/components/malam/halaman.module.css";
import s from "@/components/malam/malam.module.css";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";
import { BUSINESS, MAPS_PLACE_URL } from "@/lib/business";

const CRUMBS = [
  { name: "Beranda", path: "/" },
  { name: "Tentang", path: "/tentang" },
];

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "Tentang Arieztha.Art, Percetakan Bekasi Sejak 2010",
    description:
      "Arieztha.Art Percetakan Yasin melayani cetak Yasin, kwitansi, dan nota custom di Jatirahayu, Kota Bekasi sejak 2010. Buka setiap hari 07.00–21.00.",
    path: "/tentang",
  });
}

export default function TentangPage() {
  return (
    <main id="main" className={`${s.malam} ${h.halaman}`}>
      <PageIntro
        title="Percetakan Yasin dan Dokumen Usaha di Bekasi"
        description="Arieztha.Art adalah percetakan di Jatirahayu, Pondok Melati, Kota Bekasi. Kami mengerjakan buku Yasin custom, kwitansi, nota, stempel, undangan, dan kebutuhan cetak lain."
        crumbs={CRUMBS}
      >
        <div className={h.aksi}>
          <TombolWa>Hubungi kami</TombolWa>
          <Link href="/portofolio" className={h.tautan}>
            Lihat portofolio
          </Link>
        </div>
      </PageIntro>

      <section className={`${h.bagian} ${h.dua}`}>
        <h2>Melayani pelanggan Bekasi sejak 2010</h2>
        <div className={h.prosa}>
          <p>
            Arieztha.Art Percetakan Yasin berdiri di Jatirahayu dan telah
            melayani pelanggan di Kota Bekasi dan sekitarnya sejak 2010.
            Pekerjaan awal banyak berkaitan dengan dokumen usaha seperti nota
            dan kwitansi, lalu berkembang ke buku Yasin custom untuk acara
            tahlilan dan haul.
          </p>
          <p>
            Sampai sekarang, cara kerja kami tetap sederhana: pelanggan
            menyampaikan kebutuhan melalui WhatsApp atau datang langsung, lalu
            kami bantu menyiapkan desain dan mengecek hasilnya sebelum dicetak.
          </p>
        </div>
      </section>

      <section className={`${h.bagian} ${h.putih}`}>
        <h2>Yang kami kerjakan</h2>
        <DaftarProduk />
      </section>

      <section className={`${h.bagian} ${h.dua}`}>
        <h2>Prinsip kerja</h2>
        <div className={h.prosa}>
          <p>
            Kami berusaha memberi estimasi yang jujur, bukan janji yang tidak
            bisa ditepati. Untuk pesanan dengan tanggal acara, sampaikan lebih
            awal agar waktu pengecekan dan produksi cukup.
          </p>
          <p>
            Untuk buku Yasin, kami memahami bahwa pesanan sering berkaitan
            dengan keluarga yang sedang berduka. Karena itu, komunikasi
            dilakukan dengan tenang dan tanpa desakan. Anda dapat mengecek
            desain sebelum produksi dimulai.
          </p>
        </div>
      </section>

      <section className={`${h.bagian} ${h.gelap} ${h.dua}`}>
        <h2>
          Dinilai {BUSINESS.rating.toFixed(1).replace(".", ",")} dari{" "}
          {BUSINESS.reviewCount} ulasan Google
        </h2>
        <div className={h.prosa}>
          <p>
            Toko buka {BUSINESS.hoursShort} di {BUSINESS.addressLine}.
          </p>
          <div className={h.aksi}>
            <TombolWa>Hubungi kami</TombolWa>
            <a
              href={MAPS_PLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={h.tautan}
            >
              Lihat lokasi di Google Maps
            </a>
          </div>
        </div>
      </section>

      <JsonLd data={localBusinessSchema} />
      <JsonLd data={breadcrumbSchema(CRUMBS)} />
    </main>
  );
}
