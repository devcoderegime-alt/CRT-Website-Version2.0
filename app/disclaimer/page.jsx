import Script from "next/script";
import DisclaimerPage from "@/components/pages/policies/DisclaimerPage";

export const metadata = {
  title: "Disclaimer | Code Regime Technologies",
  description: "Disclaimer for Code Regime Technologies website content and product information.",
  alternates: { canonical: "/disclaimer" },
  openGraph: { title: "Disclaimer | Code Regime Technologies", url: "/disclaimer" },
};

export default function DisclaimerPageRoute() {
  return (
    <>
      <link rel="stylesheet" href="/legacy/disclaimer.css" precedence="default" />
      <DisclaimerPage />
      {/* The page's interactive pieces run from its original script. */}
      <Script src="/legacy/disclaimer.js" strategy="afterInteractive" />
    </>
  );
}
