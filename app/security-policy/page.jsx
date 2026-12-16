import Script from "next/script";
import SecurityPolicyPage from "@/components/pages/policies/SecurityPolicyPage";

export const metadata = {
  title: "Security & Protection Policy | Code Regime Technologies",
  description: "How Code Regime Technologies protects data, systems and client information.",
  alternates: { canonical: "/security-policy" },
  openGraph: { title: "Security & Protection Policy | Code Regime Technologies", url: "/security-policy" },
};

export default function SecurityPolicyPageRoute() {
  return (
    <>
      <link rel="stylesheet" href="/legacy/security-policy.css" precedence="default" />
      <SecurityPolicyPage />
      {/* The page's interactive pieces run from its original script. */}
      <Script src="/legacy/security-policy.js" strategy="afterInteractive" />
    </>
  );
}
