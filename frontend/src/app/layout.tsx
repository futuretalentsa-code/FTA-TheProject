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

/* Runs before paint so the reveal animations have their motion state resolved
   before first paint, by marking <html> - which is why it carries
   suppressHydrationWarning. Only [data-proto] [data-reveal] elements are affected.

   It also has to cover for React being late: setting data-proto-motion hides every
   [data-reveal] immediately, but only React can reveal them again, so on a slow
   link the page is deliberately blank for seconds and reads as "the headings never
   loaded". Until MarketingShell marks data-proto-ready, this stands in for Reveal
   and marks anything actually in the viewport with data-shown, which the stylesheet
   treats like data-inview. Shaped this way rather than by dropping the gate so that
   content still animates in, and so reveals below the fold keep working once React
   arrives. data-shown is never written by React, so hydration has nothing to
   disagree with. */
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
