import type { Metadata } from "next";
import { Montserrat, Pacifico } from "next/font/google";
import { BRAND } from "@/lib/data";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

/* Placeholder wordmark font – replace with your own logo asset */
const pacifico = Pacifico({
  variable: "--font-pacifico",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: `${BRAND.name} | Crypto Casino`,
  description: `${BRAND.name} – crypto casino demo interface.`,
};

/*
 * Viewport scaling, run before first paint and again on resize/rotation.
 *
 * 1. Phones: the reference lays the mobile page out on a 512px-wide canvas
 *    and lets the browser scale it to the screen (a 390px phone shows the
 *    512px design at 0.76×). Screens narrower than 512px in the current
 *    orientation get `width=512` in the viewport meta; wider ones keep
 *    `device-width`.
 * 2. Narrow desktop windows (fine pointer, < 512px) ignore the viewport meta,
 *    so the same 512px canvas is produced with root zoom.
 * 3. Desktop display scaling: Windows scaling (125%, 150%, 175%) shrinks the
 *    CSS viewport and makes the 1920px design render 1.25–1.75× larger than
 *    intended. Root zoom undoes it, so the page has the same physical size as
 *    at 100%, like the reference site.
 */
/*    The client router re-inserts the viewport meta after hydration, so every
 *    viewport meta – including ones added later – is kept on the wanted value.
 */
const VIEWPORT_FIX = `(function(){var d=document.documentElement,D=512;function want(){var s=screen,l=matchMedia("(orientation: landscape)").matches,w=l?Math.max(s.width,s.height):Math.min(s.width,s.height);return w<D?"width="+D:"width=device-width, initial-scale=1"}function metas(){var c=want(),ms=document.querySelectorAll('meta[name="viewport"]');for(var i=0;i<ms.length;i++)if(ms[i].getAttribute("content")!==c)ms[i].setAttribute("content",c)}function f(){metas();var r=window.devicePixelRatio||1,i=innerWidth,z=1;if(matchMedia("(pointer:fine)").matches){if(i>=1100&&r>1.01&&r<2)z=1/r;else if(i<D)z=i/D}d.style.zoom=z===1?"":String(z);d.style.setProperty("--ui-zoom",String(z))}f();addEventListener("resize",f);new MutationObserver(metas).observe(document.head,{childList:true,subtree:true,attributes:true,attributeFilter:["content"]})})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${montserrat.variable} ${pacifico.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: VIEWPORT_FIX }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
