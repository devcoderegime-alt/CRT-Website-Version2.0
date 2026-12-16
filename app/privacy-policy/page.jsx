import Script from "next/script";
import PrivacyPolicyPage from "@/components/pages/policies/PrivacyPolicyPage";

export const metadata = {
  title: "Privacy Policy | Code Regime Technologies",
  description: "How Code Regime Technologies collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: { title: "Privacy Policy | Code Regime Technologies", url: "/privacy-policy" },
};

export default function PrivacyPolicyPageRoute() {
  return (
    <>
      <link rel="stylesheet" href="/legacy/privacy-policy.css" precedence="default" />
      <PrivacyPolicyPage />
      {/* The page's interactive pieces run from its original script. */}
      <Script src="/legacy/privacy-policy.js" strategy="afterInteractive" />
    </>
  );
}
