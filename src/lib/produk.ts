/**
 * DAFTAR PRODUK (Beranda, Cetak Yasin, Portofolio, Tentang)
 *
 * Menambah tema sampul: salin satu blok di TEMA_SAMPUL, ganti isinya.
 * Menambah kategori: salin satu blok di PRODUK. Menambah jenis cetakan:
 * tambahkan namanya ke `isi`.
 * Tampilan menyesuaikan sendiri dengan jumlah produk.
 *
 * Foto bersifat opsional. Simpan file di folder public/produk, lalu isi
 * `foto` dengan alamatnya, misalnya "/produk/yasin-batik.webp".
 */

export type Motif = "sulur" | "bintang" | "bunga" | "medali" | "roset";

export interface TemaSampul {
  /** Harus unik, huruf kecil tanpa spasi. */
  id: string;
  nama: string;
  /** Muncul setelah nama tema dan di pesan WhatsApp. */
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
  /** Foto hasil cetak asli untuk kartu pilihan, menggantikan gambar sampul. */
  foto?: string;
}

export const TEMA_SAMPUL: TemaSampul[] = [
  {
    id: "luxury",
    nama: "Luxury",
    warna: "navy dan emas",
    dasar: "#10213d",
    motif: "sulur",
  },
  {
    id: "floral",
    nama: "Floral",
    warna: "gading dan bunga",
    dasar: "#f4eee4",
    motif: "bunga",
    terang: true,
    bunga: ["#d7dfea", "#a9bbd3", "#5f7698", "#8d9f83"],
  },
  {
    id: "islami",
    nama: "Islami",
    warna: "zamrud dan emas",
    dasar: "#0c3a30",
    motif: "bintang",
    masjid: true,
  },
  {
    id: "classic",
    nama: "Classic",
    warna: "marun dan emas",
    dasar: "#4d0f20",
    motif: "medali",
  },
  {
    id: "aesthetic",
    nama: "Aesthetic",
    warna: "merah muda dan bunga",
    dasar: "#f3dcd8",
    motif: "bunga",
    terang: true,
    bunga: ["#eeb7bb", "#dc8f98", "#a4505f", "#a3ab8c"],
  },
  {
    id: "modern",
    nama: "Modern",
    warna: "hitam dan emas",
    dasar: "#111214",
    motif: "roset",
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
