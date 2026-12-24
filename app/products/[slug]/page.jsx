import { notFound } from "next/navigation";
import Script from "next/script";
import { PRODUCT_PAGES } from "@/lib/products";

export function generateStaticParams() {
  return Object.keys(PRODUCT_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = PRODUCT_PAGES[slug];
  if (!product) return {};
  return {
    title: product.title,
    description: product.description,
    alternates: { canonical: `/products/${slug}` },
    openGraph: { title: product.title, description: product.description, url: `/products/${slug}`, images: [{ url: "https://www.coderegimetechnologies.com/images/color-logo.png", alt: "Code Regime Technologies Logo" }] },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = PRODUCT_PAGES[slug];
  if (!product) notFound();
  const { Component, legacyScript, legacyStyles } = product;
  return (
    <>
      <link rel="stylesheet" href={legacyStyles} precedence="default" />
      <Component />
      {/* Interactive widgets (feature explorer, route map, FAQ) run from the product's own script. */}
      <Script src={legacyScript} strategy="afterInteractive" />
    </>
  );
}
