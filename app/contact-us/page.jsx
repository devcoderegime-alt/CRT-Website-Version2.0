import Script from "next/script";
import ContactPage from "@/components/pages/contact/ContactPage";

export const metadata = {
  title: "Contact Us for Business Queries | Code Regime Technologies",
  description:
    "Contact Code Regime Technologies for business queries about custom software, mobile apps and clone script development.",
  alternates: { canonical: "/contact-us" },
  openGraph: { title: "Contact Code Regime Technologies", url: "/contact-us" },
};

export default function ContactUsPage() {
  return (
    <>
      <link rel="stylesheet" href="/legacy/contact-us.css" precedence="default" />
      <ContactPage />
      {/* The contact page's interactive pieces run from its original script. */}
      <Script src="/legacy/contact-us.js" strategy="afterInteractive" />
    </>
  );
}
