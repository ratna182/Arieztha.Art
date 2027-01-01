import Image from "next/image";
import { PESANAN_JADI, SAMPUL_JADI, TEMA_SAMPUL } from "@/lib/produk";
import type { ServiceFaq } from "@/lib/services";
import SampulYasin, { BukuFoto } from "./SampulYasin";
import h from "./halaman.module.css";
import s from "./malam.module.css";

export function DaftarTanya({ faqs }: { faqs: ServiceFaq[] }) {
  return (
    <div className={h.tanya}>
      {faqs.map((faq) => (
        <details key={faq.question}>
          <summary>{faq.question}</summary>
          <p>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Semua jenis cover dari lib/produk.ts. Jenis baru muncul di sini dengan sendirinya. */
export function DaftarSampul() {
  return (
    <ul className={h.sampul}>
      {TEMA_SAMPUL.map((tema) => (
        <li key={tema.id}>
          <div className={s.panggung}>
            <SampulYasin tema={tema} className={s.bukuKartu} />
          </div>
          <p>
            <strong>{tema.nama}</strong>
            Contoh warna {tema.warna}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function GaleriSampul() {
  return (
    <ul className={`${h.sampul} ${h.galeri}`}>
      {SAMPUL_JADI.map(({ nama, dasar, foto }) => (
        <li key={foto}>
          <div className={s.panggung}>
            <BukuFoto foto={foto} dasar={dasar} alt={`Buku Yasin, sampul ${nama}`} className={s.bukuKartu} />
          </div>
          <p>{nama}</p>
        </li>
      ))}
    </ul>
  );
}

export function GaleriPesanan() {
  return (
    <ul className={h.sampul}>
      {PESANAN_JADI.map(({ nama, foto }) => (
        <li key={foto}>
          <div className={h.fotoPesanan}>
            <Image src={foto} alt={`Buku Yasin: ${nama}`} fill sizes="(max-width: 860px) 50vw, 33vw" />
          </div>
          <p>{nama}</p>
        </li>
      ))}
    </ul>
  );
}
