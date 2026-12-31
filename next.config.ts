import type { NextConfig } from "next";

const isPreviewDeployment =
  Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Semua alamat lama menuju satu alamat resmi, dengan halaman yang sama.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value:
              "(?:www\\.ariezthaartpercetakan\\.com|arieztha-art\\.vrtx-lab\\.workers\\.dev)",
          },
        ],
        destination: "https://ariezthaartpercetakan.com/:path*",
        permanent: true,
      },
      // http:// ke https:// di domain resmi.
      {
        source: "/:path*",
        has: [
          { type: "host", value: "ariezthaartpercetakan\\.com" },
          { type: "header", key: "x-forwarded-proto", value: "http" },
        ],
        destination: "https://ariezthaartpercetakan.com/:path*",
        permanent: true,
      },
      // Alamat Vercel lama. Berkas verifikasi Google tetap terbuka.
      {
        source: "/:path((?!google[a-z0-9]+\\.html$).*)",
        has: [{ type: "host", value: "arieztha-art\\.vercel\\.app" }],
        destination: "https://ariezthaartpercetakan.com/:path",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ...(isPreviewDeployment
            ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
            : []),
        ],
      },
    ];
  },
};

export default nextConfig;
