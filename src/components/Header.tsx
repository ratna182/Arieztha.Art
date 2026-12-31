"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FOOTER_LINKS, NAV_LINKS } from "@/lib/business";
import Icon from "@/components/Icon";
import TombolWa from "@/components/malam/TombolWa";
import s from "@/components/malam/malam.module.css";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header id="top" className={s.kepala}>
      <div className={s.baris}>
        <Link href="/" className={s.merek}>
          <Image
            src="/malam/logo-datar.webp"
            alt="Arieztha Art Percetakan"
            width={753}
            height={168}
            unoptimized
            priority
          />
        </Link>
        <nav aria-label="Navigasi utama" className={s.navigasi}>
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} aria-current={current(link.href)}>
              {link.label}
            </Link>
          ))}
        </nav>
        <TombolWa>
          <span className={s.tulisan}>Konsultasi</span>
        </TombolWa>
        <button
          type="button"
          className={s.menuTombol}
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="menu-seluler"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
        >
          <Icon name={menuOpen ? "close" : "menu"} weight="regular" />
        </button>
      </div>
      {menuOpen && (
        <nav id="menu-seluler" aria-label="Navigasi seluler" className={s.menu}>
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current(link.href)}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
