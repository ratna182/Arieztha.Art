"use client";

import { useState } from "react";
import h from "@/components/malam/halaman.module.css";
import s from "@/components/malam/malam.module.css";
import { BUSINESS, GEO, MAPS_PLACE_URL } from "@/lib/business";

const EMBED_SRC = `https://maps.google.com/maps?q=${GEO.latitude},${GEO.longitude}(${encodeURIComponent(
  BUSINESS.fullName,
)})&hl=id&z=17&output=embed&iwloc=near`;

export default function MapEmbed({ className = "" }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`${h.peta} ${className}`}>
      {loaded ? (
        <iframe
          src={EMBED_SRC}
          title={`Peta lokasi ${BUSINESS.fullName}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <>
          <p>
            Peta Google Maps dimuat hanya saat Anda memilih, agar halaman tetap
            ringan.
          </p>
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className={`${s.tombol} ${s.emas}`}
          >
            Tampilkan peta
          </button>
          <a
            href={MAPS_PLACE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={h.tautan}
          >
            Buka di Google Maps
          </a>
        </>
      )}
    </div>
  );
}
