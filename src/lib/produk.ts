/**
 * DAFTAR PRODUK HALAMAN DEPAN
 *
 * Menambah tema sampul: salin satu blok di TEMA_SAMPUL, ganti isinya.
 * Menambah produk lain: salin satu blok di PRODUK_LAIN, ganti isinya.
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

export interface ProdukLain {
  nama: string;
  keterangan: string;
  /** Halaman detail. Bila kosong, produk membuka WhatsApp. */
  href?: string;
  foto?: string;
}

export const PRODUK_LAIN: ProdukLain[] = [
  {
    nama: "Nota & kwitansi",
    keterangan: "2 atau 3 rangkap, dengan logo dan nomor seri",
    href: "/cetak-nota",
  },
  {
    nama: "Undangan & brosur",
    keterangan: "Undangan, brosur, tiket, voucher",
  },
  {
    nama: "Stempel & plat",
    keterangan: "Stempel, plat stenlis dan kuningan, plang nama",
  },
  {
    nama: "Kartu nama & ID card",
    keterangan: "Lanyard, name tag, amplop",
  },
  {
    nama: "Spanduk & banner",
    keterangan: "X banner, roll up, bendera, umbul-umbul, neon box",
  },
  {
    nama: "Mug, pin, medali",
    keterangan: "Gantungan kunci dan stiker cutting",
  },
];

/** Ubah ke false setelah foto latar diganti dengan foto asli toko. */
export const FOTO_SEMENTARA = true;
