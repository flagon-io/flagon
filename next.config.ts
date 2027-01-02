import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Brand lives in the handbook now (like PostHog's /brand). Keep the short
      // URL working and point it at the brand section's front door.
      {
        source: "/brand",
        destination: "/handbook/brand-overview",
        permanent: true,
      },
      // The pricing chapter's earlier URL.
      {
        source: "/handbook/priced-below-cost",
        destination: "/handbook/priced-close-to-cost",
        permanent: true,
      },
      // Games have a section of their own now.
      ...["exoverse", "riffover"].map((id) => ({
        source: `/products/${id}`,
        destination: `/games/${id}`,
        permanent: true,
      })),
      // Partnerships folded into client work.
      { source: "/partnerships", destination: "/work", permanent: false },
      // Product pages live on each product's own site, so these old paths land
      // on the portfolio instead of a 404. Not permanent: they may be reused.
      ...["/pricing", "/docs", "/docs/:path*", "/roadmap", "/changelog", "/customers"].map(
        (source) => ({ source, destination: "/products", permanent: false }),
      ),
    ];
  },
};

export default nextConfig;
