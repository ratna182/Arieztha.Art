import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import TombolWa from "@/components/malam/TombolWa";
import { DaftarTanya } from "@/components/malam/Bersama";
import h from "@/components/malam/halaman.module.css";
import s from "@/components/malam/malam.module.css";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  localBusinessSchema,
} from "@/lib/schema";
import { BUSINESS } from "@/lib/business";
import type { ServiceFaq } from "@/lib/services";

const CRUMBS = [
  { name: "Beranda", path: "/" },
  { name: "FAQ", path: "/faq" },
];

const FAQS: ServiceFaq[] = [
  {
    question: "Di mana lokasi Arieztha.Art?",
    answer: `Toko berada di ${BUSINESS.addressLine}, ${BUSINESS.landmark}. Buka ${BUSINESS.hoursShort}.`,
  },
  {
    question: "Apakah bisa pesan tanpa datang ke toko?",
    answer:
      "Bisa. Pemesanan dapat dimulai melalui WhatsApp dengan mengirim spesifikasi, foto, atau logo. Konfirmasi desain juga dilakukan lewat chat sebelum produksi.",
  },
  {
    question: "Berapa lama proses cetak buku Yasin?",
    answer:
      "Waktu pengerjaan bergantung pada jumlah pesanan dan antrean. Sampaikan tanggal acara lebih awal agar estimasi bisa diberikan dengan lebih akurat.",
  },
  {
    question: "Apakah harga cetak Yasin bisa lebih murah untuk jumlah banyak?",
    answer:
      "Biaya dihitung berdasarkan jumlah, jenis cover, dan desain. Untuk pesanan dalam jumlah banyak, sampaikan jumlah perkiraan melalui WhatsApp agar penawaran bisa disesuaikan.",
  },
  {
    question: "Apa beda nota 2 ply dan 3 ply?",
    answer:
      "Nota 2 ply menghasilkan dua lembar per set, biasanya untuk arsip penjual dan pembeli. Nota 3 ply menambah satu lembar untuk arsip lain, misalnya bagian keuangan.",
  },
  {
    question: "Apakah kwitansi bisa memakai nomor seri?",
    answer:
      "Bisa. Nomor seri dapat disiapkan berurutan sesuai kebutuhan pencatatan. Sampaikan rentang nomor yang diinginkan saat pemesanan.",
  },
  {
    question: "Bisakah cover Yasin memakai foto almarhum/almarhumah?",
    answer:
      "Bisa. Kirimkan foto dengan kualitas terbaik agar hasil cetak tetap jelas. Kami bantu menata foto, nama, dan keterangan lain sebelum produksi.",
  },
  {
    question: "Apakah melayani pengiriman ke luar Bekasi?",
    answer:
      "Pengiriman dapat dibicarakan sesuai lokasi dan jumlah pesanan. Hubungi WhatsApp untuk memastikan metode dan biaya pengiriman yang tersedia.",
  },
  {
    question: "Metode pembayaran apa yang tersedia?",
    answer:
      "Silakan konfirmasi metode pembayaran melalui WhatsApp saat pemesanan agar informasinya sesuai dengan jenis dan nilai pesanan.",
  },
  {
    question: "Apakah bisa cetak selain Yasin, kwitansi, dan nota?",
    answer:
      "Bisa. Kami juga melayani stempel, undangan, kartu nama, ID card, mug custom, spanduk, dan kebutuhan cetak lain. Sampaikan kebutuhan Anda melalui WhatsApp.",
  },
];

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "FAQ Cetak Yasin, Nota & Kwitansi Bekasi | Arieztha.Art",
    description:
      "Pertanyaan umum tentang cetak Yasin, nota, dan kwitansi di Arieztha.Art Bekasi: lokasi, waktu pengerjaan, jumlah ply, nomor seri, dan pengiriman.",
    path: "/faq",
  });
}

export default function FaqPage() {
  return (
    <main id="main" className={`${s.malam} ${h.halaman}`}>
      <PageIntro
        title="FAQ Cetak Yasin, Nota, dan Kwitansi"
        description="Jawaban singkat untuk pertanyaan yang paling sering masuk. Jika yang Anda cari belum ada di sini, kirim pertanyaannya melalui WhatsApp."
        crumbs={CRUMBS}
      >
        <div className={h.aksi}>
          <TombolWa>Tanya via WhatsApp</TombolWa>
        </div>
      </PageIntro>

      <section className={`${h.bagian} ${h.dua}`}>
        <div>
          <h2>Masih ada pertanyaan?</h2>
          <p>
            Lihat juga <Link href="/cara-pesan" className={h.tautan}>panduan cara pesan</Link>{" "}
            atau langsung hubungi kami di{" "}
            <span style={{ whiteSpace: "nowrap" }}>{BUSINESS.phoneDisplay}</span>.
          </p>
        </div>
        <DaftarTanya faqs={FAQS} />
      </section>

      <JsonLd data={[localBusinessSchema, breadcrumbSchema(CRUMBS), faqSchema(FAQS)]} />
    </main>
  );
}
