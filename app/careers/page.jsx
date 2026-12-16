import Script from "next/script";
import CareersPage from "@/components/pages/careers/CareersPage";

export const metadata = {
  title: "Careers at Code Regime Technologies | Join Our Team",
  description: "Join Code Regime Technologies: open roles in software development, design and delivery.",
  alternates: { canonical: "/careers" },
  openGraph: { title: "Careers at Code Regime Technologies", url: "/careers" },
};

export default function CareersRoute() {
  return (
    <>
      <link rel="stylesheet" href="/legacy/careers.css" precedence="default" />
      <CareersPage />
      <Script src="/legacy/careers.js" strategy="afterInteractive" />
    </>
  );
}
