import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  // Phone testing over an ngrok tunnel. Next blocks cross-origin requests to
  // dev-only assets by default, so from an ngrok host every /_next/ request —
  // the client bundle included — is refused: the server-rendered HTML paints
  // perfectly and then nothing hydrates, so React-driven controls (the mobile
  // menu button first among them) are simply dead. Development only; it has no
  // effect on `next build` / `next start`.
  // Wildcarded because a free ngrok URL changes on every restart.
  allowedDevOrigins: ["*.ngrok-free.dev", "*.ngrok-free.app", "*.ngrok.io"],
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
