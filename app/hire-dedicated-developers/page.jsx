import Script from "next/script";
import HireDedicatedDevelopersPage from "@/components/pages/hire/HireDedicatedDevelopersPage";

export const metadata = {
  title: "Hire Dedicated Developers | Code Regime Technologies",
  description: "Hire dedicated developers from Code Regime Technologies: skilled engineers who work as an extension of your team.",
  alternates: { canonical: "/hire-dedicated-developers" },
  openGraph: { title: "Hire Dedicated Developers | Code Regime Technologies", url: "/hire-dedicated-developers" },
};

export default function HireDedicatedDevelopersRoute() {
  return (
    <>
      <link rel="stylesheet" href="/legacy/hire-dedicated-developers.css" precedence="default" />
      <HireDedicatedDevelopersPage />
      <Script src="/legacy/hire-dedicated-developers.js" strategy="afterInteractive" />
    </>
  );
}
