import Script from "next/script";
import AboutPage from "@/components/pages/about/AboutPage";

export const metadata = {
  title: "About Code Regime Technologies | Best Web & Mobile App Development Company",
  description:
    "Learn about Code Regime Technologies, a software development and clone script company building web, mobile and enterprise products.",
  alternates: { canonical: "/about-us" },
  openGraph: { title: "About Code Regime Technologies", url: "/about-us" },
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
