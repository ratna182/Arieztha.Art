import { BUSINESS, GOOGLE_REVIEW_URL } from "@/lib/business";
import DaftarProduk from "./DaftarProduk";
import PilihSampul from "./PilihSampul";
import TombolWa from "./TombolWa";
import s from "./malam.module.css";

export default function BerandaMalam() {
  return (
    <main id="main" className={s.malam}>
      <PilihSampul />

      <section className={s.produk} id="layanan">
        <h2>Semua yang kami cetak</h2>
        <DaftarProduk />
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
