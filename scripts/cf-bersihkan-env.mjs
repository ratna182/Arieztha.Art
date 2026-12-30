// OpenNext menyalin isi .env.local ke paket Worker. Buang token Vercel
// supaya tidak ikut terunggah ke Cloudflare.
import { readFileSync, writeFileSync } from "node:fs";

const file = new URL("../.open-next/cloudflare/next-env.mjs", import.meta.url);
const bersih = readFileSync(file, "utf8").replace(
  /"VERCEL_[A-Z_]+":"(?:[^"\\]|\\.)*",?/g,
  "",
);
if (bersih.includes("VERCEL_")) throw new Error("Token Vercel masih ada di paket.");
writeFileSync(file, bersih);
