import Script from "next/script";
import AboutPage from "@/components/pages/about/AboutPage";

export const metadata = {
  title: "Best Web & Mobile App Development Company - Code Regime",
  description: "Learn about Code Regime, a leading web and mobile app development company delivering innovative, scalable, and reliable digital solutions for businesses.",
  keywords: ["Website Development Company in Madurai", "Software Development Company", "IT Software Company", "Mobile App Company", "Software Development Company in Madurai", "Mobile App Development Company in India"],
  alternates: { canonical: "https://www.coderegimetechnologies.com/about-us/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Best Web & Mobile App Development Company - Code Regime",
    description: "Learn about Code Regime, a leading web and mobile app development company delivering innovative, scalable, and reliable digital solutions for businesses.",
    url: "https://www.coderegimetechnologies.com/about-us/",
    siteName: "Code Regime Technologies",
    images: [{ url: "https://www.coderegimetechnologies.com/images/color-logo.png", alt: "Code Regime Technologies Logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Web & Mobile App Development Company - Code Regime",
    description: "Learn about Code Regime, a leading web and mobile app development company delivering innovative, scalable, and reliable digital solutions for businesses.",
    images: [{ url: "https://www.coderegimetechnologies.com/images/color-logo.png", alt: "Code Regime Technologies Logo" }],
  },
};

export default function AboutUsPage() {
  return (
    <>
      <link rel="stylesheet" href="/legacy/about-us.css" precedence="default" />
      <AboutPage />
      {/* The About page's interactive pieces run from its original script. */}
      <Script src="/legacy/about-us.js" strategy="afterInteractive" />
    </>
  );
}
