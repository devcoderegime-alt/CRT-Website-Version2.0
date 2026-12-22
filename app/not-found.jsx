import Script from "next/script";
import NotFoundPage from "@/components/pages/notfound/NotFoundPage";

export const metadata = {
  title: "Page Not Found | Code Regime Technologies",
  description: "The page you are looking for does not exist. Browse our services, products and portfolio instead.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <link rel="stylesheet" href="/legacy/notfound.css" precedence="default" />
      <NotFoundPage />
      <Script src="/legacy/notfound.js" strategy="afterInteractive" />
    </>
  );
}
