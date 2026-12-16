import Script from "next/script";
import PortfolioPage from "@/components/pages/portfolio/PortfolioPage";

export const metadata = {
  title: "Explore Our Portfolio & Latest Projects | Code Regime Technologies",
  description:
    "Browse Code Regime Technologies' portfolio: web, mobile and clone script projects delivered for clients worldwide.",
  alternates: { canonical: "/portfolio" },
  openGraph: { title: "Code Regime Technologies Portfolio", url: "/portfolio" },
};

export default function PortfolioRoutePage() {
  return (
    <>
      <link rel="stylesheet" href="/legacy/portfolio.css" precedence="default" />
      <PortfolioPage />
      {/* The portfolio's interactive pieces run from its original script. */}
      <Script src="/legacy/portfolio.js" strategy="afterInteractive" />
    </>
  );
}
