import localFont from "next/font/local";
import Script from "next/script";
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
  metadataBase: new URL("https://www.coderegimetechnologies.com"),
  title: {
    default: "Code Regime - Software & Clone Script Development Company",
    template: "%s",
  },
  description:
    "Code Regime Technologies builds custom web and mobile apps and ready-to-launch clone scripts for businesses worldwide. Book a free demo.",
  authors: [{ name: "Code Regime Technologies" }],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: { google: "F9ChspXjGBMY03tVCkvfAMEx76-TVhvKgdg2YrlFWUw" },
  openGraph: {
    type: "website",
    siteName: "Code Regime Technologies",
    url: "https://www.coderegimetechnologies.com/",
    title: "Code Regime - Software & Clone Script Development Company",
    description: "Code Regime Technologies builds custom web and mobile apps and ready-to-launch clone scripts for businesses worldwide. Book a free demo.",
    images: [{ url: "https://www.coderegimetechnologies.com/images/color-logo.png", alt: "Code Regime Technologies Logo" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@RegimeCode",
    creator: "@RegimeCode",
    title: "Code Regime - Software & Clone Script Development Company",
    description: "Code Regime Technologies builds custom web and mobile apps and ready-to-launch clone scripts for businesses worldwide. Book a free demo.",
    images: [{ url: "https://www.coderegimetechnologies.com/images/color-logo.png", alt: "Code Regime Technologies Logo" }],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#080B1E",
};

// Applies the saved (or system) theme before first paint to avoid a flash.
const themeScript = `(function(){var t;try{t=localStorage.getItem("crt")}catch(e){}if(!t)t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.setAttribute("data-theme",t)})()`;

const SITE_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.coderegimetechnologies.com/#organization",
    name: "Code Regime Technologies",
    url: "https://www.coderegimetechnologies.com/",
    logo: "https://www.coderegimetechnologies.com/images/color-logo.png",
    email: "sales@coderegimetechnologies.com",
    telephone: "+91-80722-18602",
    address: { "@type": "PostalAddress", addressLocality: "Madurai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
    contactPoint: [{ "@type": "ContactPoint", telephone: "+91-80722-18602", contactType: "sales", email: "sales@coderegimetechnologies.com", areaServed: "Worldwide", availableLanguage: "English" }],
    description: "Code Regime Technologies builds custom web and mobile apps and ready-to-launch clone scripts for businesses worldwide.",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.coderegimetechnologies.com/#website",
    url: "https://www.coderegimetechnologies.com/",
    name: "Code Regime Technologies",
    publisher: { "@id": "https://www.coderegimetechnologies.com/#organization" },
    inLanguage: "en",
  },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {SITE_SCHEMA.map((item, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
        ))}
      </head>
      <body>
        <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-W396DGWQ');`}</Script>
        <SiteHeader />
        {children}
        <Footer />
        <ImageFallback />
        <RevealObserver />
      </body>
    </html>
  );
}
