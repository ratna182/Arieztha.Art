import type { Metadata } from "next";
import BerandaMalam from "@/components/malam/BerandaMalam";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import {
  localBusinessSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";

export function generateMetadata(): Metadata {
  return pageMetadata({
    title: "Percetakan Bekasi: Yasin, Nota, Undangan | Arieztha.Art",
    description:
      "Percetakan di Jatirahayu, Pondok Melati, Bekasi. Cetak buku Yasin, nota, kwitansi, undangan, stempel, dan spanduk. Buka setiap hari 07.00–21.00.",
    path: "/",
  });
}

export default function Home() {
  return (
    <>
      <BerandaMalam />
      <JsonLd data={[localBusinessSchema, websiteSchema, organizationSchema]} />
    </>
  );
}
