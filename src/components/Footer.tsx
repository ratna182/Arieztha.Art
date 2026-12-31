import Image from "next/image";
import Link from "next/link";
import { BUSINESS, FOOTER_LINKS, MAPS_PLACE_URL } from "@/lib/business";
import s from "@/components/malam/malam.module.css";

export default function Footer() {
  return (
    <footer className={s.kaki}>
      <div className={s.kakiAtas}>
        <Link href="/" className={s.merekKaki}>
          <Image
            src="/malam/logo-penuh.webp"
            alt="Arieztha Art Percetakan"
            width={634}
            height={420}
            unoptimized
          />
        </Link>
        <address>
          {BUSINESS.addressLine}, samping SMA Hutama.{" "}
          <a href={MAPS_PLACE_URL} target="_blank" rel="noopener noreferrer">
            Lihat peta
          </a>
        </address>
        <p>
          Buka setiap hari, 07.00–21.00.
          <br />
          <a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a>
        </p>
      </div>
      <ul className={s.kakiTautan}>
        {FOOTER_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
        <li>
          © {new Date().getFullYear()} {BUSINESS.fullName}
        </li>
      </ul>
    </footer>
  );
}
