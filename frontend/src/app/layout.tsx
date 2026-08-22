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
    "Structured football coaching for players aged 4 to 18 at Damac Hills, Dubai.",
};

/* Runs before paint on every page, so the public site's reveal animations have
   their motion state resolved before first paint (no flash), while marking the
   <html> element — which is why <html> carries suppressHydrationWarning. It only
   affects [data-proto] [data-reveal] elements, so admin/other pages are inert.

   The gate also has to cover for React being late. Setting data-proto-motion
   hides every [data-reveal] via CSS immediately, but only React can reveal them
   again — so between first paint and hydration the page is deliberately blank,
   and on a phone over a slow link that gap is seconds, not milliseconds. It
   reads as "the headings never loaded".

   So until MarketingShell marks data-proto-ready, this stands in for the Reveal
   component: it marks anything actually in the viewport with data-shown, which
   the stylesheet treats exactly like data-inview. Two reasons it works this way
   rather than just dropping the gate. It keeps the animation — data-shown
   triggers the same CSS transition, so content still wipes in instead of
   snapping. And it keeps the system alive: reveals below the fold still animate
   normally once React takes over, instead of being switched off for the rest of
   the page load. data-shown is never written by React, so there is nothing for
   hydration to disagree with. */
const motionGate = `(function(){try{
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var el=document.documentElement;
  el.setAttribute('data-proto-motion','on');
  var tick=setInterval(function(){
    if(el.hasAttribute('data-proto-ready')){clearInterval(tick);return;}
    var n=document.querySelectorAll('[data-reveal]:not([data-shown])');
    for(var i=0;i<n.length;i++){
      var b=n[i].getBoundingClientRect();
      if(b.height>0&&b.bottom>0&&b.top<window.innerHeight)n[i].setAttribute('data-shown','');
    }
  },300);
  setTimeout(function(){clearInterval(tick);},30000);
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
