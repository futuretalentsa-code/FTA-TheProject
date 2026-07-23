import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    // Photos are re-encoded and resized from our own origin instead of being
    // hotlinked at full size. The phone opens one connection instead of two and
    // downloads a fraction of the bytes — which is the actual fix for photos
    // reading as "not loading" on mobile. They were still in flight.
    // The query is pinned rather than left to the implied `**` wildcard, so this
    // can only ever proxy the one source variant Img asks for.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
        search: "?auto=format&fit=crop&w=2000&q=80",
      },
    ],
  },
};

export default nextConfig;
