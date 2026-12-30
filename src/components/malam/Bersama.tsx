import Image from "next/image";
import { TEMA_SAMPUL } from "@/lib/produk";
import type { ServiceFaq } from "@/lib/services";
import SampulYasin from "./SampulYasin";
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

/** Semua tema dari lib/produk.ts. Tema baru muncul di sini dengan sendirinya. */
export function DaftarSampul() {
  return (
    <ul className={h.sampul}>
      {TEMA_SAMPUL.map((tema) => (
        <li key={tema.id}>
          <div className={s.panggung}>
            {tema.foto ? (
              <Image
                src={tema.foto}
                alt={`Buku Yasin tema ${tema.nama}, ${tema.warna}`}
                fill
                sizes="(max-width: 860px) 50vw, 33vw"
              />
            ) : (
              <SampulYasin tema={tema} className={s.bukuKartu} />
            )}
          </div>
          <p>
            <strong>{tema.nama}</strong>
            {tema.warna}
          </p>
        </li>
      ))}
    </ul>
  );
}
