import { waLink, WA_DEFAULT_MESSAGE } from "@/lib/business";
import { WhatsAppIcon } from "@/components/Icon";
import s from "./malam.module.css";

export default function TombolWa({
  pesan = WA_DEFAULT_MESSAGE,
  gaya = "emas",
  children,
}: {
  pesan?: string;
  gaya?: "emas" | "garis";
  children: React.ReactNode;
}) {
  return (
    <a
      className={`${s.tombol} ${s[gaya]}`}
      href={waLink(pesan)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon />
      {children}
    </a>
  );
}
