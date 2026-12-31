import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import TombolWa from "@/components/malam/TombolWa";
import Image from "next/image";
import h from "@/components/malam/halaman.module.css";
import s from "@/components/malam/malam.module.css";
import MapEmbed from "@/components/MapEmbed";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";
import {
  BUSINESS,
  GOOGLE_REVIEW_URL,
  MAPS_PLACE_URL,
} from "@/lib/business";

const CRUMBS = [
  { name: "Beranda", path: "/" },
  { name: "Kontak", path: "/kontak" },
];

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "Alamat Percetakan Jatirahayu, Bekasi | Arieztha.Art",
    description:
      "Alamat Arieztha.Art: Jl. Raya Hankam No.72, Jatirahayu, Pondok Melati, Kota Bekasi. Buka setiap hari 07.00–21.00. Telepon, WhatsApp, dan petunjuk arah.",
    path: "/kontak",
  });
}

export default function KontakPage() {
  return (
    <main id="main" className={`${s.malam} ${h.halaman}`}>
      <PageIntro
        title="Hubungi Arieztha.Art di Bekasi"
        description="Datang langsung ke toko atau hubungi kami lebih dulu. Kami membalas WhatsApp pada jam operasional, setiap hari 07.00–21.00 WIB."
        crumbs={CRUMBS}
      >
        <div className={h.aksi}>
          <TombolWa>Chat WhatsApp</TombolWa>
          <a href={`tel:${BUSINESS.phone}`} className={`${s.tombol} ${s.garis}`}>
            Telepon {BUSINESS.phoneDisplay}
          </a>
        </div>
      </PageIntro>

      <section className={`${h.bagian} ${h.dua}`}>
        <div>
          <h2>Alamat toko</h2>
          <dl className={h.rincian}>
            <div>
              <dt>Alamat</dt>
              <dd>
                <address style={{ fontStyle: "normal" }}>
                  {BUSINESS.fullName}
                  <br />
                  {BUSINESS.street}
                  <br />
                  {BUSINESS.kelurahan}, {BUSINESS.kecamatan}
                  <br />
                  {BUSINESS.city}, {BUSINESS.province} {BUSINESS.postalCode}
                </address>
              </dd>
            </div>
            <div>
              <dt>Patokan</dt>
              <dd>{BUSINESS.landmark}. Berada di Jl. Raya Hankam.</dd>
            </div>
            <div>
              <dt>Jam buka</dt>
              <dd>{BUSINESS.hours}</dd>
            </div>
            <div>
              <dt>Telepon</dt>
              <dd>
                <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a
                  href={BUSINESS.whatsappProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
          <div className={h.aksi}>
            <a
              href={MAPS_PLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${s.tombol} ${s.emas}`}
            >
              Petunjuk arah
            </a>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${s.tombol} ${h.garisTua}`}
            >
              Beri ulasan di Google
            </a>
          </div>
        </div>
        <MapEmbed />
      </section>

      <section className={`${h.bagian} ${h.putih} ${h.dua}`}>
        <figure className={h.toko}>
          <Image
            src="/hasil-cetak-percetakan-bekasi.webp"
            alt="Ilustrasi etalase toko Arieztha.Art dengan papan daftar layanan cetak"
            width={912}
            height={1083}
            sizes="(max-width: 860px) 100vw, 40vw"
          />
          <figcaption>Ilustrasi etalase toko kami.</figcaption>
        </figure>
        <div className={h.prosa}>
          <h2>Sebelum datang ke toko</h2>
          <p>
            Anda bisa menghubungi kami untuk memastikan bahan atau contoh yang
            ingin dilihat tersedia. Untuk pesanan Yasin dengan tanggal acara,
            sebaiknya hubungi lebih awal agar waktu pengerjaan lebih longgar.
          </p>
        </div>
      </section>

      <JsonLd data={localBusinessSchema} />
      <JsonLd data={breadcrumbSchema(CRUMBS)} />
    </main>
  );
}
