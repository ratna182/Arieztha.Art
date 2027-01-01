import { useId } from "react";
import Image from "next/image";
import type { TemaSampul } from "@/lib/produk";
import s from "./malam.module.css";

type Titik = [number, number];

const FOIL_GELAP = ["#f8e3ae", "#c4934a", "#f4d897", "#a97634"];
const FOIL_TERANG = ["#b98842", "#8a5c22", "#b07c35", "#7c501c"];

const putar = (jumlah: number, isi: (i: number) => React.ReactNode) =>
  Array.from({ length: jumlah }, (_, i) => (
    <g key={i} transform={`rotate(${(360 / jumlah) * i})`}>
      {isi(i)}
    </g>
  ));

/** Bingkai lengkung bertekuk, dicerminkan dari seperempat bagian kiri atas. */
const LENGKUNG = (() => {
  const q: Titik[] = [[44, 146], [58, 106], [88, 76], [122, 62], [140, 38]];
  const cx = ([x, y]: Titik): Titik => [280 - x, y];
  const cy = ([x, y]: Titik): Titik => [x, 400 - y];
  const balik = [...q].reverse();
  const titik = [
    ...q,
    ...balik.map(cx).slice(1),
    ...q.map((p) => cy(cx(p))),
    ...balik.map(cy).slice(1),
  ];
  return (
    titik
      .map((p, i) => {
        if (i === 0) return `M${p}`;
        const o = titik[i - 1];
        const jarak = Math.hypot(p[0] - o[0], p[1] - o[1]);
        if (p[0] === o[0] && jarak > 60) return `L${p}`;
        const puncak = [38, 362].some((y) => p[1] === y || o[1] === y);
        const r = (jarak * (puncak ? 1 : 0.62)).toFixed(2);
        return `A${r} ${r} 0 0 ${puncak ? 0 : 1} ${p}`;
      })
      .join("") + "Z"
  );
})();

function UbinSulur({ warna }: { warna: string }) {
  return (
    <>
      <g fill="none" stroke={warna} strokeWidth="1.15">
        <path d="M0 17C4 5 17 5 17 17S30 29 34 17" />
        <path d="M17 0C5 4 5 17 17 17S29 30 17 34" />
        <circle cx="8.5" cy="25.5" r="3.4" />
        <circle cx="25.5" cy="8.5" r="3.4" />
      </g>
      <g fill={warna}>
        <path d="M8 9c1-5 5-7 9-7-1 5-4 8-9 7zM26 25c-1 5-5 7-9 7 1-5 4-8 9-7z" />
        <path d="M27 17c2-3 5-4 7-4 0 3-3 5-7 4zM7 17c-2 3-5 4-7 4 0-3 3-5 7-4z" />
        <circle cx="17" cy="17" r="2.1" />
        <circle cx="8.5" cy="25.5" r="1.2" />
        <circle cx="25.5" cy="8.5" r="1.2" />
      </g>
    </>
  );
}

export function UbinBintang({ warna }: { warna: string }) {
  return (
    <>
      <g fill="none" stroke={warna} strokeWidth="1.15">
        <path d="M9 9h18v18H9z" />
        <path d="M18 5.3L30.7 18 18 30.7 5.3 18z" />
        <path d="M18 0v5.3M18 30.7V36M0 18h5.3M30.7 18H36M0 0l9 9M36 0l-9 9M0 36l9-9M36 36l-9-9" />
        <circle cx="18" cy="18" r="4" />
      </g>
      <g fill={warna}>
        <circle cx="18" cy="18" r="1.5" />
        <circle r="3" />
        <circle cx="36" r="3" />
        <circle cy="36" r="3" />
        <circle cx="36" cy="36" r="3" />
      </g>
    </>
  );
}

const TANGKAI: [number, number, number][] = [
  [24, 150, -60], [20, 124, 30], [22, 104, -70], [96, 24, 60],
  [122, 19, 130], [146, 18, 65], [168, 20, 120], [22, 168, 30],
];

function Daun({ x, y, a, k, warna }: { x: number; y: number; a: number; k: number; warna: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}
      fill={warna}
      d="M0 0C-9-9-8-24 0-34 8-24 9-9 0 0z"
    />
  );
}

