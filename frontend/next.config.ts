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
  // Applied to every response by the Node server, so unlike allowedDevOrigins
  // above these DO ship — they are a production concern and only take effect
  // once the app is served over HTTPS from Hostinger.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Tells browsers to refuse plain-HTTP for this domain for a year, which
          // closes the downgrade window on the very first request of a session.
          // Only enable `preload` once the domain is definitely staying on HTTPS —
          // getting off the preload list takes months.
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          // Stops a browser second-guessing Content-Type — the trick behind serving
          // an uploaded "image" that the browser decides to run as script.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Clickjacking: without this the admin dashboard can be framed invisibly
          // over someone else's page and its buttons clicked by proxy. X-Frame-Options
          // is the legacy header; frame-ancestors below is the modern one, and both
          // are sent because older browsers only honour the first.
          { key: "X-Frame-Options", value: "DENY" },
          // Keeps the full URL (which can carry ?q= search terms from the dashboard)
          // out of the Referer header on cross-origin requests.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Nothing here uses these, so deny them rather than leave them available.
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          // A deliberately partial CSP. `script-src` is omitted: the public site
          // runs an inline pre-paint motion-gate script plus Next's own inline
          // bootstrap, so any script policy would need either 'unsafe-inline'
          // (which buys nothing) or a nonce on every inline script — a real change
          // that has to be tested against the GSAP/Lenis work, not slipped in with
          // a header. These four directives need no nonce and cannot break the site.
          {
            key: "Content-Security-Policy",
            value: [
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "object-src 'none'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
