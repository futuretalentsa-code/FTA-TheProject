import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

const oswald = localFont({
  src: "./fonts/oswald-latin.woff2",
  variable: "--font-oswald",
  weight: "200 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Future Talents Academy | Football Academy in Dubai",
  description:
    "Structured football coaching for players aged 4–18 at Damac Hills, Dubai.",
};

/* Runs before paint on every page, so the public site's reveal animations have
   their motion state resolved before first paint (no flash), while marking the
   <html> element — which is why <html> carries suppressHydrationWarning. It only
   affects [data-proto] [data-reveal] elements, so admin/other pages are inert. */
const motionGate = `(function(){try{
  if(!window.matchMedia||!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.documentElement.setAttribute('data-proto-motion','on');
  }
}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${manrope.variable} ${oswald.variable}`} lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
        {children}
      </body>
    </html>
  );
}