function Mawar({ x, y, r, warna }: { x: number; y: number; r: number; warna: string[] }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 20})`}>
      <g fill={warna[0]}>{putar(6, () => <ellipse cy="-11" rx="9.5" ry="9" />)}</g>
      <g fill={warna[1]} transform="rotate(28)">
        {putar(5, () => <ellipse cy="-6.5" rx="7" ry="6.5" />)}
      </g>
      <path
        fill="none"
        stroke={warna[2]}
        strokeWidth="1.1"
        strokeLinecap="round"
        d="M0-1a2 2 0 1 1-2 2 4 4 0 1 1 5 4M-6-2a7 7 0 0 1 12-3M7 1a7 7 0 0 1-9 7M-11-5a12 12 0 0 1 9-7M12 3a12 12 0 0 1-8 9"
      />
    </g>
  );
}

function Rangkaian({ warna, emas }: { warna: string[]; emas: string }) {
  const daun = warna[3];
  return (
    <>
      <path
        d="M20 176C8 120 26 60 60 34S150 14 186 22"
        fill="none"
        stroke={emas}
        strokeWidth="1.3"
      />
      {TANGKAI.map(([x, y, a], i) => (
        <Daun key={i} x={x} y={y} a={a} k={0.55} warna={i % 2 ? daun : emas} />
      ))}
      <Daun x={66} y={30} a={20} k={0.9} warna={daun} />
      <Daun x={34} y={66} a={-110} k={0.9} warna={daun} />
      <Daun x={80} y={58} a={130} k={0.85} warna={daun} />
      <Daun x={86} y={34} a={80} k={0.8} warna={emas} />
      <Daun x={32} y={84} a={190} k={0.8} warna={emas} />
      <Mawar x={48} y={48} r={27} warna={warna} />
      <Mawar x={88} y={32} r={15} warna={warna} />
      <Mawar x={30} y={90} r={16} warna={warna} />
      <Mawar x={118} y={24} r={7} warna={warna} />
      <Mawar x={24} y={120} r={7} warna={warna} />
    </>
  );
}

function Medali() {
  return (
    <g fill="none" strokeWidth="1">
      {putar(16, () => (
        <>
          <path d="M0-24C-9-36-8-50 0-62 8-50 9-36 0-24z" />
          <path d="M0-32c-4-6-3-14 0-20 3 6 4 14 0 20z" />
          <circle cy="-68" r="2.4" />
        </>
      ))}
      <circle r="24" />
      <circle r="74" />
      <circle r="78" />
    </g>
  );
}

const BUNGA_BAWAAN = ["#eeb7bb", "#dc8f98", "#a4505f", "#a3ab8c"];

/** Foto sampul asli di badan buku 3D. */
export function BukuFoto({
  foto,
  dasar,
  alt,
  className = "",
}: {
  foto: string;
  dasar: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`${s.buku} ${s.bukuFoto} ${className}`}
      style={{ "--dasar": dasar, "--foil": "transparent" } as React.CSSProperties}
    >
      <div className={s.badan}>
        <div className={s.punggung} />
        <div className={s.muka}>
          <Image src={foto} alt={alt} fill sizes="(max-width: 860px) 55vw, 400px" />
        </div>
      </div>
    </div>
  );
}

export default function SampulYasin({
  tema,
  nama,
  tahun,
  className = "",
}: {
  tema: TemaSampul;
  nama?: string;
  tahun?: string;
  className?: string;
}) {
  const id = `s${useId().replace(/\W/g, "")}`;
  const foil = tema.terang ? FOIL_TERANG : FOIL_GELAP;
  const emas = `url(#${id}f)`;
  const teks = tema.terang ? "#5b3a17" : emas;
  const tulisan = nama || "Nama Almarhum";
  const berbingkai = tema.motif === "sulur" || tema.motif === "bintang";
  const berpusat = tema.motif === "medali" || tema.motif === "roset";
  const ubin = tema.motif === "sulur" ? 34 : 36;
  const keterangan = `${tema.nama}, contoh warna ${tema.warna}`;

  if (tema.foto && !nama && !tahun) {
    return (
      <BukuFoto foto={tema.foto} dasar={tema.dasar} alt={keterangan} className={className} />
    );
  }

  return (
    <div
      className={`${s.buku} ${className}`}
      style={{ "--dasar": tema.dasar, "--foil": foil[1] } as React.CSSProperties}
    >
      <div className={s.badan}>
        <div className={s.punggung} />
        <div className={s.muka}>
          <svg
            viewBox="0 0 280 400"
            preserveAspectRatio="none"
            role="img"
            aria-label={keterangan}
          >
            <defs>
              <linearGradient id={`${id}f`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="280" y2="400">
                {foil.map((c, i) => (
                  <stop key={i} offset={["0", ".333", ".667", "1"][i]} stopColor={c} />
                ))}
              </linearGradient>
              <linearGradient id={`${id}l`} x1="0" x2="1" y1="0" y2=".6">
                <stop stopColor="#000" stopOpacity=".26" />
                <stop offset=".07" stopColor="#fff" stopOpacity=".1" />
                <stop offset=".5" stopColor="#fff" stopOpacity=".07" />
                <stop offset="1" stopColor="#000" stopOpacity=".22" />
              </linearGradient>
              <clipPath id={`${id}q`}>
                <rect x="20" y="16" width="240" height="368" />
              </clipPath>
              {berbingkai && (
                <pattern
                  id={`${id}p`}
                  width={ubin}
                  height={ubin}
                  patternUnits="userSpaceOnUse"
                  x={140 - ubin / 2}
                  y={200 - ubin / 2}
                >
                  {tema.motif === "sulur" ? (
                    <UbinSulur warna={foil[2]} />
                  ) : (
                    <UbinBintang warna={foil[2]} />
                  )}
                </pattern>
              )}
            </defs>

            <rect width="280" height="400" fill={tema.dasar} />

            {berbingkai && (
              <>
                <rect x="20" y="16" width="240" height="368" fill={`url(#${id}p)`} />
                <path d={LENGKUNG} fill={tema.dasar} stroke={emas} strokeWidth="2.6" />
                <path
                  d={LENGKUNG}
                  transform="translate(140 200) scale(.945 .962) translate(-140 -200)"
                  fill="none"
                  stroke={emas}
                  strokeWidth=".9"
                />
              </>
            )}

            {tema.motif === "bunga" && (
              <>
                <Rangkaian warna={tema.bunga ?? BUNGA_BAWAAN} emas={foil[1]} />
                <g transform="rotate(180 140 200)">
                  <Rangkaian warna={tema.bunga ?? BUNGA_BAWAAN} emas={foil[1]} />
                </g>
              </>
            )}

            {tema.motif === "medali" && (
              <g clipPath={`url(#${id}q)`} stroke={emas}>
                <g transform="translate(140 138)">
                  <Medali />
                </g>
                {[[20, 16], [260, 16], [20, 384], [260, 384]].map(([x, y]) => (
                  <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(.78)`}>
                    <Medali />
                  </g>
                ))}
              </g>
            )}

            {tema.motif === "roset" && (
              <g fill="none" stroke={emas} transform="translate(140 138)">
                {[0, 15, 30, 45, 60, 75].map((a) => (
                  <rect key={a} x="-52" y="-52" width="104" height="104" strokeWidth=".9" transform={`rotate(${a})`} />
                ))}
                <circle r="50" strokeWidth="1.5" />
                <circle r="78" strokeWidth=".8" />
              </g>
            )}

            {tema.masjid && (
              <path
                fill={emas}
                d="M84 330v-34h10v-16l4-8 4 8v16h14v-8c0-14 10-20 24-32 14 12 24 18 24 32v8h14v-16l4-8 4 8v16h10v34z"
              />
            )}

            <g fill="none" stroke={emas}>
              <rect x="13" y="10" width="254" height="380" strokeWidth="2.2" />
              <rect x="19" y="15.5" width="242" height="369" strokeWidth=".8" />
            </g>

            <g fill={teks} textAnchor="middle" transform={`translate(140 ${tema.masjid ? -14 : 0})`}>
              <text
                y={berpusat ? 151 : 138}
                fontSize={berpusat ? 36 : 58}
                fontWeight="700"
                style={{ fontFamily: "var(--font-amiri)" }}
              >
                يس
              </text>
              <g
                transform={`translate(0 ${berpusat ? 72 : 0})`}
                style={{ fontFamily: "var(--font-caslon-text)" }}
              >
                <text y="186" fontSize="19">Yasin &amp; Tahlil</text>
                <path d="M-34 200h26l8-3.5 8 3.5h26l-26 1-8 3.5-8-3.5z" />
                <text y="224" fontSize="9.5">Mengenang</text>
                <text y="242" fontSize={Math.min(15.5, 300 / tulisan.length)}>{tulisan}</text>
                {tahun && <text y="258" fontSize="10">{tahun}</text>}
              </g>
            </g>

            <rect width="280" height="400" fill={`url(#${id}l)`} />
          </svg>
        </div>
      </div>
    </div>
  );
}
