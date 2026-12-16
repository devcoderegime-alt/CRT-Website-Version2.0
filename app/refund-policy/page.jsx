import Script from "next/script";
import RefundPolicyPage from "@/components/pages/policies/RefundPolicyPage";

export const metadata = {
  title: "Refund Policy & Terms | Code Regime Technologies",
  description: "Refund and terms policy for Code Regime Technologies services and products.",
  alternates: { canonical: "/refund-policy" },
  openGraph: { title: "Refund Policy & Terms | Code Regime Technologies", url: "/refund-policy" },
};

export default function RefundPolicyPageRoute() {
  return (
    <>
      <link rel="stylesheet" href="/legacy/refund-policy.css" precedence="default" />
      <RefundPolicyPage />
      {/* The page's interactive pieces run from its original script. */}
      <Script src="/legacy/refund-policy.js" strategy="afterInteractive" />
    </>
  );
}
