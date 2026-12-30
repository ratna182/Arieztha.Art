"use client";

import { useState } from "react";
import Image from "next/image";
import { FOTO_SEMENTARA, TEMA_SAMPUL } from "@/lib/produk";
import SampulYasin, { UbinBintang } from "./SampulYasin";
import TombolWa from "./TombolWa";
import s from "./malam.module.css";

function Sudut({ kanan = false }: { kanan?: boolean }) {
  const id = kanan ? "sudut-kanan" : "sudut-kiri";
  return (
    <svg
      className={`${s.sudut} ${kanan ? s.sudutKanan : ""}`}
      viewBox="0 0 300 300"
      aria-hidden="true"
    >
      <defs>
        <pattern id={id} width="50" height="50" patternUnits="userSpaceOnUse">
          <g transform="scale(1.389)">
            <UbinBintang warna="#c68d73" />
          </g>
        </pattern>
      </defs>
      <path
        d="M0 0H262A34 34 0 0 1 222 46 38 38 0 0 1 178 98 40 40 0 0 1 128 142 40 40 0 0 1 84 192 38 38 0 0 1 42 232 34 34 0 0 1 0 270Z"
        fill={`url(#${id})`}
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}

const Label = () =>
  FOTO_SEMENTARA ? <span className={s.label}>Foto sementara</span> : null;

export default function PilihSampul() {
  const [temaId, setTemaId] = useState(TEMA_SAMPUL[0].id);
  const [namaMentah, setNama] = useState("");
  const [tahunMentah, setTahun] = useState("");

  const tema = TEMA_SAMPUL.find((t) => t.id === temaId) ?? TEMA_SAMPUL[0];
  const nama = namaMentah.trim();
  const tahun = tahunMentah.trim();
  const pesan =
    `Halo Arieztha.Art, saya mau pesan buku Yasin tema ${tema.nama} (${tema.warna})` +
    `${nama ? `, nama di sampul: ${nama}` : ""}${tahun ? `, tahun: ${tahun}` : ""}.`;

  return (
    <>
      <section className={s.hero}>
        <div className={s.teks}>
          <h1>
            Buku Yasin <i>&amp;</i> Tahlil
          </h1>
          <p>
            Sampul dirancang bersama keluarga, lengkap dengan nama dan foto.
            Dicetak di Bekasi sejak&nbsp;2010.
          </p>
          <div className={s.aksi}>
            <a className={`${s.tombol} ${s.emas}`} href="#koleksi">
              Pilih sampul
            </a>
            <TombolWa gaya="garis">Konsultasi desain</TombolWa>
          </div>
        </div>
        <div className={s.adegan}>
          <Image
            src="/malam/hero.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 860px) 232vw, (max-width: 1100px) 1100px, 100vw"
          />
          <SampulYasin tema={tema} nama={nama} tahun={tahun} className={s.bukuHero} />
        </div>
        <Label />
      </section>

      <section className={s.koleksi} id="koleksi">
        <Sudut />
        <Sudut kanan />
        <div className={s.judul}>
          <h2>Pilih sampul, tulis namanya</h2>
          <p>
            Beberapa tema sebagai titik awal. Warna, motif, dan tulisannya bisa
            kita ubah bersama.
          </p>
        </div>

        <fieldset className={s.tema}>
          <legend>Tema sampul</legend>
          {TEMA_SAMPUL.map((t) => (
            <label key={t.id}>
              <input
                type="radio"
                name="tema"
                value={t.id}
                checked={t.id === tema.id}
                onChange={() => setTemaId(t.id)}
              />
              <div className={s.panggung}>
                {t.foto ? (
                  <Image
                    src={t.foto}
                    alt={`Buku Yasin tema ${t.nama}, ${t.warna}`}
                    fill
                    sizes="(max-width: 860px) 50vw, (max-width: 1100px) 33vw, 17vw"
                  />
                ) : (
                  <SampulYasin tema={t} className={s.bukuKartu} />
                )}
              </div>
              <span className={s.namaTema}>{t.nama}</span>
            </label>
          ))}
        </fieldset>

        <div className={s.studio}>
          <div className={s.pratinjau}>
            <SampulYasin tema={tema} nama={nama} tahun={tahun} className={s.bukuBesar} />
            <Label />
          </div>
          <form className={s.formulir} onSubmit={(e) => e.preventDefault()}>
            <h3 aria-live="polite">
              Tema {tema.nama}, {tema.warna}
            </h3>
            <label htmlFor="nama-sampul">Nama di sampul</label>
            <input
              id="nama-sampul"
              maxLength={28}
              placeholder="Nama Almarhum"
              autoComplete="off"
              value={namaMentah}
              onChange={(e) => setNama(e.target.value)}
            />
            <label htmlFor="tahun-sampul">
              Tahun lahir dan wafat, bila ingin dicantumkan
            </label>
            <input
              id="tahun-sampul"
              maxLength={13}
              placeholder="1950 – 2026"
              autoComplete="off"
              value={tahunMentah}
              onChange={(e) => setTahun(e.target.value)}
            />
            <TombolWa pesan={pesan}>Pesan sampul ini</TombolWa>
            <p>
              Pilihan ini terkirim sebagai pesan WhatsApp. Harga kami balas
              setelah jumlahnya jelas.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
