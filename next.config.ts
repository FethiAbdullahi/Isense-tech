import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const legacyProductRedirects = [
  { source: "/products/cctv", destination: "/products/sunell/cctv-hybrid" },
  { source: "/products/dome", destination: "/products/sunell/dome" },
  { source: "/products/bullet", destination: "/products/sunell/bullet" },
  { source: "/products/ptz", destination: "/products/sunell/ptz" },
  { source: "/products/nvr", destination: "/products/sunell/nvr" },
  { source: "/products/access", destination: "/products/suprema/biometric-access" },
  {
    source: "/products/attendance",
    destination: "/products/suprema/time-attendance",
  },
  { source: "/products/intrusion", destination: "/products/ajax/starterkit-4g" },
  { source: "/products/metal", destination: "/products/ceia/wtmd" },
  { source: "/products/fire", destination: "/products/ajax/fireprotect-2" },
  { source: "/products/hrm", destination: "/products/unif1ed/hrm" },
] as const;

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "https", hostname: "**.supabase.co" },
    ],
  },
  async redirects() {
    return [
      ...legacyProductRedirects.map((r) => ({
        source: r.source,
        destination: r.destination,
        permanent: true,
      })),
      ...legacyProductRedirects.flatMap((r) =>
        ["en", "am", "ar"].map((locale) => ({
          source: `/${locale}${r.source}`,
          destination: `/${locale}${r.destination}`,
          permanent: true,
        })),
      ),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
