import Image from "next/image";
import Link from "next/link";
import { BUSINESS, GOOGLE_REVIEW_URL, waLink } from "@/lib/business";
import { PRODUK_LAIN, type ProdukLain } from "@/lib/produk";
import PilihSampul from "./PilihSampul";
import TombolWa from "./TombolWa";
import s from "./malam.module.css";

function Produk({ produk }: { produk: ProdukLain }) {
  const isi = (
    <>
      {produk.foto && (
        <div className={s.fotoProduk}>
          <Image
            src={produk.foto}
            alt={produk.nama}
            fill
            sizes="(max-width: 860px) 100vw, 33vw"
          />
        </div>
      )}
      <h3>{produk.nama}</h3>
      <p>{produk.keterangan}</p>
    </>
  );

  return produk.href ? (
    <Link href={produk.href}>{isi}</Link>
  ) : (
    <a
      href={waLink(`Halo, saya mau tanya soal ${produk.nama}`)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {isi}
    </a>
  );
}

export default function BerandaMalam() {
  return (
    <main id="main" className={s.malam}>
      <PilihSampul />

      <section className={s.produk} id="layanan">
        <h2>Juga kami cetak</h2>
        <ul>
          {PRODUK_LAIN.map((produk) => (
            <li key={produk.nama}>
              <Produk produk={produk} />
            </li>
          ))}
        </ul>
      </section>

      <section className={s.ulasan} id="ulasan">
        <blockquote>
          “Sudah ke 4x saya pesan buku yasin disini. Pelayanannya ramah, cepat
          dan terpercaya.”
        </blockquote>
        <p>
          Ulasan Google, Februari 2026.
          <br />
          Nilai rata-rata {BUSINESS.rating.toFixed(1).replace(".", ",")} dari{" "}
          <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer">
            {BUSINESS.reviewCount} ulasan
          </a>
          .
        </p>
      </section>

      <section className={s.ajakan}>
        <h2>Ingin desain khusus sesuai permintaan?</h2>
        <TombolWa>Bicarakan desainnya</TombolWa>
      </section>
    </main>
  );
}
