import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageIntro from "@/components/PageIntro";
import { DaftarSampul, DaftarTanya } from "@/components/malam/Bersama";
import KertasUsaha from "@/components/malam/KertasUsaha";
import SampulYasin from "@/components/malam/SampulYasin";
import TombolWa from "@/components/malam/TombolWa";
import h from "@/components/malam/halaman.module.css";
import s from "@/components/malam/malam.module.css";
import {
  BUSINESS,
  GOOGLE_REVIEW_URL,
  MAPS_PLACE_URL,
  SERVICE_AREA_LABEL,
} from "@/lib/business";
import { FOTO_SEMENTARA, TEMA_SAMPUL, type TemaSampul } from "@/lib/produk";
import {
  breadcrumbSchema,
  faqSchema,
  localBusinessSchema,
  serviceSchema,
} from "@/lib/schema";
import type { ServiceData } from "@/lib/services";

const TEMA_PEMBUKA: TemaSampul = {
  ...TEMA_SAMPUL[0],
  nama: "Yasin hardcover",
  warna: "krem dan mozaik",
  dasar: "#cfc0a6",
  foto: "/produk/yasin-hardcover-mozaik-krem.webp",
};

function GambarPembuka({ slug }: { slug: string }) {
  if (slug !== "/cetak-yasin") {
    return (
      <div className={`${h.gambar} ${h.kertas}`}>
        <KertasUsaha jenis={slug === "/cetak-nota" ? "nota" : "kwitansi"} />
        <span className={h.label}>Contoh rancangan</span>
      </div>
    );
  }
  return (
    <div className={h.gambar}>
      <div className={h.adegan}>
        <Image
          src="/malam/hero.webp"
          alt="Lentera, bunga lili, dan ukiran lengkung sebagai latar buku Yasin"
          fill
          priority
          sizes="(max-width: 860px) 200vw, 90vw"
        />
        <SampulYasin tema={TEMA_PEMBUKA} className={h.buku} />
      </div>
      {FOTO_SEMENTARA && <span className={h.label}>Foto sementara</span>}
    </div>
  );
}

export default function ServiceTemplate({ data }: { data: ServiceData }) {
  const crumbs = [
    { name: "Beranda", path: "/" },
    { name: data.breadcrumb, path: data.slug },
  ];
  const yasin = data.slug === "/cetak-yasin";

  return (
    <main id="main" className={`${s.malam} ${h.halaman}`}>
      <PageIntro
        title={data.h1}
        description={data.intro}
        crumbs={crumbs}
        gambar={<GambarPembuka slug={data.slug} />}
      >
        <ul className={h.fakta}>
          <li>
            {BUSINESS.rating.toFixed(1).replace(".", ",")} dari{" "}
            {BUSINESS.reviewCount} ulasan Google
          </li>
          <li>{BUSINESS.hours}</li>
        </ul>
        <div className={h.aksi}>
          <TombolWa pesan={data.whatsappMessage}>Konsultasi via WhatsApp</TombolWa>
          <a href={`tel:${BUSINESS.phone}`} className={h.tautan}>
            Telepon {BUSINESS.phoneDisplay}
          </a>
        </div>
      </PageIntro>

      {yasin && (
        <section className={h.bagian}>
          <h2>Pilihan jenis cover</h2>
          <p className={h.prosa}>
            Foto di bawah adalah contoh hasil cetak. Warna, motif, dan tulisannya bisa
            diubah bersama.
          </p>
          <DaftarSampul />
          <div className={h.aksi}>
            <Link href="/#koleksi" className={`${s.tombol} ${s.emas}`}>
              Coba tulis nama di sampul
            </Link>
          </div>
        </section>
      )}

      <section className={`${h.bagian} ${h.putih}`}>
        <h2>Pilihan varian {data.breadcrumb.toLowerCase()}</h2>
        <p className={h.prosa}>{data.variantNote}</p>
        <table className={h.tabel}>
          <caption className="sr-only">
            Varian {data.breadcrumb.toLowerCase()} di {BUSINESS.fullName}
          </caption>
          <thead>
            <tr>
              {data.variantColumns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.variants.map(([nama, ...sel]) => (
              <tr key={nama}>
                <th scope="row">{nama}</th>
                {sel.map((cell, index) => (
                  <td key={index} data-kolom={data.variantColumns[index + 1]}>
                    <span>{cell}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className={h.catatan}>
          Harga dan estimasi pasti dikonfirmasi setelah jumlah serta spesifikasi
          pesanan diterima.
        </p>
      </section>

      <section className={`${h.bagian} ${h.dua}`}>
        <div>
          <h2>Yang bisa Anda pesan</h2>
          <p>
            Toko kami berada di {BUSINESS.street}, {BUSINESS.kelurahan},{" "}
            {BUSINESS.kecamatan}, {BUSINESS.city}. Buka {BUSINESS.hoursShort}.
            Anda bisa datang langsung atau mulai dari WhatsApp.
          </p>
          <div className={h.aksi}>
            <TombolWa pesan={data.whatsappMessage}>Tanya stok dan estimasi</TombolWa>
          </div>
        </div>
        <ul className={h.daftar}>
          {data.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className={`${h.bagian} ${h.putih}`}>
        <h2>Proses pemesanan</h2>
        <ol className={h.langkah}>
          {data.process.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={h.bagian}>
        {data.sections.map((section) => (
          <article key={section.heading} className={`${h.artikel} ${h.dua}`}>
            <h2>{section.heading}</h2>
            <div className={h.prosa}>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className={`${h.bagian} ${h.gelap} ${h.dua}`}>
        <h2>Melayani {SERVICE_AREA_LABEL}</h2>
        <div className={h.prosa}>
          <p>
            Toko Arieztha.Art berada di Jatirahayu, Pondok Melati. Pelanggan
            datang dari Pondok Gede dan berbagai bagian Kota Bekasi lainnya.
            Untuk pengiriman ke luar area, silakan hubungi WhatsApp agar bisa
            dibicarakan sesuai lokasi dan jumlah pesanan.
          </p>
          <div className={h.aksi}>
            <TombolWa pesan={data.whatsappMessage}>Pesan lewat WhatsApp</TombolWa>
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

      <section className={`${h.bagian} ${h.dua}`}>
        <h2>Pertanyaan yang sering diajukan</h2>
        <DaftarTanya faqs={data.faqs} />
      </section>

      <section className={`${h.bagian} ${h.putih}`}>
        <h2>Layanan terkait</h2>
        <ul className={h.terkait}>
          {data.related.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
        <p className={h.catatan}>
          Sudah pernah memesan?{" "}
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={h.tautan}
          >
            Bagikan ulasan Anda di Google Maps
          </a>
        </p>
      </section>

      <JsonLd data={localBusinessSchema} />
      <JsonLd data={serviceSchema(data)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(data.faqs)} />
    </main>
  );
}
