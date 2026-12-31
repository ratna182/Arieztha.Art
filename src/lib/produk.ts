/**
 * DAFTAR PRODUK (Beranda, Cetak Yasin, Portofolio, Tentang)
 *
 * Menambah jenis cover: salin satu blok di TEMA_SAMPUL, ganti isinya.
 * Warna dan motifnya hanya contoh gambar, bukan ciri jenis cover itu.
 * Menambah kategori: salin satu blok di PRODUK. Menambah jenis cetakan:
 * tambahkan namanya ke `isi`.
 * Tampilan menyesuaikan sendiri dengan jumlah produk.
 *
 * Foto bersifat opsional. Simpan file di folder public/produk, lalu isi
 * `foto` dengan alamatnya, misalnya "/produk/yasin-batik.webp".
 * Foto sampul Yasin harus lurus dari depan, dipotong pas di tepi buku, rasio
 * 4:5. Punggung, sudut miring, dan bayangan bukunya dibuat oleh web.
 */

export type Motif = "sulur" | "bintang" | "bunga" | "medali" | "roset";

export interface TemaSampul {
  /** Harus unik, huruf kecil tanpa spasi. */
  id: string;
  nama: string;
  /** Warna contoh pada gambar. Tidak ikut di pesan WhatsApp. */
  warna: string;
  /** Warna dasar sampul (kode hex). */
  dasar: string;
  motif: Motif;
  /** true untuk sampul terang, supaya tulisannya gelap. */
  terang?: boolean;
  /** Khusus motif "bunga": kelopak luar, kelopak dalam, garis, daun. */
  bunga?: [string, string, string, string];
  /** Menambah siluet masjid di bagian bawah sampul. */
  masjid?: boolean;
  /** Foto sampul asli. Gambar contoh baru muncul saat pengunjung menulis nama. */
  foto?: string;
}

export const TEMA_SAMPUL: TemaSampul[] = [
  {
    id: "softcover-standar",
    nama: "Yasin softcover standar",
    warna: "biru dan emas",
    dasar: "#2f2b96",
    motif: "sulur",
    foto: "/produk/yasin-softcover-biru-emas.webp",
  },
  {
    id: "softcover-custom",
    nama: "Yasin softcover custom",
    warna: "krem, hijau, dan bunga",
    dasar: "#e4decd",
    motif: "bunga",
    terang: true,
    bunga: ["#f3cfc6", "#e39c93", "#b0605c", "#4f7356"],
    foto: "/produk/yasin-softcover-custom-foto.webp",
  },
  {
    id: "hardcover-standar",
    nama: "Yasin hardcover standar",
    warna: "toska dan emas",
    dasar: "#0a6480",
    motif: "bintang",
    masjid: true,
    foto: "/produk/yasin-hardcover-toska.webp",
  },
  {
    id: "hardcover-custom",
    nama: "Yasin hardcover custom",
    warna: "biru muda dan bunga",
    dasar: "#b4c9ea",
    motif: "bunga",
    terang: true,
    bunga: ["#d3e0f5", "#8fb0e0", "#3f62a8", "#b08a52"],
    foto: "/produk/yasin-hardcover-custom-foto.webp",
  },
  {
    id: "hardcover-exclusive",
    nama: "Yasin hardcover exclusive",
    warna: "ungu bludru dan emas",
    dasar: "#2a1257",
    motif: "medali",
    foto: "/produk/yasin-hardcover-bludru-ungu.webp",
  },
  {
    id: "hardcover-busa",
    nama: "Yasin hardcover busa",
    warna: "merah dan emas",
    dasar: "#97283f",
    motif: "roset",
    foto: "/produk/yasin-hardcover-busa-merah.webp",
  },
];

export interface Produk {
  nama: string;
  /** Jenis cetakan di dalam kategori ini. */
  isi: string[];
  /** Halaman detail. Bila kosong, produk membuka WhatsApp. */
  href?: string;
  foto?: string;
}

export const PRODUK: Produk[] = [
  {
    nama: "Dokumen Bisnis",
    isi: [
      "Nota",
      "Bon",
      "Kwitansi",
      "Faktur",
      "Surat Jalan",
      "Kop Surat",
      "Kartu Iuran",
    ],
    href: "/cetak-nota",
  },
  {
    nama: "Buku Yasin",
    isi: [
      "Custom Soft Cover",
      "Custom Hard Cover",
    ],
    href: "/cetak-yasin",
  },
  {
    nama: "Stempel & Plat",
    isi: [
      "Stempel",
      "Plat Stenlis/Kuningan",
      "Plang Nama/Merk",
    ],
  },
  {
    nama: "Identitas & Aksesoris",
    isi: [
      "Kartu Nama",
      "ID Card Custom",
      "Lanyard",
      "Name Tag/Nama Dada",
      "Amplop",
    ],
  },
  {
    nama: "Merchandise Custom",
    isi: [
      "Mug Custom",
      "Pin Custom",
      "Gantungan Kunci",
      "Medali",
    ],
  },
  {
    nama: "Promosi & Signage",
    isi: [
      "X Banner",
      "Roll Up Banner",
      "Cetak Spanduk",
      "Bendera",
      "Umbul-umbul",
      "Neon Box",
      "Plakat",
    ],
  },
  {
    nama: "Cetak Acara & Undangan",
    isi: [
      "Cetak Undangan",
      "Brosur",
      "Tiket/Voucher",
      "Digital Print",
    ],
  },
  {
    nama: "Stiker",
    isi: [
      "Stiker Cutting Custom",
    ],
  },
];

/** Ubah ke false setelah foto latar diganti dengan foto asli toko. */
export const FOTO_SEMENTARA = true;
