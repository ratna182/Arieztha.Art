import Image from "next/image";
import Link from "next/link";
import { waLink } from "@/lib/business";
import { PRODUK } from "@/lib/produk";
import s from "./malam.module.css";

/** Semua produk dari lib/produk.ts. */
export default function DaftarProduk() {
  return (
    <ul className={s.daftarProduk}>
      {PRODUK.map((produk) => {
        const isi = (
          <>
            {produk.foto && (
              <div className={s.fotoProduk}>
                <Image
                  src={produk.foto}
                  alt={produk.nama}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
              </div>
            )}
            <h3>{produk.nama}</h3>
            <p>{produk.isi.join(", ")}</p>
          </>
        );
        return (
          <li key={produk.nama}>
            {produk.href ? (
              <Link href={produk.href}>{isi}</Link>
            ) : (
              <a
                href={waLink(`Halo, saya mau tanya soal ${produk.nama}`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {isi}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
