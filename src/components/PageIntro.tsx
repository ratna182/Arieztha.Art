import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import Sudut from "@/components/malam/Sudut";
import h from "@/components/malam/halaman.module.css";

export default function PageIntro({
  title,
  description,
  crumbs,
  gambar,
  children,
}: {
  title: string;
  description: string;
  crumbs: Crumb[];
  /** Gambar di sisi kanan. Tanpa gambar, pembuka menjadi lebih ringkas. */
  gambar?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className={`${h.pembuka} ${gambar ? "" : h.ringkas}`}>
      {!gambar && <Sudut id="sudut-pembuka" className={h.hiasan} />}
      <div className={h.isi}>
        <Breadcrumbs items={crumbs} />
        <h1>{title}</h1>
        <p className={h.lead}>{description}</p>
        {children}
      </div>
      {gambar}
    </section>
  );
}
