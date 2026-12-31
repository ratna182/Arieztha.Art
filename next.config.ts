import type { NextConfig } from "next";

const isPreviewDeployment =
  Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Alamat Vercel lama pindah ke domain resmi. Berkas verifikasi Google tetap terbuka.
  async redirects() {
    return [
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
