import type { NextConfig } from "next";
import { acceptedAbstracts } from "./lib/site";
import { studyPath } from "./lib/studies";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [
      {
        source: "/notes/:path*",
        has: [{ type: "host", value: "felipef.com" }],
        destination: "https://www.felipef.com/blog/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "felipef.com" }],
        destination: "https://www.felipef.com/:path*",
        permanent: true,
      },
      { source: "/notes/:path*", destination: "/blog/:path*", permanent: true },
      {
        source: "/research/remimazolam-icu-network-meta-analysis",
        destination: "/research/remimazolam-vs-standard-of-care-icu",
        permanent: true,
      },
      // Printed QR codes use these addresses. Keep them, and change only the
      // destination. `from` lets the analytics count visits from each code.
      ...acceptedAbstracts.map(({ id, studyId }) => ({
        source: `/go/${id}`,
        destination: `${studyPath(studyId)}?from=${id}`,
        permanent: false,
      })),
      {
        source: "/images/felipe-portrait.jpg",
        destination: "/images/felipe-de-carvalho-figueiredo-md.jpg",
        permanent: true,
      },
    ];
  },
  async headers() {
    return process.env.VERCEL_ENV === "preview" ||
      process.env.SITE_NOINDEX === "1"
      ? [
          {
            source: "/:path*",
            headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
          },
        ]
      : [];
  },
};
export default nextConfig;
