import { notFound } from "next/navigation";
import Script from "next/script";
import { SERVICE_PAGES } from "@/lib/services-pages";

export function generateStaticParams() {
  return Object.keys(SERVICE_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = SERVICE_PAGES[slug];
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { title: service.title, description: service.description, url: `/services/${slug}`, images: [{ url: "https://www.coderegimetechnologies.com/images/color-logo.png", alt: "Code Regime Technologies Logo" }] },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = SERVICE_PAGES[slug];
  if (!service) notFound();
  const { Component, legacyScript, legacyStyles } = service;
  return (
    <>
      <link rel="stylesheet" href={legacyStyles} precedence="default" />
      <Component />
      <Script src={legacyScript} strategy="afterInteractive" />
    </>
  );
}
