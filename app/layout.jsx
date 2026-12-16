import localFont from "next/font/local";
import "./global-fixes.css";
import "./header.css";
import "./footer.css";
import ImageFallback from "@/components/layout/ImageFallback";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import RevealObserver from "@/components/layout/RevealObserver";

// Self-hosted fonts (Fontsource builds, SIL OFL licence): no third-party request at runtime.
const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  src: [
    { path: "./fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
});

const sora = localFont({
  variable: "--font-sora",
  display: "swap",
  src: [
    { path: "./fonts/sora-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/sora-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/sora-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/sora-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
});

const SITE_URL = "https://www.coderegimetechnologies.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Code Regime Technologies – Custom Software, Mobile App & Clone Script Development",
    template: "%s | Code Regime Technologies",
  },
  description:
    "Code Regime Technologies builds custom web and mobile apps and ready-to-launch clone scripts for businesses worldwide. Book a free demo.",
  openGraph: {
    type: "website",
    siteName: "Code Regime Technologies",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#080B1E",
};

// Applies the saved (or system) theme before first paint to avoid a flash.
const themeScript = `(function(){var t;try{t=localStorage.getItem("crt")}catch(e){}if(!t)t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.setAttribute("data-theme",t)})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteHeader />
        {children}
        <Footer />
        <ImageFallback />
        <RevealObserver />
      </body>
    </html>
  );
}
